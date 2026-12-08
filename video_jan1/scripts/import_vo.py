#!/usr/bin/env python3
"""Import a finished voiceover (e.g. from ElevenLabs), cut its gaps, and re-time the whole video to it.

  python scripts/import_vo.py voice/vo_elevenlabs_jessica_raw.mp3 [--gap 0.10] [--thresh -38]

Writes public/vo.mp3 (gaps cut, loudness -15 LUFS) and src/data/{words,captions,timeline}.json.
Every silence longer than --gap is shortened to --gap seconds (with short fades so cuts don't click).
Word timings come from sherpa-onnx ASR aligned to script.txt (same pipeline as scripts/voice.py).
"""
import argparse, difflib, json, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
import voice as V  # noqa: E402

SR = V.SR  # 24000, what the ASR helper expects

# Caption words shown in yellow (reference: ~1 caption in 6, on titles, numbers and punchlines)
YELLOW = ['IN DECEMBER.', 'THE SAME.', 'GET DECEMBER.', 'GROUP CHAT.', 'HOLIDAYS.', 'RAREST', '300,000', 'IN CONFETTI.',
          '22ND.', 'BUT HOLLY.', 'FOUR KIDS', 'COUSINS.', 'SAME MONTH.', 'DROP YOUR BIRTHDAY.']


def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def cut_gaps(x, gap, thresh_db, min_sil=0.12):
    """Shorten every silence longer than `gap` to `gap` (keeps half on each side), trims the head/tail."""
    hop = int(0.01 * SR)
    n = len(x) // hop
    rms = np.sqrt(np.mean(x[: n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
    silent = 20 * np.log10(rms) < thresh_db
    runs, i = [], 0
    while i < n:
        if silent[i]:
            j = i
            while j < n and silent[j]: j += 1
            runs.append((i * hop, j * hop)); i = j
        else:
            i += 1
    keep, pos, removed = [], 0, 0.0
    fade = int(0.008 * SR)
    for a, b in runs:
        dur = (b - a) / SR
        head, tail = a == 0, b >= n * hop
        if head: target = 0.05
        elif tail: target = 0.5
        elif dur > min_sil and dur > gap: target = gap
        else: continue
        k = int(target * SR / 2) if not (head or tail) else int(target * SR)
        if head:
            pos = b - k
            continue
        seg = x[pos:a + (k if not tail else int(target * SR))].copy()
        if len(seg) > 2 * fade:
            seg[-fade:] *= np.linspace(1, 0, fade)
        keep.append(seg)
        removed += dur - target
        pos = b - k
        if tail: pos = None; break
    if pos is not None:
        keep.append(x[pos:])
    out = []
    for s in keep:
        s = s.copy()
        if len(s) > 2 * fade: s[:fade] *= np.linspace(0, 1, fade)
        out.append(s)
    y = np.concatenate(out)
    return y, removed, len([r for r in runs if (r[1] - r[0]) / SR > max(gap, min_sil)])


def align_free(script_words, para_of, asr):
    """Like voice.align but without known paragraph bounds."""
    flat, owner = [], []
    for i, w in enumerate(script_words):
        for f in V.spoken_forms(w):
            flat.append(f); owner.append(i)
    sm = difflib.SequenceMatcher(a=flat, b=[V.norm_asr(a['w']) for a in asr], autojunk=False)
    starts = [None] * len(script_words)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            i = owner[blk.a + k]
            if starts[i] is None: starts[i] = asr[blk.b + k]['start']
    matched = sum(s is not None for s in starts)
    n = len(starts)
    if starts[0] is None: starts[0] = asr[0]['start'] if asr else 0.05
    if starts[-1] is None: starts[-1] = asr[-1]['start'] if asr else 1.0
    known = [i for i in range(n) if starts[i] is not None]
    for a, b in zip(known, known[1:]):
        if starts[b] < starts[a]: starts[b] = starts[a] + 0.05
        for j in range(a + 1, b):
            starts[j] = starts[a] + (starts[b] - starts[a]) * (j - a) / (b - a)
    words = []
    for i, w in enumerate(script_words):
        nxt = starts[i + 1] if i + 1 < n else starts[i] + 0.6
        end = min(nxt, starts[i] + (0.75 if i + 1 < n and para_of[i + 1] != para_of[i] else 0.9))
        words.append({'word': w, 'start': round(starts[i], 3), 'end': round(max(end, starts[i] + 0.06), 3), 'para': para_of[i]})
    print(f'[align] {matched}/{n} words matched directly by ASR, rest interpolated')
    return words


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('audio')
    ap.add_argument('--gap', type=float, default=0.10, help='max silence kept between phrases (s)')
    ap.add_argument('--thresh', type=float, default=-38.0, help='silence threshold (dBFS)')
    args = ap.parse_args()

    x = decode(args.audio)
    y, removed, ngaps = cut_gaps(x, args.gap, args.thresh)
    y = np.concatenate([np.zeros(int(0.05 * SR), np.float32), y])
    print(f'[gaps] {len(x) / SR:.1f}s -> {len(y) / SR:.1f}s ({ngaps} gaps shortened, {removed:.1f}s removed)')

    paras = V.load_script()
    script_words, para_of = [], []
    for pi, p in enumerate(paras):
        ws = V.tokenize(p); script_words += ws; para_of += [pi] * len(ws)
    words = align_free(script_words, para_of, V.asr_words(y))

    y = V.loudnorm(y, SR)
    total = len(y) / SR
    V.to_mp3(y, SR, V.PUBLIC / 'vo.mp3')
    sf.write(Path(args.audio).with_name('vo_cut.wav'), y, SR)

    caps = V.build_captions(words)
    for c in caps:
        c['hl'] = any(k in c['text'] for k in YELLOW)
    timeline = V.build_timeline(words, total)
    meta = {'engine': 'imported', 'source': Path(args.audio).name, 'gapCut': args.gap, 'duration': round(total, 3), 'words': len(words)}
    (V.DATA / 'words.json').write_text(json.dumps(words, indent=1))
    (V.DATA / 'captions.json').write_text(json.dumps(caps, indent=1))
    (V.DATA / 'timeline.json').write_text(json.dumps({'meta': meta, 'shots': timeline}, indent=1))
    durs = [t['dur'] for t in timeline]
    print(f'[done] {total:.2f}s, {len(caps)} captions ({sum(c["hl"] for c in caps)} yellow), shots avg {np.mean(durs):.2f}s min {min(durs):.2f}s max {max(durs):.2f}s')


if __name__ == '__main__':
    main()
