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

export const SeriesLabel: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', top: 284, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 50}}>
    <div style={{background: C.label, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 30, letterSpacing: 1.5, padding: '9px 30px 10px', borderRadius: 40, border: '3px solid #4A23A8', boxShadow: '0 3px 0 rgba(0,0,0,0.18)', lineHeight: 1.1}}>
      {text}
    </div>
  </div>
);

export const QuestionBox: React.FC<{text: string; f: number; animate?: boolean}> = ({text, f, animate}) => {
  const s = animate ? popScale(f, 0, 7) : 1;
  return (
    <div style={{position: 'absolute', top: 372, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 40}}>
      <div style={{transform: `scale(${s})`, minWidth: 860, whiteSpace: 'nowrap', boxSizing: 'border-box', background: '#FDFDFC', border: `5px solid ${C.outline}`, borderRadius: 18, boxShadow: '0 8px 0 rgba(0,0,0,0.16)', padding: '24px 30px 26px', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 72, lineHeight: 1, color: C.qText, letterSpacing: -0.5}}>
        {text}
      </div>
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
  const fs = 40, perLine = Math.max(6, Math.floor((w - 40) / (fs * 0.68)));
  const words = text.split(' ');
  let lines = 1, cur = 0;
  for (const wd of words) { if (cur + wd.length + (cur ? 1 : 0) > perLine) { lines++; cur = wd.length; } else cur += wd.length + (cur ? 1 : 0); }
  const bh = lines * fs * 1.12 + 34 + 10;
  const by = y + bh - 8; // tail base sits on the bottom edge
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 35, transformOrigin: `${tailX}px ${tailY}px`, transform: `scale(${s})`}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={`M ${tailX * 0.25 + x * 0.75 - 24} ${by} L ${tailX} ${tailY} L ${tailX * 0.25 + x * 0.75 + 24} ${by} Z`} fill="#fff" stroke={C.outline} strokeWidth={5} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: bx, top: y, width: w, boxSizing: 'border-box', background: '#fff', border: `5px solid ${C.outline}`, borderRadius: 24, padding: '16px 20px 18px', fontFamily: FONT, fontWeight: 900, fontSize: fs, lineHeight: 1.12, color: '#1C1C1C', textAlign: 'center', boxShadow: '0 5px 0 rgba(0,0,0,0.12)'}}>
        {text}
      </div>
      {/* cover the tail's base line so the bubble reads as one shape */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={`M ${tailX * 0.25 + x * 0.75 - 18} ${by - 6} L ${tailX * 0.25 + x * 0.75 + 18} ${by - 6} L ${tailX * 0.25 + x * 0.75} ${by + 8} Z`} fill="#fff" />
      </svg>
    </div>
  );
};

export const Captions: React.FC<{caps: {text: string; start: number; end: number}[]; t: number; fps: number}> = ({caps, t, fps}) => {
  const c = caps.find((x) => t >= x.start - 0.02 && t < x.end);
  if (!c) return null;
  const local = (t - c.start) * fps;
  const s = interpolate(local, [0, 2.5, 5], [0.82, 1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const est = c.text.length * 76 * 0.68;
  const fsz = est > 990 ? Math.floor(76 * 990 / est) : 76;
  const base: React.CSSProperties = {fontFamily: FONT, fontWeight: 900, fontSize: fsz, lineHeight: 1, letterSpacing: 1, whiteSpace: 'nowrap', textAlign: 'center'};
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1288, height: 0, display: 'flex', justifyContent: 'center', zIndex: 60}}>
      <div style={{position: 'relative', transform: `translateY(-50%) scale(${s})`}}>
        <div style={{...base, color: C.capStroke, WebkitTextStroke: `18px ${C.capStroke}`, position: 'absolute', inset: 0, transform: 'translateY(5px)'}}>{c.text}</div>
        <div style={{...base, color: C.capStroke, WebkitTextStroke: `16px ${C.capStroke}`, position: 'absolute', inset: 0}}>{c.text}</div>
        <div style={{...base, color: C.capFill, position: 'relative'}}>{c.text}</div>
      </div>
    </div>
  );
};

export const FindingBox: React.FC<{finding: string; citation: string; f: number}> = ({finding, citation, f}) => (
  <div style={{position: 'absolute', top: 370, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 40, transform: `scale(${popScale(f, 0, 7)})`}}>
    <div style={{maxWidth: 920, background: '#fff', border: `5px solid ${C.crimson}`, borderRadius: 8, padding: '14px 26px 16px', fontFamily: FONT, fontWeight: 900, fontSize: 50, lineHeight: 1.1, color: C.crimson, textAlign: 'center'}}>
      {finding}
    </div>
    <div style={{marginTop: 10, maxWidth: 900, background: '#fff', border: `2.5px solid ${C.outline}`, borderRadius: 4, padding: '5px 16px 6px', fontFamily: FONT, fontWeight: 800, fontSize: 24, color: '#33302E', textAlign: 'center'}}>
      {citation}
    </div>
  </div>
);
