import React from 'react';
import {interpolate} from 'remotion';

/** Reference (medvision) caption style: white rounded heavy sans, thin black outline, script's own casing,
 *  2-3 words per chunk, centred at ~76% of the frame height (clear of TikTok's bottom UI). */
type W = {word: string; start: number; end: number};
export type Chunk = {text: string; start: number; end: number};

export const chunkWords = (ws: W[]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: W[] = [];
  const flush = () => { if (cur.length) out.push({text: cur.map((w) => w.word).join(' '), start: cur[0].start, end: cur[cur.length - 1].end}); cur = []; };
  for (const w of ws) {
    cur.push(w);
    const txt = cur.map((x) => x.word).join(' ');
    if (cur.length >= 3 || txt.length >= 14 || /[.,!?:]$/.test(w.word)) flush();
  }
  flush();
  // hold each chunk until the next one starts (no blank flashes between words)
  for (let i = 0; i < out.length - 1; i++) if (out[i + 1].start - out[i].end < 0.6) out[i].end = out[i + 1].start;
  return out;
};

export const WhiteCaptions: React.FC<{chunks: Chunk[]; t: number; fps: number}> = ({chunks, t, fps}) => {
  const c = chunks.find((x) => t >= x.start - 0.03 && t < x.end);
  if (!c) return null;
  const local = (t - c.start) * fps;
  const s = interpolate(local, [0, 3], [0.9, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fsz = c.text.length > 13 ? Math.max(64, Math.floor(84 * 13 / c.text.length)) : 84;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1460, height: 0, display: 'flex', justifyContent: 'center', zIndex: 60}}>
      <div style={{transform: `translateY(-50%) scale(${s})`, fontFamily: '"Nunito", sans-serif', fontWeight: 900, fontSize: fsz, lineHeight: 1, whiteSpace: 'nowrap',
        color: '#3FB6FF', WebkitTextStroke: '9px #0B1F3A', paintOrder: 'stroke fill', textShadow: '0 4px 6px rgba(0,0,0,0.35)'}}>{c.text}</div>
    </div>
  );
};
