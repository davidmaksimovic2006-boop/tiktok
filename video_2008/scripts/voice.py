#!/usr/bin/env python3
"""Voiceover pipeline: script.txt -> public/vo.mp3 + src/data/{words,captions,timeline}.json + public/music.mp3

Engine selection (one command, `npm run voice`):
  * ELEVENLABS_API_KEY set  -> ElevenLabs TTS with character timestamps (exact word timings)
  * otherwise               -> Kokoro (local, open source) + sherpa-onnx zipformer ASR for word timings

Env overrides: ELEVENLABS_VOICE_ID, ELEVENLABS_MODEL, KOKORO_VOICE (default af_heart), KOKORO_SPEED (default 1.2),
MODELS_DIR (default ~/.models), MAX_SECONDS (default 82).
"""
import base64, difflib, json, os, re, subprocess, sys, tempfile, urllib.request
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
PUBLIC, DATA = ROOT / "public", ROOT / "src" / "data"
MODELS = Path(os.environ.get("MODELS_DIR", Path.home() / ".models"))
SR = 24000
MAX_SECONDS = float(os.environ.get("MAX_SECONDS", 82))
PARA_GAP = 0.36  # silence between paragraphs (s)
SENT_GAP = 0.2   # silence between sentences inside a paragraph (s)
LEAD_IN = 0.12   # silence before the first word (s)
TAIL = 0.9       # silence after the last word (s)

# ------------------------------------------------------------------ script
def load_script():
    paras = [p.strip() for p in (ROOT / "script.txt").read_text().split("\n") if p.strip()]
    return paras

TOKEN_RE = re.compile(r"[A-Za-z0-9][A-Za-z0-9,.'’]*[A-Za-z0-9]|[A-Za-z0-9]")

def tokenize(text):
    """Script words exactly as they should appear in captions (punctuation kept)."""
    return [w for w in re.split(r"\s+", text.strip()) if re.search(r"[A-Za-z0-9]", w)]

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = {2: "twenty", 3: "thirty", 4: "forty", 5: "fifty", 6: "sixty", 7: "seventy", 8: "eighty", 9: "ninety"}
ORD = {"one": "first", "two": "second", "three": "third", "five": "fifth", "eight": "eighth", "twelve": "twelfth"}

def num_words(n):
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    if n < 1000: return [ONES[n // 100], "hundred"] + (num_words(n % 100) if n % 100 else [])
    return num_words(n // 1000) + ["thousand"] + (num_words(n % 1000) if n % 1000 else [])

def spoken_forms(word):
    """How a caption word is likely heard by ASR (list of normalized tokens)."""
    w = word.lower().strip(".,!?:;\"“”'’")
    w = w.replace("’", "'")
    m = re.fullmatch(r"(\d[\d,]*)(st|nd|rd|th|s)?", w)
    if m and m.group(2) in (None, 's') and ',' not in m.group(1) and 1900 <= int(m.group(1)) <= 2099:
        y = int(m.group(1))
        ws = num_words(y) if 2000 <= y <= 2009 else num_words(y // 100) + num_words(y % 100)
        return ws
    if m:
        ws = num_words(int(m.group(1).replace(",", "")))
        if m.group(2):
            last = ws[-1]
            ws[-1] = ORD.get(last, last[:-1] + "ieth" if last.endswith("y") else last + "th")
        return ws
    if w in ("u.s", "u.s."): return ["u", "s"]
    if w in ("a.m", "p.m"): return [w[0], "m"]
    if w == "hbd": return ["h", "b", "d"]
    w = re.sub(r"[^a-z']", "", w)
    return [w] if w else []

def norm_asr(w):
    return re.sub(r"[^a-z']", "", w.lower())

# ------------------------------------------------------------------ engines
def trim(x, thresh=0.01):
    idx = np.where(np.abs(x) > thresh)[0]
    if len(idx) == 0: return x
    a, b = max(idx[0] - int(0.02 * SR), 0), min(idx[-1] + int(0.06 * SR), len(x))
    return x[a:b]

SENT_RE = re.compile(r'(?<=[.?!])["”]?\s+(?=["“]?[A-Z])')

def split_sentences(p):
    parts, pos = [], 0
    for m in SENT_RE.finditer(p):
        parts.append(p[pos:m.end()].strip()); pos = m.end()
    parts.append(p[pos:].strip())
    return [x for x in parts if x]

def kokoro_tts(paras):
    """Sentence-by-sentence synthesis so pauses are ours, not the model's (Kokoro leaves long gaps)."""
    from kokoro_onnx import Kokoro
    k = Kokoro(str(MODELS / "kokoro-v1.0.onnx"), str(MODELS / "voices-v1.0.bin"))
    voice = os.environ.get("KOKORO_VOICE", "af_heart")
    speed = float(os.environ.get("KOKORO_SPEED", 1.4))
    cache = {}
    def synth(text):
        if text not in cache:
            s, sr = k.create(text, voice=voice, speed=speed, lang="en-us")
            assert sr == SR
            cache[text] = trim(np.asarray(s, np.float32))
        return cache[text]
    sent_gap, para_gap = SENT_GAP, PARA_GAP
    while True:
        chunks, bounds, t = [np.zeros(int(LEAD_IN * SR), np.float32)], [], LEAD_IN
        for pi, p in enumerate(paras):
            p0 = t
            for si, sent in enumerate(split_sentences(p)):
                s = synth(sent)
                chunks.append(s); t += len(s) / SR
                chunks.append(np.zeros(int(sent_gap * SR), np.float32)); t += sent_gap
            chunks[-1] = np.zeros(int(para_gap * SR), np.float32); t += para_gap - sent_gap
            bounds.append((p0, t - para_gap))
        audio = np.concatenate(chunks[:-1] + [np.zeros(int(TAIL * SR), np.float32)])
        dur = len(audio) / SR
        print(f"[kokoro] voice={voice} speed={speed} sentenceGap={sent_gap:.2f}s paragraphGap={para_gap:.2f}s -> {dur:.1f}s")
        if dur <= MAX_SECONDS or para_gap <= 0.12:
            if dur > MAX_SECONDS: print("[kokoro] over the limit even with tight pauses; not speeding up the voice (per brief)")
            break
        sent_gap, para_gap = max(0.08, sent_gap - 0.04), max(0.12, para_gap - 0.06)
    return audio, bounds, {"engine": "kokoro", "voice": voice, "speed": speed, "sentenceGap": sent_gap, "paragraphGap": para_gap}

def asr_words(audio):
    """Word timings from sherpa-onnx zipformer (English) on the full track."""
    import sherpa_onnx
    d = MODELS / "sherpa-onnx-zipformer-en-2023-06-26"
    rec = sherpa_onnx.OfflineRecognizer.from_transducer(
        encoder=str(d / "encoder-epoch-99-avg-1.onnx"), decoder=str(d / "decoder-epoch-99-avg-1.onnx"),
        joiner=str(d / "joiner-epoch-99-avg-1.onnx"), tokens=str(d / "tokens.txt"),
        num_threads=4, decoding_method="greedy_search")
    a16 = np.interp(np.arange(0, len(audio), SR / 16000), np.arange(len(audio)), audio).astype(np.float32)
    out = []
    # decode in ~20 s windows on paragraph-aligned silences is overkill; zipformer handles long input fine
    st = rec.create_stream(); st.accept_waveform(16000, a16); rec.decode_stream(st)
    r = st.result
    cur = None
    for tok, ts in zip(r.tokens, r.timestamps):
        if tok.startswith(("▁", " ")) or cur is None:
            if cur: out.append(cur)
            cur = {"w": tok.lstrip("▁ "), "start": float(ts)}
        else:
            cur["w"] += tok
    if cur: out.append(cur)
    for i, w in enumerate(out):
        w["end"] = out[i + 1]["start"] if i + 1 < len(out) else len(audio) / SR
        w["end"] = min(w["end"], w["start"] + 0.8)
    print("[asr]", " ".join(w["w"] for w in out))
    return out

def align(script_words, asr, para_of_word, bounds):
    """Give every script word a start/end using ASR matches, interpolating the rest."""
    flat, owner = [], []
    for i, w in enumerate(script_words):
        for f in spoken_forms(w):
            flat.append(f); owner.append(i)
    asr_norm = [norm_asr(a["w"]) for a in asr]
    sm = difflib.SequenceMatcher(a=flat, b=asr_norm, autojunk=False)
    starts = [None] * len(script_words)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            i = owner[blk.a + k]
            if starts[i] is None:
                starts[i] = asr[blk.b + k]["start"]
    matched = sum(s is not None for s in starts)
    # anchor paragraph starts to the known synthesis boundaries
    seen = set()
    for i, p in enumerate(para_of_word):
        if p not in seen:
            seen.add(p); starts[i] = bounds[p][0]
    # monotonic fix + interpolation
    n = len(starts)
    known = [i for i in range(n) if starts[i] is not None]
    for a, b in zip(known, known[1:]):
        if starts[b] < starts[a]: starts[b] = starts[a] + 0.05
        for j in range(a + 1, b):
            starts[j] = starts[a] + (starts[b] - starts[a]) * (j - a) / (b - a)
    # trailing words with no match: spread them up to their paragraph's end
    for i in range(n):
        if starts[i] is None:
            j = i
            while j < n and starts[j] is None and para_of_word[j] == para_of_word[i]: j += 1
            a = starts[i - 1]; b = bounds[para_of_word[i]][1] - 0.25
            for k in range(i, j):
                starts[k] = a + (b - a) * (k - i + 1) / (j - i + 1)
    words = []
    for i, w in enumerate(script_words):
        p = para_of_word[i]
        end = starts[i + 1] if i + 1 < n and para_of_word[i + 1] == p else bounds[p][1]
        words.append({"word": w, "start": round(starts[i], 3), "end": round(max(end, starts[i] + 0.05), 3), "para": p})
    print(f"[align] {matched}/{n} words matched directly by ASR, rest interpolated")
    return words

def elevenlabs_tts(paras):
    key = os.environ["ELEVENLABS_API_KEY"]
    voice = os.environ.get("ELEVENLABS_VOICE_ID", "21m00Tcm4TlvDq8ikWAM")
    model = os.environ.get("ELEVENLABS_MODEL", "eleven_multilingual_v2")
    text = "\n\n".join(paras)
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps({"text": text, "model_id": model,
                         "voice_settings": {"stability": 0.45, "similarity_boost": 0.8, "style": 0.3}}).encode(),
        headers={"xi-api-key": key, "Content-Type": "application/json"})
    res = json.load(urllib.request.urlopen(req, timeout=300))
    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as f:
        f.write(base64.b64decode(res["audio_base64"])); mp3 = f.name
    wav = mp3 + ".wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-ac", "1", "-ar", str(SR), wav], check=True)
    audio, _ = sf.read(wav, dtype="float32")
    audio = np.concatenate([np.zeros(int(LEAD_IN * SR), np.float32), audio, np.zeros(int(TAIL * SR), np.float32)])
    al = res["alignment"]
    chars, cst, cen = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    # walk the text: words are whitespace-separated runs
    words, i, p = [], 0, 0
    joined = "".join(chars)
    for m in re.finditer(r"\S+|\n\n", joined):
        if m.group() == "\n\n": p += 1; continue
        if not re.search(r"[A-Za-z0-9]", m.group()): continue
        words.append({"word": m.group(), "start": round(cst[m.start()] + LEAD_IN, 3),
                      "end": round(cen[m.end() - 1] + LEAD_IN, 3), "para": p})
    bounds = []
    for k in range(len(paras)):
        ws = [w for w in words if w["para"] == k]
        bounds.append((ws[0]["start"], ws[-1]["end"]))
    return audio, words, bounds, {"engine": "elevenlabs", "voice": voice, "model": model}

# ------------------------------------------------------------------ captions + timeline
def build_captions(words):
    """2–3 word chunks; break at punctuation; never cross a paragraph."""
    caps, cur = [], []
    def flush():
        if cur:
            caps.append({"text": " ".join(w["word"] for w in cur).upper(), "start": cur[0]["start"], "end": cur[-1]["end"]})
            cur.clear()
    for i, w in enumerate(words):
        nxt = words[i + 1] if i + 1 < len(words) else None
        cur.append(w)
        punct = re.search(r"[.,!?:;\"”]$", w["word"])
        new_para = nxt is None or nxt["para"] != w["para"]
        if new_para or len(cur) == 3 or (punct and len(cur) >= 2) or (punct and re.search(r"[.!?:\"”]$", w["word"])):
            # avoid a dangling single word next: if 4 left in sentence, split 2+2
            flush()
        elif len(cur) == 2 and nxt is not None:
            # look ahead: if exactly 2 words remain before a hard break, keep pairs balanced
            rest = []
            for w2 in words[i + 1:]:
                rest.append(w2)
                if re.search(r"[.,!?:;\"”]$", w2["word"]) or w2["para"] != w["para"]: break
            if len(rest) == 2:
                flush()
    for c in caps:
        c["text"] = re.sub(r"[\"“”]", "", c["text"]).strip()
    for a, b in zip(caps, caps[1:]):
        a["end"] = max(a["end"], min(b["start"], a["start"] + 1.6))
    return caps

def build_timeline(words, total):
    shots = json.loads((ROOT / "shots.json").read_text())["shots"]
    wi, timeline = 0, []
    for s in shots:
        n = len(tokenize(s["line"]))
        seg = words[wi:wi + n]
        assert [w["word"] for w in seg] == tokenize(s["line"]), (s["id"], [w["word"] for w in seg], tokenize(s["line"]))
        timeline.append({"id": s["id"], "start": max(0.0, seg[0]["start"] - 0.08), "firstWord": seg[0]["start"], "lastWord": seg[-1]["end"]})
        wi += n
    assert wi == len(words)
    timeline[0]["start"] = 0.0
    for a, b in zip(timeline, timeline[1:]):
        a["end"] = b["start"]
    timeline[-1]["end"] = total
    # Smooth very short shots: cuts may drift up to ~0.45 s off their first word so every shot
    # lasts >= MIN_SHOT (shot 1 >= 1.0 s so the hook reads). Boundary i sits between shot i-1 and i.
    MIN_SHOT, MAX_DRIFT = 0.8, 0.45
    b = [t["start"] for t in timeline] + [total]
    mins = [1.0 if i == 0 else (0.6 if i in (1, 2) else MIN_SHOT) for i in range(len(timeline))]
    b[1] = max(b[1], 1.0)  # hook frame holds at least 1 s; later shots cascade
    drift = lambda j: MAX_DRIFT  # how far cut j may sit after its first word
    # forward pass: push cuts later where a shot is too short (bounded by drift)
    for i in range(len(timeline) - 1):
        want = b[i] + mins[i]
        if b[i + 1] < want:
            b[i + 1] = min(want, timeline[i + 1]["firstWord"] + drift(i + 1))
    # backward pass: pull cuts earlier where a shot is still too short (bounded by drift)
    for i in range(len(timeline) - 1, 0, -1):
        if b[i + 1] - b[i] < mins[i]:
            b[i] = max(b[i + 1] - mins[i], timeline[i]["firstWord"] - MAX_DRIFT, b[i - 1] + mins[i - 1])
    for i, t in enumerate(timeline):
        t["start"], t["end"] = b[i], b[i + 1]
    for t in timeline:
        t["start"], t["end"] = round(t["start"], 3), round(t["end"], 3)
        t["dur"] = round(t["end"] - t["start"], 3)
    return timeline

# ------------------------------------------------------------------ music
def make_music(seconds, vo_rms):
    """Original soft music-box / felt-piano loop (generated here, so no licensing). Level = VO RMS - 20 dB."""
    sr, bpm = 44100, 96
    beat = 60 / bpm
    n = int(seconds * sr)
    t = np.arange(n) / sr
    out = np.zeros(n, np.float32)
    def note(freq, start, dur, amp, bright=1.0):
        a, b = int(start * sr), min(int((start + dur) * sr), n)
        if a >= n: return
        tt = np.arange(b - a) / sr
        env = np.exp(-tt * 3.2) * (1 - np.exp(-tt * 200))
        tone = np.sin(2 * np.pi * freq * tt) + 0.35 * bright * np.sin(2 * np.pi * 2 * freq * tt) + 0.12 * bright * np.sin(2 * np.pi * 3.01 * freq * tt)
        out[a:b] += (amp * env * tone).astype(np.float32)
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    # progression C - Am - F - G (two bars each chord = 8 beats)
    prog = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [59, 62, 67])]
    melody = [76, 74, 72, 74, 76, 76, 79, 76,  72, 71, 69, 71, 72, 74, 72, 69,
              69, 72, 77, 76, 74, 72, 74, 72,  71, 74, 79, 77, 76, 74, 72, 74]
    bar = 0
    tpos = 0.0
    while tpos < seconds:
        for ci, (bass, chord) in enumerate(prog):
            for k in range(8):
                st = tpos + k * beat
                if k % 4 == 0: note(hz(bass), st, beat * 3.5, 0.18, 0.4)
                note(hz(chord[k % 3]), st + beat * 0.5 if k % 2 else st, beat * 1.5, 0.06, 0.5)
                note(hz(melody[(ci * 8 + k) % len(melody)] + 12), st, beat * 1.2, 0.09, 1.0)
            tpos += 8 * beat
            if tpos >= seconds: break
    # soft reverb-ish smear
    d = int(0.11 * sr)
    for g in (0.35, 0.2, 0.1):
        out[d:] += g * out[:-d]; d = int(d * 1.7)
    fade = int(1.5 * sr)
    out[-fade:] *= np.linspace(1, 0, fade)
    out[:int(0.3 * sr)] *= np.linspace(0, 1, int(0.3 * sr))
    rms = np.sqrt(np.mean(out ** 2))
    out *= (vo_rms * 10 ** (-20 / 20)) / rms
    return out, sr

def loudnorm(x, sr, target=-15.0):
    """EBU R128 loudness normalisation of the voice (TikTok-ish level, true peak <= -1.5 dBTP)."""
    a, b = str(PUBLIC / "_vo_in.wav"), str(PUBLIC / "_vo_out.wav")
    sf.write(a, x, sr)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a, "-af", f"loudnorm=I={target}:TP=-1.5:LRA=11", "-ar", str(sr), b], check=True)
    y, _ = sf.read(b, dtype="float32")
    os.remove(a); os.remove(b)
    return y[: len(x)] if len(y) >= len(x) else np.pad(y, (0, len(x) - len(y)))

def to_mp3(x, sr, path):
    tmp = str(path) + ".tmp.wav"
    sf.write(tmp, x, sr)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-codec:a", "libmp3lame", "-b:a", "192k", str(path)], check=True)
    os.remove(tmp)

# ------------------------------------------------------------------ main
def main():
    PUBLIC.mkdir(exist_ok=True); DATA.mkdir(exist_ok=True)
    paras = load_script()
    script_words, para_of = [], []
    for pi, p in enumerate(paras):
        ws = tokenize(p); script_words += ws; para_of += [pi] * len(ws)
    if os.environ.get("ELEVENLABS_API_KEY"):
        audio, words, bounds, meta = elevenlabs_tts(paras)
        assert [w["word"] for w in words] == script_words, "ElevenLabs word split differs from script"
    else:
        audio, bounds, meta = kokoro_tts(paras)
        words = align(script_words, asr_words(audio), para_of, bounds)
    peak = np.max(np.abs(audio))
    audio = audio * (0.89 / peak)
    total = len(audio) / SR
    vo_rms = float(np.sqrt(np.mean(audio[np.abs(audio) > 0.01] ** 2)))
    audio = loudnorm(audio, SR)
    vo_rms = float(np.sqrt(np.mean(audio[np.abs(audio) > 0.01] ** 2)))
    to_mp3(audio, SR, PUBLIC / "vo.mp3")
    music, msr = make_music(total, vo_rms)
    to_mp3(music, msr, PUBLIC / "music.mp3")
    caps = build_captions(words)
    timeline = build_timeline(words, total)
    meta.update({"duration": round(total, 3), "words": len(words), "musicTrack": "original generated music-box loop (scripts/voice.py make_music), -20 dB under VO"})
    (DATA / "words.json").write_text(json.dumps(words, indent=1))
    (DATA / "captions.json").write_text(json.dumps(caps, indent=1))
    (DATA / "timeline.json").write_text(json.dumps({"meta": meta, "shots": timeline}, indent=1))
    durs = [t["dur"] for t in timeline]
    print(f"[done] {meta['engine']} {total:.2f}s, {len(caps)} caption chunks, shots avg {np.mean(durs):.2f}s min {min(durs):.2f}s max {max(durs):.2f}s")

if __name__ == "__main__":
    main()
