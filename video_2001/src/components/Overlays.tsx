import React from 'react';
import {interpolate, Easing} from 'remotion';
import {C, FONT} from '../theme';

// 0.8 -> 1.05 -> 1.0 pop (props, bubbles, boxes)
export const popScale = (f: number, delay = 0, dur = 8) => {
  const t = f - delay;
  if (t < 0) return 0;
  return interpolate(t, [0, dur * 0.6, dur], [0.8, 1.05, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
};
export const popOpacity = (f: number, delay = 0) => interpolate(f - delay, [0, 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/** Reference layout: pill centered at y~145 (7.6%), ~440x76, dark outline, white heavy caps. */
export const SeriesLabel: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', top: 106, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 50}}>
    <div style={{background: C.label, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 1, padding: '12px 40px 14px', borderRadius: 50, border: `5px solid ${C.outline}`, lineHeight: 1.1}}>
      {text}
    </div>
  </div>
);

/** Hook box: pops from ~45% to full size in 0.25 s (reference 0.0 s -> 0.25 s), then sits still until the cut. */
export const QuestionBox: React.FC<{text: string; f: number; animate?: boolean}> = ({text, f, animate}) => {
  const s = animate ? interpolate(f, [0, 5, 7.5], [0.45, 1.07, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)}) : 1;
  return (
    <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 40}}>
      <div style={{transform: `scale(${s})`, whiteSpace: 'nowrap', background: '#FFFFFF', border: `6px solid ${C.outline}`, borderRadius: 20, boxShadow: `0 8px 0 ${C.outline}`, padding: '22px 44px 24px', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 74, lineHeight: 1, color: C.qText}}>
        {text}
      </div>
    </div>
  );
};

/** Corner tear-off calendar "DEC / AGE / n" (reference top-right), flips when the age changes. */
export const AgeCalendar: React.FC<{age: number; prev?: number; f: number; month?: string}> = ({age, prev, f, month = 'DEC'}) => {
  const flip = prev !== undefined && prev !== age ? interpolate(f, [0, 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const page = (n: number, style: React.CSSProperties = {}) => (
    <div style={{position: 'absolute', inset: 0, background: '#fff', border: `5px solid ${C.outline}`, borderRadius: 14, overflow: 'hidden', ...style}}>
      <div style={{background: '#E2352F', borderBottom: `5px solid ${C.outline}`, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 30, textAlign: 'center', lineHeight: '44px'}}>{month}</div>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 20, color: '#868E96', textAlign: 'center', marginTop: 6}}>AGE</div>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 64, color: '#212529', textAlign: 'center', lineHeight: '66px'}}>{n}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 908, top: 262, width: 140, height: 175, zIndex: 45}}>
      {page(age)}
      {flip < 1 && prev !== undefined && page(prev, {transformOrigin: '50% 0%', transform: `rotateX(${flip * 100}deg) rotate(${flip * -14}deg) translateY(${flip * 60}px)`, opacity: 1 - flip * 0.6})}
      <div style={{position: 'absolute', left: 28, top: -12, width: 18, height: 18, borderRadius: 9, background: '#ADB5BD', border: `4px solid ${C.outline}`}} />
      <div style={{position: 'absolute', right: 28, top: -12, width: 18, height: 18, borderRadius: 9, background: '#ADB5BD', border: `4px solid ${C.outline}`}} />
    </div>
  );
};

export const AgeAccent: React.FC<{text: string; x: number; y: number; f: number}> = ({text, x, y, f}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(-9deg) scale(${popScale(f, 0, 7)})`, zIndex: 30, fontFamily: FONT, fontWeight: 900, fontSize: 112, color: C.accent, WebkitTextStroke: `8px ${C.outline}`, paintOrder: 'stroke fill', textShadow: '0 6px 0 rgba(0,0,0,0.2)'}}>
    {`'${text}`}
  </div>
);

export type BubbleSpec = {text: string; x: number; y: number; tailX: number; tailY: number; w?: number; delay?: number};

export const SpeechBubble: React.FC<BubbleSpec & {f: number}> = ({text, x, y, tailX, tailY, w = 430, delay = 0, f}) => {
  const s = popScale(f, delay, 7);
  if (s === 0) return null;
  // tail: a triangle from the bubble edge toward (tailX, tailY)
  const bx = x - w / 2;
  const fs = 42, perLine = Math.max(6, Math.floor((w - 40) / (fs * 0.68)));
  const words = text.split(' ');
  let lines = 1, cur = 0;
  for (const wd of words) { if (cur + wd.length + (cur ? 1 : 0) > perLine) { lines++; cur = wd.length; } else cur += wd.length + (cur ? 1 : 0); }
  const bh = lines * fs * 1.12 + 34 + 10;
  const by = y + bh - 8; // tail base sits on the bottom edge
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 35, transformOrigin: `${tailX}px ${tailY}px`, transform: `scale(${s})`}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={`M ${tailX * 0.25 + x * 0.75 - 24} ${by} L ${tailX} ${tailY} L ${tailX * 0.25 + x * 0.75 + 24} ${by} Z`} fill="#fff" stroke={C.outline} strokeWidth={6} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: bx, top: y, width: w, boxSizing: 'border-box', background: '#fff', border: `6px solid ${C.outline}`, borderRadius: 24, padding: '16px 20px 18px', fontFamily: FONT, fontWeight: 900, fontSize: fs, lineHeight: 1.12, color: '#111', textAlign: 'center', boxShadow: `0 6px 0 ${C.outline}`}}>
        {text}
      </div>
      {/* cover the tail's base line so the bubble reads as one shape */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={`M ${tailX * 0.25 + x * 0.75 - 18} ${by - 6} L ${tailX * 0.25 + x * 0.75 + 18} ${by - 6} L ${tailX * 0.25 + x * 0.75} ${by + 8} Z`} fill="#fff" />
      </svg>
    </div>
  );
};

/** Captions measured on the reference (see CAPTION_SPEC.md): black-weight caps, cyan #3EEEF4 or yellow #FEE049,
 *  navy outline ~11 px + hard 5 px drop shadow, centered at ~68.5% height (y ~1315), 2-3 words, cut on instantly. */
export const Captions: React.FC<{caps: {text: string; start: number; end: number; hl?: boolean}[]; t: number; fps: number}> = ({caps, t, fps}) => {
  const c = caps.find((x) => t >= x.start - 0.02 && t < x.end);
  if (!c) return null;
  const local = (t - c.start) * fps;
  const s = interpolate(local, [0, 2, 4], [0.9, 1.04, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const est = c.text.length * 104 * 0.7;
  const fsz = est > 980 ? Math.floor((104 * 980) / est) : 104;
  const navy = '#0D1F3A';
  const base: React.CSSProperties = {fontFamily: FONT, fontWeight: 900, fontSize: fsz, lineHeight: 1, letterSpacing: 0.5, whiteSpace: 'nowrap', textAlign: 'center'};
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1315, height: 0, display: 'flex', justifyContent: 'center', zIndex: 60}}>
      <div style={{position: 'relative', transform: `translateY(-50%) scale(${s})`}}>
        <div style={{...base, color: navy, WebkitTextStroke: `22px ${navy}`, position: 'absolute', inset: 0, transform: 'translateY(6px)'}}>{c.text}</div>
        <div style={{...base, color: navy, WebkitTextStroke: `22px ${navy}`, position: 'absolute', inset: 0}}>{c.text}</div>
        <div style={{...base, color: c.hl ? '#FEE049' : '#3EEEF4', position: 'relative'}}>{c.text}</div>
      </div>
    </div>
  );
};

export const FindingBox: React.FC<{finding: string; citation: string; f: number}> = ({finding, citation, f}) => (
  <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 40, transform: `scale(${popScale(f, 0, 7)})`}}>
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 24, color: '#4A4560', marginBottom: 10}}>{citation}</div>
    <div style={{maxWidth: 940, background: '#fff', border: `6px solid ${C.outline}`, borderRadius: 18, overflow: 'hidden', boxShadow: `0 8px 0 ${C.outline}`}}>
      <div style={{background: '#E2352F', color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 30, textAlign: 'center', padding: '8px 20px', borderBottom: `6px solid ${C.outline}`}}>FACT</div>
      <div style={{padding: '16px 30px 20px', fontFamily: FONT, fontWeight: 900, fontSize: 52, lineHeight: 1.1, color: '#1C1A2E', textAlign: 'center'}}>{finding}</div>
    </div>
  </div>
);

/** Karaoke captions (2026 viral style): 2-3 words, white caps with a heavy black outline, the word being spoken
 *  turns green and grows; key words (numbers, months) stay yellow. Lower-middle of the frame. */
export const KaraokeCaptions: React.FC<{caps: {text: string; start: number; end: number}[]; words: {word: string; start: number; end: number}[]; t: number; fps: number}> = ({caps, words, t, fps}) => {
  const ci = caps.findIndex((x) => t >= x.start - 0.02 && t < x.end);
  if (ci < 0) return null;
  const c = caps[ci];
  const parts = c.text.split(' ');
  const ws = words.filter((w) => w.start >= c.start - 0.01 && w.start < c.end - 0.01).slice(0, parts.length);
  const enter = interpolate((t - c.start) * fps, [0, 3], [0.85, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const KEY = /^(\d|JANUARY|YES|NO|MAY|SUMMER|NOT|HEAD|WARM|MONTH|EXAMS|PAPERS|FAR)/;
  const total = parts.join(' ').length;
  const fsz = total > 12 ? Math.max(60, Math.floor(96 * 12 / total)) : 96; // keeps lines inside ~860 px (clear of TikTok's right-side buttons)
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1270, display: 'flex', justifyContent: 'center', zIndex: 60}}>
      <div style={{transform: `translateY(-50%) scale(${enter})`, display: 'flex', gap: 50, whiteSpace: 'nowrap'}}>
        {parts.map((p, i) => {
          const w = ws[i];
          const active = w ? t >= w.start - 0.03 && t < (ws[i + 1]?.start ?? c.end) : false;
          const pop = active && w ? interpolate((t - w.start) * fps, [0, 2, 4], [1, 1.14, 1.08], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
          const col = active ? '#3DFF6E' : KEY.test(p) ? '#FFE14D' : '#FFFFFF';
          const base: React.CSSProperties = {fontFamily: FONT, fontWeight: 900, fontSize: fsz, lineHeight: 1, letterSpacing: 0.5};
          return (
            <div key={i} style={{position: 'relative', transform: `scale(${pop}) rotate(${active ? -2 : 0}deg)`}}>
              <div style={{...base, color: '#000', WebkitTextStroke: '20px #000', position: 'absolute', inset: 0, transform: 'translateY(7px)'}}>{p}</div>
              <div style={{...base, color: '#000', WebkitTextStroke: '20px #000', position: 'absolute', inset: 0}}>{p}</div>
              <div style={{...base, color: col, position: 'relative'}}>{p}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** born.likethis-style captions in our green: 2-3 words, ALL CAPS, black-weight rounded font, thick dark outline
 *  + hard drop shadow, centered just above the floor line, quick pop-in on each new chunk. */
export const GreenCaptions: React.FC<{caps: {text: string; start: number; end: number}[]; t: number; fps: number}> = ({caps, t, fps}) => {
  const c = caps.find((x) => t >= x.start - 0.02 && t < x.end);
  if (!c) return null;
  const local = (t - c.start) * fps;
  const s = interpolate(local, [0, 2, 4], [0.82, 1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const est = c.text.length * 100 * 0.68;
  const fsz = est > 880 ? Math.floor((100 * 880) / est) : 100;
  const dark = '#0B2A14';
  const base: React.CSSProperties = {fontFamily: FONT, fontWeight: 900, fontSize: fsz, lineHeight: 1, letterSpacing: 0.5, whiteSpace: 'nowrap', textAlign: 'center'};
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1300, height: 0, display: 'flex', justifyContent: 'center', zIndex: 60}}>
      <div style={{position: 'relative', transform: `translateY(-50%) scale(${s})`}}>
        <div style={{...base, color: dark, WebkitTextStroke: `22px ${dark}`, position: 'absolute', inset: 0, transform: 'translateY(7px)'}}>{c.text}</div>
        <div style={{...base, color: dark, WebkitTextStroke: `22px ${dark}`, position: 'absolute', inset: 0}}>{c.text}</div>
        <div style={{...base, color: '#5BEA6E', position: 'relative'}}>{c.text}</div>
      </div>
    </div>
  );
};
