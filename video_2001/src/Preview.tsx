import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import words from './data/words.json';
import {Character, mom, dad, you, Newborn} from '../../shared/cast';
import {StarLabel, StarQuestion, StarAge} from '../../shared/ui';
import {SetBack} from './art/Sets';
import {Sparkles} from './art/Props';

const OL = '#1B1830', PURPLE_DARK = '#2A0E6B', YELLOW = '#FFC21A';
const KEY = /^(2001|NIGHTMARE|SEPTEMBER|3RD)/;
const STAR = 'M 0 -50 L 14.7 -20.2 L 47.6 -15.5 L 23.8 7.7 L 29.4 40.5 L 0 25 L -29.4 40.5 L -23.8 7.7 L -47.6 -15.5 L -14.7 -20.2 Z';

/** chunks of 2-3 words, breaking at punctuation */
const chunks = (() => {
  const out: {ws: typeof words; start: number; end: number}[] = [];
  let cur: typeof words = [];
  words.forEach((w, i) => {
    cur.push(w);
    const nxt = words[i + 1];
    if (!nxt || cur.length === 3 || /[.,?!]$/.test(w.word) || (cur.length === 2 && nxt && /[.,?!]$/.test(nxt.word) === false && words[i + 2] && /[.,?!]$/.test(words[i + 2].word))) {
      out.push({ws: cur, start: cur[0].start, end: nxt ? nxt.start : w.end}); cur = [];
    }
  });
  return out;
})();

const clean = (w: string) => w.replace(/[.,!?"]/g, '').toUpperCase();
const fit = (ws: {word: string}[]) => { const n = ws.map((w) => clean(w.word)).join(' ').length; return n > 13 ? Math.max(58, Math.floor(92 * 13 / n)) : 92; };

/** Option 1: white heavy caps, thick dark-purple outline, key words yellow, star pops on key words. */
const CaptionsA: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  const c = chunks.find((x) => t >= x.start - 0.02 && t < x.end);
  if (!c) return null;
  const local = (t - c.start) * fps;
  const s = interpolate(local, [0, 2, 4], [0.8, 1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const hasKey = c.ws.some((w) => KEY.test(clean(w.word)));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center', zIndex: 60}}>
      <div style={{transform: `translateY(-50%) scale(${s})`, display: 'flex', gap: 26, position: 'relative'}}>
        {c.ws.map((w, i) => {
          const txt = clean(w.word); const key = KEY.test(txt);
          return <span key={i} style={{fontFamily: '"Nunito"', fontWeight: 900, fontSize: fit(c.ws), lineHeight: 1, color: key ? YELLOW : '#fff', WebkitTextStroke: `16px ${PURPLE_DARK}`, paintOrder: 'stroke fill', textShadow: `0 7px 0 ${PURPLE_DARK}`}}>{txt}</span>;
        })}
        {hasKey && <svg width={70} height={70} viewBox="-55 -55 110 110" style={{position: 'absolute', right: -50, top: -46, transform: `scale(${interpolate(local, [0, 4, 7], [0, 1.2, 1], {extrapolateRight: 'clamp'})}) rotate(${local * 4}deg)`}}><path d={STAR} fill={YELLOW} stroke={OL} strokeWidth={7} /></svg>}
      </div>
    </div>
  );
};

/** Option 2: karaoke, white words, the spoken word turns yellow and grows. */
const CaptionsB: React.FC<{t: number; fps: number}> = ({t, fps}) => {
  const c = chunks.find((x) => t >= x.start - 0.02 && t < x.end);
  if (!c) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center', zIndex: 60}}>
      <div style={{transform: 'translateY(-50%)', display: 'flex', gap: 30}}>
        {c.ws.map((w, i) => {
          const next = c.ws[i + 1]?.start ?? c.end;
          const on = t >= w.start - 0.03 && t < next;
          const pop = on ? interpolate((t - w.start) * fps, [0, 2, 4], [1, 1.16, 1.1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
          return <span key={i} style={{display: 'inline-block', transform: `scale(${pop})`, fontFamily: '"Nunito"', fontWeight: 900, fontSize: fit(c.ws), lineHeight: 1, color: on ? YELLOW : '#fff', WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', textShadow: '0 7px 0 #000'}}>{clean(w.word)}</span>;
        })}
      </div>
    </div>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + f * 0.0006})`}}>
        <SetBack name="hospital_room" frame={f} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
          <rect x={0} y={1180} width={1080} height={740} fill="#E9D8C4" />
          <rect x={140} y={560} width={800} height={1000} rx={70} fill="#C9B6F2" stroke={OL} strokeWidth={9} />
          <rect x={210} y={660} width={660} height={300} rx={50} fill="#fff" stroke={OL} strokeWidth={8} />
          <Character {...mom({expr: 'worried', arms: 'hug'})} x={540} y={700 + 336.6 * 2.5} s={2.5} frame={f} seed={4} />
          <Newborn x={540} y={1040} s={2.0} f={f} cry />
          <path d="M 60 1360 Q 540 1290 1020 1360 L 1060 1940 L 20 1940 Z" fill="#E6DDFB" stroke={OL} strokeWidth={9} />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={90 + i * 4} y1={1440 + i * 95} x2={990 - i * 4} y2={1440 + i * 95} stroke="#C9B6F2" strokeWidth={10} />)}
        </svg>
      </div>
      <StarQuestion text="BORN IN 2001?" f={f} />
    </AbsoluteFill>
  );
};

const DadShot: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [0, 9, 12, 15], [-900, 0, -30, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + f * 0.0008})`}}>
        <SetBack name="hospital_room" frame={f + 80} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
          <rect x={0} y={1180} width={1080} height={740} fill="#E9D8C4" />
          <ellipse cx={540} cy={1730} rx={500} ry={150} fill="#C9B6F2" />
          <Character {...dad({expr: 'grin', arms: 'hold'})} x={540} y={1760} s={2.3} frame={f} seed={31} />
          <Newborn x={540} y={1330} s={1.35} f={f} />
          <g transform={`translate(0 ${drop})`}>
            <g transform="translate(830 540) rotate(6)">
              <rect x={-170} y={0} width={340} height={360} rx={24} fill="#fff" stroke={OL} strokeWidth={8} />
              <path d="M -170 24 Q -170 0 -146 0 L 146 0 Q 170 0 170 24 L 170 86 L -170 86 Z" fill="#7133F0" stroke={OL} strokeWidth={8} />
              <text x={0} y={60} fontSize={42} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">SEPTEMBER</text>
              <text x={0} y={260} fontSize={170} fontWeight={900} textAnchor="middle" fill="#212529" fontFamily="Nunito">3</text>
              <text x={0} y={330} fontSize={44} fontWeight={900} textAnchor="middle" fill="#868E96" fontFamily="Nunito">2001</text>
            </g>
          </g>
          <Sparkles x={540} y={900} frame={f} spread={300} n={6} />
        </svg>
      </div>
      <StarAge age={0} f={f} />
    </AbsoluteFill>
  );
};

export const Preview: React.FC<{opt: 'A' | 'B'}> = ({opt}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Sequence durationInFrames={Math.round(3.05 * fps)}><Hook /></Sequence>
      <Sequence from={Math.round(3.05 * fps)}><DadShot /></Sequence>
      <StarLabel text="BORN IN 2001" f={frame} />
      {opt === 'A' ? <CaptionsA t={t} fps={fps} /> : <CaptionsB t={t} fps={fps} />}
      <Audio src={staticFile('vo.mp3')} endAt={Math.round(5.4 * fps)} />
    </AbsoluteFill>
  );
};
