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



# ------------------------------------------------------------------ reference-matched sounds (measured on reference/ref_medvision_jan1.mp4 spectrogram)
def _saw(f0, t):
    ph = np.cumsum(f0) / SR if np.ndim(f0) else f0 * t
    return 2 * (ph % 1) - 1
def babycry():
    """Cartoon newborn wail: wobbling tone ~650 Hz (+2nd harmonic) with a rising whistle glide 500->1900 Hz, 3 cycles (ref 0-2.4 s)."""
    cyc = 0.86; n = int(cyc * 3 * SR); out = np.zeros(n)
    for c in range(3):
        a = int(c * cyc * SR); m = int(cyc * SR); t = np.arange(m) / SR
        f0 = 640 + 40 * np.sin(2 * np.pi * 0.9 * t) + 18 * np.sin(2 * np.pi * 7 * t)
        ph = 2 * np.pi * np.cumsum(f0) / SR
        e = np.minimum(1, t / 0.05) * np.minimum(1, (cyc - t) / 0.12)
        tone = (np.sin(ph) + 0.45 * np.sin(2 * ph)) * e
        g0 = 0.18; gl = int(0.5 * SR); tg = np.arange(gl) / SR
        fg = 500 * (1900 / 500) ** (tg / 0.5)
        glide = np.sin(2 * np.pi * np.cumsum(fg) / SR) * np.minimum(1, tg / 0.03) * np.minimum(1, (0.5 - tg) / 0.08) * 0.5
        seg = tone; seg[int(g0 * SR):int(g0 * SR) + gl] += glide[:max(0, min(gl, m - int(g0 * SR)))]
        out[a:a + m] += seg
    return norm(out, -13)
def horn():
    """Party blowout horn: buzzy reed ~170 Hz, slight pitch rise (ref 2.55-3.4 s, harmonic comb every ~170 Hz)."""
    n = int(0.8 * SR); t = np.arange(n) / SR
    f0 = 165 + 12 * t + 3 * np.sin(2 * np.pi * 6 * t)
    x = _saw(f0, t) * np.minimum(1, t / 0.03) * np.minimum(1, (0.8 - t) / 0.1)
    X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); X *= np.exp(-((np.log(f + 1) - np.log(1400)) ** 2) / 1.6); x = np.fft.irfft(X, n)
    return norm(x, -17)
def triad():
    """Bell triad 2300/2780/3260 Hz, all at once, ~0.55 s (ref: on every new age chapter: 16.3, 30.6, 45.5, 59.3 s)."""
    n = int(0.6 * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t) for f in (2300, 2780, 3260)) * np.minimum(1, t / 0.005) * np.exp(-t * 3.2)
    return norm(x, -16)
def arp():
    """Rising 6-step sparkle arpeggio 2600->4600 Hz (ref: happy / excited moments, 5.6 and 18.9 s)."""
    steps = 2600 * (4600 / 2600) ** (np.arange(6) / 5); d = 0.065
    n = int((d * 6 + 0.25) * SR); out = np.zeros(n)
    for i, f in enumerate(steps):
        a = int(i * d * SR); m = int(0.25 * SR); t = np.arange(m) / SR
        out[a:a + m] += np.sin(2 * np.pi * f * t) * np.exp(-t * 14) * np.minimum(1, t / 0.003)
    return norm(out, -17)
def wahwah():
    """Sad trombone (4 falling notes, wobble on the last) for letdowns (ref 11.6 dad groans, 19.5 shops closed, 26.3 bagel)."""
    notes = [(233, 0.22), (220, 0.22), (208, 0.22), (196, 0.6)]
    out = []
    for i, (f, dur) in enumerate(notes):
        m = int(dur * SR); t = np.arange(m) / SR
        f0 = f * (1 + (0.025 * np.sin(2 * np.pi * 6 * t) if i == 3 else 0))
        x = _saw(f0 * np.ones(m), t) * np.minimum(1, t / 0.02) * np.minimum(1, (dur - t) / 0.05)
        out.append(x)
    x = np.concatenate(out); n = len(x)
    X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); X *= np.exp(-((np.log(f + 1) - np.log(900)) ** 2) / 1.2); x = np.fft.irfft(X, n)
    return norm(x, -17)
def boing():
    """Spring boing: tone ~650 Hz with fast zig-zag pitch wobble (ref 24.2 and 60.7 s)."""
    n = int(0.45 * SR); t = np.arange(n) / SR
    f0 = 650 + 260 * np.sin(2 * np.pi * 22 * t) * np.exp(-t * 3)
    x = np.sin(2 * np.pi * np.cumsum(f0) / SR) * np.exp(-t * 5) * np.minimum(1, t / 0.004)
    return norm(x, -17)
def msg2():
    """Two-tone text blip 1900 -> 2300 Hz (ref: every incoming text, 32-39 s)."""
    def b(f, d):
        t = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * t) * np.minimum(1, t / 0.003) * np.minimum(1, (d - t) / 0.02)
    return norm(np.concatenate([b(1900, 0.08), np.zeros(int(0.03 * SR)), b(2300, 0.12)]), -18)
def crackle():
    """Firework crackle bursts (ref hook 0.45-0.7 s broadband sparkle)."""
    n = int(1.2 * SR); out = np.zeros(n)
    for k in range(40):
        a = int(rng.uniform(0, 1.1) * SR); m = int(0.012 * SR)
        out[a:a + m] += bandnoise(m, 3000, 9000) * np.exp(-np.arange(m) / (0.003 * SR)) * rng.uniform(0.3, 1)
    return norm(out, -24)


# ------------------------------------------------------------------ real CC0 recordings, natural sounds (../assets/sfx/freesfx, see SOURCE.md there)
FREE_DIR = ROOT.parent / 'assets' / 'sfx' / 'freesfx'
# cue -> (file, target LUFS, max seconds or None). Voice sits at -15 LUFS; effects 9-18 dB under it like the reference.
FREE = {
    'cry': ('baby-crying', -22, 3.0), 'fireworks': ('fireworks-distant', -30, 3.0), 'bell': ('small-hand-bell', -27, 1.6),
    'hornA': ('party-horn-blower', -24, None), 'hornB': ('party-horn-short', -25, None), 'chimes': ('wind-chime-sparkle', -27, None),
    'sparkle': ('magic-chime-sparkle', -29, 1.4), 'ticking': ('clock-ticking-tension', -28, 1.6), 'sigh': ('tired-sigh', -22, 2.2),
    'nosesigh': ('nose-sigh', -25, 2.0), 'mpop': ('mouth-pop', -27, None), 'tap': ('light-hit-tap', -29, None), 'thud': ('soft-thud-impact', -26, None),
    'page': ('page-turn', -28, 1.0), 'coins': ('coin-drop-clink', -28, None), 'boingR': ('cartoon-boing-bounce', -27, 1.2),
    'failbuzz': ('fail-buzzer-toy', -27, None), 'ping1': ('notification-ping-1', -26, None), 'ping2': ('notification-ping-2', -26, None),
    'ping5': ('notification-ping-5', -27, None), 'walla': ('crowd-chatter-walla', -36, 2.6), 'swoosh': ('soft-sheet-whoosh', -28, None),
    'swipe': ('quick-swipe-transition', -29, None), 'beep': ('cash-register-scan-beep', -28, None), 'snore': ('cartoon-snore', -28, 2.0),
    'yawn': ('big-yawn', -27, 2.0), 'idea': ('idea-ding', -27, 1.2), 'clink': ('glass-clink-cheers', -27, None), 'stapler': ('office-stapler', -28, None),
    'cafe': ('restaurant-chatter', -36, 3.0), 'applause': ('small-room-applause', -34, 2.5), 'giggle': ('baby-giggle', -28, 2.0),
    'kids': ('kids-laughing', -32, 2.4), 'crumple': ('paper-crumple', -28, 1.0), 'success': ('success-chime', -28, 1.6),
    'bubble': ('bubble-wrap-pop', -29, 0.6), 'counter': ('counter-bell-ding', -28, 1.2), 'msg': ('message-received-tone', -27, None),
    'tgiggle': ('toddler-giggle', -28, 2.0), 'flipb': ('book-page-flip', -28, 1.0), 'airswipe': ('air-swipe-whoosh', -29, None),
    'squeak': ('squeaky-toy-squeeze', -29, None), 'cork': ('champagne-cork-pop', -28, None), 'burst': ('firework-burst', -30, 2.0),
    'kiss': ('kiss-smooch', -28, None),
}
_FCACHE = {}
def free_sound(kind):
    if kind not in FREE: return None
    name, target, maxd = FREE[kind]
    f = FREE_DIR / f'{name}.wav'
    if not f.exists(): return None
    x, sr = sf.read(f, dtype='float64', always_2d=True); x = x.mean(axis=1)
    if sr != SR: x = np.interp(np.arange(0, len(x), sr / SR), np.arange(len(x)), x)
    if maxd and len(x) > maxd * SR:
        x = x[: int(maxd * SR)]; k = int(0.25 * SR); x[-k:] *= np.linspace(1, 0, k)
    if name not in _FCACHE:
        # loudness of the loudest 400 ms (momentary max) - robust for very short one-shots, where integrated LUFS is meaningless
        w = int(0.4 * SR); xx = np.pad(x, (0, max(0, w - len(x))))
        e = np.convolve(xx ** 2, np.ones(w) / w, mode='valid')
        _FCACHE[name] = 10 * np.log10(e.max() + 1e-12) - 0.691 + 3.0
    x *= db(target - _FCACHE[name])
    return x, 0.0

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
              stamp=stamp, shimmer=shimmer, rustle=rustle, buzz=buzz, flip=flip,
              babycry=babycry, horn=horn, triad=triad, arp=arp, wahwah=wahwah, boing=boing, msg2=msg2, crackle=crackle)

# Cues in frames from the start of each shot (they mirror the visual delays in src/scenes/shots.tsx).
def R(d, k): return round(d * k)
# Cues in frames from the start of each shot as a function of the shot length d (mirrors the delays in src/scenes/shots.tsx).
CUES = {  # Born in 2008 — natural recorded sounds on the reference's beats
    1: lambda d: [(0, 'cry'), (8, 'swoosh'), (16, 'bell')],
    2: lambda d: [(2, 'swoosh'), (10, 'thud')] + [(4 + i * 4, 'bubble') for i in range(0, 12, 3)] + [(R(d, .6), 'msg')],
    3: lambda d: [(0, 'airswipe'), (8, 'mpop'), (R(d, .5), 'tgiggle')],
    4: lambda d: [(0, 'bell'), (0, 'kids'), (R(d, .45) + 6, 'thud'), (R(d, .45) + 8, 'sparkle')],
    5: lambda d: [(0, 'chimes'), (R(d, .5), 'mpop')],
    6: lambda d: [(0, 'kids'), (4, 'sparkle')],
    7: lambda d: [(0, 'bell')] + [(2 + i * 6, 'bubble') for i in range(5)],
    8: lambda d: [(4, 'stapler'), (6, 'failbuzz')],
    9: lambda d: [(0, 'bell'), (6, 'swoosh'), (R(d, .75), 'beep')],
    10: lambda d: [(0, 'flipb'), (R(d, .35), 'stapler'), (R(d, .35) + 4, 'boingR')],
    11: lambda d: [(0, 'bell'), (2, 'swoosh'), (R(d, .6), 'mpop'), (R(d, .6) + 2, 'squeak')],
    12: lambda d: [(0, 'coins'), (8, 'swipe'), (R(d, .55), 'beep'), (R(d, .55) + 6, 'coins')],
    13: lambda d: [(2, 'mpop'), (R(d, .55), 'nosesigh')],
    14: lambda d: [(0, 'bell'), (0, 'walla'), (R(d, .5), 'success')],
    15: lambda d: [(2, 'thud'), (R(d, .45), 'failbuzz'), (R(d, .55), 'stapler')],
    16: lambda d: [(2, 'tap'), (6, 'swoosh'), (12, 'sparkle')],
    17: lambda d: [(0, 'page'), (4, 'mpop'), (R(d, .45), 'tap'), (R(d, .45) + 10, 'tap'), (R(d, .45) + 20, 'tap')],
    18: lambda d: [(0, 'bell'), (6, 'ping1'), (R(d, .5), 'nosesigh')],
    19: lambda d: [(0, 'msg'), (6, 'kiss'), (R(d, .5), 'mpop')],
    20: lambda d: [(0, 'walla'), (2, 'swoosh'), (R(d, .5), 'boingR')],
    21: lambda d: [(i * 2, 'bubble') for i in range(0, 14, 4)] + [(R(d, .4), 'squeak')],
    22: lambda d: [(0, 'bell'), (0, 'walla'), (R(d, .55), 'stapler'), (R(d, .55) + 2, 'failbuzz')],
    23: lambda d: [(i * 3, 'tap') for i in range(6)],
    24: lambda d: [(0, 'page'), (4, 'swoosh'), (R(d, .15), 'success'), (R(d, .6), 'mpop')],
    25: lambda d: [(0, 'giggle')] + [(i * 6, 'bubble') for i in range(6)] + [(R(d, .5), 'coins')],
    26: lambda d: [(0, 'bell'), (4, 'mpop'), (8, 'kids')],
    27: lambda d: [(R(d, .1), 'mpop'), (R(d, .55), 'swipe'), (R(d, .55) + 3, 'stapler')],
    28: lambda d: [(0, 'bell'), (0, 'applause'), (4, 'cork'), (10, 'burst')],
    29: lambda d: [(0, 'crumple'), (R(d, .5), 'sparkle')],
    30: lambda d: [(0, 'crumple'), (6, 'chimes')],
    31: lambda d: [(2, 'kiss'), (R(d, .55), 'sparkle')],
    32: lambda d: [(0, 'bell'), (0, 'kids'), (6, 'mpop')],
    33: lambda d: [(2, 'thud'), (4, 'sparkle')],
    34: lambda d: [(2, 'mpop'), (R(d, .55), 'tgiggle')],
    35: lambda d: [(0, 'swoosh'), (6, 'chimes')],
    36: lambda d: [(0, 'swipe'), (2, 'mpop'), (R(d, .4), 'idea')],
}
AGE_FLIP_SHOTS = []

def main():
    tl = json.loads((ROOT / 'src/data/timeline.json').read_text())
    shots = list(tl['shots'])
    total = tl['meta']['duration']
    starts = {s['id']: (0 if i == 0 else round(s['start'] * FPS)) for i, s in enumerate(shots)}
    ends = {s['id']: (round(shots[i + 1]['start'] * FPS) if i + 1 < len(shots) else round(total * FPS)) for i, s in enumerate(shots)}
    n = int(total * SR) + SR
    mix = np.zeros((n, 2))
    rows = []
    cache = {}
    def place(frame, kind, pan=0.0):
        if kind not in cache:
            got = free_sound(kind) or lib_sound(kind)
            cache[kind] = got if got else (SOUNDS[kind](), 0.0)
        x, sync = cache[kind]; i = max(0, int((frame / FPS - sync) * SR))
        m = min(len(x), n - i)
        if m <= 0: return
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        mix[i:i + m, 0] += x[:m] * l * 1.41; mix[i:i + m, 1] += x[:m] * r * 1.41
        rows.append((round(frame / FPS, 3), kind))
    for sid, cf in CUES.items():
        if sid not in starts: continue
        for k, (fr, kind) in enumerate(cf(ends[sid] - starts[sid])):
            if starts[sid] + fr < ends[sid] + 6:
                place(starts[sid] + fr, kind, pan=((k % 3) - 1) * 0.25)
    for sid in AGE_FLIP_SHOTS:
        place(starts[sid], 'flip', pan=0.5)
    mix = np.clip(mix, -0.98, 0.98)[: int(total * SR)]
    out = ROOT / 'out'; out.mkdir(exist_ok=True)
    sf.write(ROOT / 'public/sfx.wav', mix, SR, subtype='PCM_16')
    sf.write(out / 'b2008_sfx.wav', mix, SR, subtype='PCM_16')
    rows.sort()
    with open(out / 'b2008_sfx_cues.csv', 'w', newline='') as f:
        w = csv.writer(f); w.writerow(['time_s', 'sound']); w.writerows(rows)
    from collections import Counter
    print(f"{len(rows)} effects over {total:.1f}s (1 every {total / len(rows):.2f}s):", dict(Counter(k for _, k in rows)))

if __name__ == '__main__':
    main()
