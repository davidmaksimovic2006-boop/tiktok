#!/usr/bin/env python3
"""Sound-effects track for the December video (no voice, no music).

Rules (measured on reference/ref_ugh_december.mp4, see reference/COMPARE_SECOND_BY_SECOND.md):
  * chime  - bright bell (partials ~2.35/3.1 kHz) on positive reveals / payoffs   (ref: 12.8, 34.4, 37.7, 61.0, 65.3, 76.2, 78.4 s)
  * blip   - short high "ting" when a new character or element enters           (ref: 11.3 Grandma enters, 16.3, 31.2, 77.9 s)
  * tick   - very short high tick for rapid counters / flips / dates            (ref: 35.2-36.3 s phone dates)
  * notify - message ding for chat bubbles                                       (ref: 37.7 s aunt's message)
  * whoosh / pop / thud / shimmer / rustle / buzz - transients on slide-ins, pop-ins, drops and stamps
Levels: the reference's chimes sit ~14 dB under the voice (chime band RMS -34 dBFS vs speech -19 dBFS).
This track is exported so that, with a voice at ~-16 LUFS, every effect lands 12-18 dB under it.
"""
import csv, json, os, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
SR, FPS = 44100, 30
rng = np.random.default_rng(7)

def db(x): return 10 ** (x / 20)
def env(n, a=0.002, dec=8.0):
    t = np.arange(n) / SR
    return (1 - np.exp(-t / max(a, 1e-4))) * np.exp(-t * dec)
def norm(x, peak_db):
    return x * (db(peak_db) / (np.max(np.abs(x)) + 1e-9))
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, n)

def pop(pitch=1.0):
    n = int(0.09 * SR); t = np.arange(n) / SR
    fr = (900 * pitch) * np.exp(-t * 18) + 260 * pitch
    x = np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.001, 38)
    x[:60] += rng.standard_normal(60) * 0.3 * np.linspace(1, 0, 60)
    return norm(x, -18)
def blip():
    n = int(0.16 * SR); t = np.arange(n) / SR
    x = (np.sin(2 * np.pi * 2093 * t) + 0.5 * np.sin(2 * np.pi * 4186 * t) + 0.25 * np.sin(2 * np.pi * 7040 * t)) * env(n, 0.001, 22)
    return norm(x, -19)
def chime():
    n = int(0.9 * SR); t = np.arange(n) / SR
    parts = [(2349, 1.0, 5), (3136, 0.7, 6), (4699, 0.35, 8), (6272, 0.2, 10), (1568, 0.4, 4)]
    x = sum(a * np.sin(2 * np.pi * f * t) * env(n, 0.002, d) for f, a, d in parts)
    x2 = np.zeros_like(x); dl = int(0.09 * SR); x2[dl:] = x[:-dl] * 0.6  # second strike (arpeggio feel)
    return norm(x + x2, -15)
def tick():
    n = int(0.045 * SR); t = np.arange(n) / SR
    return norm(np.sin(2 * np.pi * 5400 * t) * env(n, 0.0005, 70), -23)
def notify():
    n = int(0.42 * SR); t = np.arange(n) / SR
    a = np.sin(2 * np.pi * 1319 * t) * env(n, 0.001, 14)
    b = np.zeros(n); k = int(0.12 * SR); tb = np.arange(n - k) / SR
    b[k:] = np.sin(2 * np.pi * 1760 * tb) * env(n - k, 0.001, 10)
    return norm(a + b + 0.3 * np.sin(2 * np.pi * 3520 * t) * env(n, 0.001, 20), -16)
def whoosh(dur=0.38):
    n = int(dur * SR); out = np.zeros(n); seg = 512
    sweep = np.sin(np.linspace(0, np.pi, n // seg + 1))
    noise = rng.standard_normal(n)
    for i in range(0, n, seg):
        c = 400 + 3200 * sweep[i // seg]
        blk = noise[i:i + seg]
        X = np.fft.rfft(blk, seg); f = np.fft.rfftfreq(seg, 1 / SR)
        X *= np.exp(-((f - c) / (c * 0.6)) ** 2)
        out[i:i + seg] = np.fft.irfft(X, seg)[: len(blk)]
    out *= np.sin(np.linspace(0, np.pi, n)) ** 1.5
    return norm(out, -19)
def swish(): return norm(whoosh(0.2), -21)
def thud():
    n = int(0.22 * SR); t = np.arange(n) / SR
    fr = 120 * np.exp(-t * 10) + 50
    x = np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.001, 16)
    x[:400] += bandnoise(400, 200, 3000) * np.linspace(1, 0, 400) * 0.6
    return norm(x, -17)
def stamp():
    a, b = thud(), pop(1.4)
    out = np.zeros(max(len(a), len(b))); out[:len(a)] += a; out[:len(b)] += b * 0.7
    return norm(out, -16)
def shimmer():
    n = int(0.6 * SR); out = np.zeros(n)
    for _ in range(14):
        st = rng.integers(0, int(0.4 * SR)); f = rng.uniform(3000, 8000); m = int(0.12 * SR)
        t = np.arange(m) / SR
        seg = np.sin(2 * np.pi * f * t) * env(m, 0.001, 30)
        out[st:st + m] += seg[: n - st]
    return norm(out, -22)
def rustle():
    n = int(0.5 * SR)
    x = bandnoise(n, 1500, 9000) * (0.4 + 0.6 * np.abs(np.sin(np.linspace(0, 9 * np.pi, n)))) * np.sin(np.linspace(0, np.pi, n))
    return norm(x, -24)
def buzz():
    n = int(0.55 * SR); t = np.arange(n) / SR
    x = np.sign(np.sin(2 * np.pi * 150 * t)) * 0.5 * (np.sin(2 * np.pi * 9 * t) > -0.2) * np.sin(np.linspace(0, np.pi, n))
    return norm(bandnoise(n, 100, 400) * 0.2 + x, -22)
def flip():  # calendar page flip = paper swish + tick
    a, b = swish(), tick()
    out = np.zeros(len(a)); out[: len(b)] += b; out += a * 0.8
    return norm(out, -20)


# ------------------------------------------------------------------ real CC0 recordings (SFX Kit by Wyzowl, ../assets/sfx/wyzowl)
LIB_DIR = ROOT.parent / 'assets' / 'sfx' / 'wyzowl'
LIB_MAP = {  # our cue name -> (kit sound id, target loudness LUFS; voice sits at ~-15 LUFS, reference SFX sit 12-18 dB under it)
    'pop': ('pop-small-in', -31), 'blip': ('tone-ding-high', -32), 'chime': ('notification-success-chime', -29),
    'tick': ('data-tick', -34), 'notify': ('notification-message-in-clear', -29), 'whoosh': ('whoosh-fast-soft', -31),
    'swish': ('swish-soft', -32), 'thud': ('impact-light-firm', -30), 'stamp': ('impact-medium-firm', -29),
    'shimmer': ('shimmer-short-sparkle', -31), 'rustle': ('writing-pen-write', -32), 'buzz': ('phone-vibrate-table', -30),
    'flip': ('props-page-turn', -32),
}
_META = None
def lib_sound(kind):
    """Returns (samples at SR, sync offset in s) from the CC0 kit, or None to fall back to the synthesized sound."""
    global _META
    if kind not in LIB_MAP or not (LIB_DIR / 'sounds.json').exists():
        return None
    if _META is None:
        _META = {d['id']: d for d in json.loads((LIB_DIR / 'sounds.json').read_text())['sounds']}
    sid, target = LIB_MAP[kind]
    meta = _META.get(sid)
    if not meta or not (LIB_DIR / meta['file'].replace('sounds/', '', 1)).exists():
        return None
    x, sr = sf.read(LIB_DIR / meta['file'].replace('sounds/', '', 1), dtype='float64', always_2d=True)
    x = x.mean(axis=1)
    if sr != SR:
        x = np.interp(np.arange(0, len(x), sr / SR), np.arange(len(x)), x)
    x *= db(target - meta['level']['lufs'])
    return x, float(meta.get('sync', {}).get('at', 0.0))

SOUNDS = dict(pop=pop, blip=blip, chime=chime, tick=tick, notify=notify, whoosh=whoosh, swish=swish, thud=thud,
              stamp=stamp, shimmer=shimmer, rustle=rustle, buzz=buzz, flip=flip)

# Cues in frames from the start of each shot (they mirror the visual delays in src/scenes/shots.tsx).
CUES = {
    3: [(6, 'pop')], 4: [(0, 'whoosh'), (5, 'blip')], 5: [(2, 'pop')], 6: [(4, 'blip'), (14, 'thud')],
    7: [(2, 'pop')], 8: [(3, 'pop'), (12, 'pop')], 9: [(0, 'whoosh')],
    10: [(0, 'whoosh'), (6, 'blip')], 11: [(2, 'chime'), (5, 'shimmer')], 12: [(6, 'pop')],
    13: [(4, 'pop'), (16, 'thud')], 14: [(0, 'pop'), (12, 'blip')],
    15: [(5, 'pop')], 16: [(0, 'rustle')], 17: [(3, 'swish')], 18: [(0, 'pop'), (10, 'stamp')],
    19: [(6, 'stamp')], 20: [(0, 'whoosh'), (6, 'pop')], 21: [(8 * i, 'tick') for i in range(4)],
    22: [], 23: [(2, 'thud'), (6, 'chime')],
    24: [(6 * i, 'tick') for i in range(6)], 25: [(8, 'pop'), (14, 'blip')],
    26: [(8, 'thud')], 27: [(3, 'buzz')], 28: [(0, 'pop')], 29: [(0, 'notify'), (15, 'notify')],
    31: [(5, 'pop')], 32: [(2, 'pop')], 33: [(2, 'pop'), (18, 'thud')], 34: [(0, 'whoosh'), (12, 'shimmer')],
    35: [(0, 'whoosh'), (16, 'blip')],
    36: [(6, 'stamp')], 37: [(3, 'pop'), (8, 'thud')], 39: [(4, 'pop')], 40: [],
    41: [(2, 'pop'), (8, 'chime')], 42: [(0, 'whoosh'), (2, 'pop')], 43: [(0, 'rustle')],
    44: [(0, 'chime')], 45: [(3, 'shimmer')], 46: [(0, 'whoosh')] + [(6 * i, 'tick') for i in range(5)] + [(36, 'chime')],
    47: [(0, 'pop')], 48: [(6, 'pop')], 49: [(0, 'whoosh'), (5, 'blip')], 50: [(2, 'pop')],
    51: [(4, 'swish')], 52: [(2, 'rustle')], 53: [(0, 'whoosh'), (11, 'chime')], 54: [(4, 'shimmer')],
}
AGE_FLIP_SHOTS = [3, 8, 12, 16, 27, 30, 38, 48]  # corner "DEC / AGE" calendar flips

def main():
    tl = json.loads((ROOT / 'src/data/timeline.json').read_text())
    shots = [s for s in tl['shots'] if s['id'] != 2]
    total = tl['meta']['duration']
    starts = {s['id']: (0 if i == 0 else round(s['start'] * FPS)) for i, s in enumerate(shots)}
    ends = {s['id']: (round(shots[i + 1]['start'] * FPS) if i + 1 < len(shots) else round(total * FPS)) for i, s in enumerate(shots)}
    n = int(total * SR) + SR
    mix = np.zeros((n, 2))
    rows = []
    cache = {}
    def place(frame, kind, pan=0.0):
        if kind not in cache:
            got = lib_sound(kind)
            cache[kind] = got if got else (SOUNDS[kind](), 0.0)
        x, sync = cache[kind]; i = max(0, int((frame / FPS - sync) * SR))
        m = min(len(x), n - i)
        if m <= 0: return
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        mix[i:i + m, 0] += x[:m] * l * 1.41; mix[i:i + m, 1] += x[:m] * r * 1.41
        rows.append((round(frame / FPS, 3), kind))
    for sid, cues in CUES.items():
        if sid not in starts: continue
        for k, (fr, kind) in enumerate(cues):
            if starts[sid] + fr < ends[sid] + 6:
                place(starts[sid] + fr, kind, pan=((k % 3) - 1) * 0.25)
    for sid in AGE_FLIP_SHOTS:
        place(starts[sid], 'flip', pan=0.5)
    mix = np.clip(mix, -0.98, 0.98)[: int(total * SR)]
    out = ROOT / 'out'; out.mkdir(exist_ok=True)
    sf.write(ROOT / 'public/sfx.wav', mix, SR, subtype='PCM_16')
    sf.write(out / 'december_sfx.wav', mix, SR, subtype='PCM_16')
    rows.sort()
    with open(out / 'december_sfx_cues.csv', 'w', newline='') as f:
        w = csv.writer(f); w.writerow(['time_s', 'sound']); w.writerows(rows)
    from collections import Counter
    print(f"{len(rows)} effects over {total:.1f}s (1 every {total / len(rows):.2f}s):", dict(Counter(k for _, k in rows)))

if __name__ == '__main__':
    main()
