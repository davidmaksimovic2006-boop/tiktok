import React from 'react';
import {interpolate, Easing} from 'remotion';
import {Scene, Pop, Slide, Drop, Float, feet} from './Scene';
import {Character, you, mom, kidA, kidB, kidC, son, Age, CharProps} from '../art/Character';
import {Gift, Sparkles, Hearts, Confetti, Cake, HighChair, StarBadge, Balloons} from '../art/Props';
import {MonthGrid} from '../art/Sets';
import {QuestionBox, FindingBox, SpeechBubble, popScale} from '../components/Overlays';
import {C} from '../theme';

type R = (f: number, d: number) => React.ReactNode;
const OL = C.outline;
export const QTEXT = 'BORN IN 2001?';
export const BDAY = 3;
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: Easing.inOut(Easing.quad)});
const T = (props: React.SVGProps<SVGTextElement> & {children: React.ReactNode}) => <text fontFamily="Nunito" fontWeight={900} textAnchor="middle" {...props} />;

// ------------------------------------------------------------------ small props
const Stamp: React.FC<{x: number; y: number; f: number; delay?: number; text?: string; color?: string; s?: number}> = ({x, y, f, delay = 0, text, color = '#E2352F', s = 1}) => {
  if (f < delay) return null;
  const k = interpolate(f - delay, [0, 4, 7], [2.2, 0.9, 1], clamp) * s;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(-12)`} opacity={interpolate(f - delay, [0, 2], [0, 1], clamp)}>
      {text ? (
        <g><rect x={-230} y={-60} width={460} height={120} rx={14} fill="none" stroke={color} strokeWidth={12} /><T x={0} y={24} fontSize={62} fill={color}>{text}</T></g>
      ) : (
        <path d="M -110 -110 L 110 110 M 110 -110 L -110 110" stroke={color} strokeWidth={34} strokeLinecap="round" />
      )}
    </g>
  );
};
const Snow: React.FC<{f: number; n?: number; top?: number; bottom?: number}> = ({f, n = 26, top = 0, bottom = 1920}) => (
  <g>{Array.from({length: n}).map((_, i) => <circle key={i} cx={(i * 139 + Math.sin((f + i * 7) / 9) * 14) % 1080} cy={top + (((i * 211) + f * (3 + (i % 3))) % (bottom - top))} r={6 + (i % 3) * 3} fill="#fff" stroke={OL} strokeWidth={1.5} />)}</g>
);
const Mug: React.FC<{x: number; y: number; s?: number; f: number; marsh?: number}> = ({x, y, s = 1, f, marsh = 3}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-50 + i * 50} -190 q ${Math.sin(f / 6 + i) * 20} -40 0 -80 q ${-Math.sin(f / 6 + i) * 20} -40 0 -80`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.85} />)}
    <path d="M 120 -130 q 80 0 80 60 q 0 60 -80 60" stroke={OL} strokeWidth={34} fill="none" />
    <path d="M 120 -130 q 80 0 80 60 q 0 60 -80 60" stroke="#E2352F" strokeWidth={20} fill="none" />
    <rect x={-140} y={-180} width={280} height={190} rx={30} fill="#E2352F" stroke={OL} strokeWidth={8} />
    <ellipse cx={0} cy={-178} rx={130} ry={26} fill="#8A4B22" stroke={OL} strokeWidth={6} />
    {Array.from({length: marsh}).map((_, i) => <rect key={i} x={-90 + i * 55} y={-200 + (i % 2) * 8} width={46} height={36} rx={10} fill="#fff" stroke={OL} strokeWidth={5} transform={`rotate(${i * 17 - 10} ${-67 + i * 55} -182)`} />)}
    <path d="M -60 -100 l 30 -30 l 30 30 l 30 -30 l 30 30" stroke="#fff" strokeWidth={10} fill="none" opacity={0.8} />
  </g>
);
const Paper: React.FC<{x: number; y: number; s?: number; rot?: number; title: string; lines?: string[]; color?: string}> = ({x, y, s = 1, rot = 0, title, lines = [], color = '#fff'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-200} y={-260} width={400} height={520} rx={12} fill={color} stroke={OL} strokeWidth={8} />
    <T x={0} y={-190} fontSize={42} fill={OL}>{title}</T>
    {lines.map((l, i) => <T key={i} x={0} y={-100 + i * 80} fontSize={54} fill="#343A40">{l}</T>)}
    {Array.from({length: 4}).map((_, i) => <line key={i} x1={-150} y1={60 + i * 50} x2={150} y2={60 + i * 50} stroke="#ADB5BD" strokeWidth={6} />)}
  </g>
);
const Badge: React.FC<{x: number; y: number; text: string; color?: string; s?: number}> = ({x, y, text, color = '#FFD43B', s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-text.length * 19 - 30} y={-42} width={text.length * 38 + 60} height={84} rx={42} fill={color} stroke={OL} strokeWidth={7} />
    <T x={0} y={18} fontSize={50} fill={OL}>{text}</T>
  </g>
);
const Table: React.FC<{y?: number; color?: string}> = ({y = 1230, color = '#B5743A'}) => (
  <g><rect x={60} y={y} width={960} height={44} rx={12} fill={color} stroke={OL} strokeWidth={8} /><rect x={110} y={y + 44} width={40} height={200} fill={color} stroke={OL} strokeWidth={7} /><rect x={930} y={y + 44} width={40} height={200} fill={color} stroke={OL} strokeWidth={7} /></g>
);
const Couch: React.FC = () => (
  <g>
    <rect x={40} y={900} width={1000} height={300} rx={60} fill="#20C997" stroke={OL} strokeWidth={8} />
    <rect x={10} y={1000} width={130} height={290} rx={45} fill="#12B886" stroke={OL} strokeWidth={8} />
    <rect x={940} y={1000} width={130} height={290} rx={45} fill="#12B886" stroke={OL} strokeWidth={8} />
  </g>
);
const FloorStuff: React.FC<{f: number}> = () => null;
const Rug: React.FC = () => (
  <g>
    <ellipse cx={540} cy={1620} rx={440} ry={150} fill="#4DABF7" stroke={OL} strokeWidth={8} />
    <ellipse cx={540} cy={1620} rx={360} ry={110} fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="26 18" />
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${300 + i * 95} 1600 l 14 14 l -14 14 l -14 -14 Z`} fill="#fff" />)}
  </g>
);

const friend = (k: number, age: Age, extra: Record<string, unknown> = {}) => (k === 0 ? kidA(age, extra) : k === 1 ? kidB(age, extra) : kidC(age, extra));


// ------------------------------------------------------------------ February cast + props
type P = Omit<CharProps, 'x' | 'y'>;
const dad = (extra: Partial<P> = {}): P => ({age: 'adult', skin: C.skinLight, hair: 'short', hairColor: C.hairBrown, top: '#2F80ED', bottom: '#2B3A8C', beard: C.hairBrown, ...extra});
const nurse = (extra: Partial<P> = {}): P => ({age: 'adult', skin: C.skinTan, hair: 'bun', hairColor: C.hairDark, top: '#38D9A9', bottom: '#20C997', ...extra});
const daughter = (extra: Partial<P> = {}): P => son({top: '#FF8FB8', hat: undefined, ...extra});

const Heart: React.FC<{x: number; y: number; s?: number; color?: string; rot?: number}> = ({x, y, s = 1, color = '#FF4D6D', rot = 0}) => (
  <path d="M 0 30 C -55 -5 -40 -55 0 -28 C 40 -55 55 -5 0 30 Z" fill={color} stroke={OL} strokeWidth={6 / s} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} />
);
const HeartBalloon: React.FC<{x: number; y: number; f: number; s?: number; seed?: number; text?: boolean; color?: string}> = ({x, y, f, s = 1, seed = 0, text = true, color = '#FF4D6D'}) => {
  const bob = Math.sin((f + seed * 13) / 9) * 10, sw = Math.sin((f + seed * 7) / 14) * 4;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${sw}) scale(${s})`}>
      <path d="M 0 40 q 20 120 -10 240" stroke={OL} strokeWidth={4} fill="none" />
      <path d="M 0 40 C -110 -30 -80 -130 0 -75 C 80 -130 110 -30 0 40 Z" fill={color} stroke={OL} strokeWidth={7} />
      <ellipse cx={-38} cy={-70} rx={14} ry={20} fill="#fff" opacity={0.5} transform="rotate(-25 -38 -70)" />
      {text && <T x={0} y={-22} fontSize={30} fill="#fff" stroke={OL} strokeWidth={4} paintOrder="stroke">BE MINE</T>}
    </g>
  );
};
const CandyHeart: React.FC<{x: number; y: number; rot?: number; c?: string; word?: string}> = ({x, y, rot = 0, c = '#FFC9DE', word = 'LOVE'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M 0 26 C -46 -4 -34 -46 0 -22 C 34 -46 46 -4 0 26 Z" fill={c} stroke={OL} strokeWidth={4} />
    <T x={0} y={4} fontSize={14} fill="#E64980">{word}</T>
  </g>
);
const Cupcake: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 0 L -30 -50 L 30 -50 L 40 0 Z" fill="#FFD8A8" stroke={OL} strokeWidth={5} />
    <path d="M -46 -50 q 0 -40 46 -44 q 46 4 46 44 Z" fill="#FF8FB8" stroke={OL} strokeWidth={5} />
    <circle cx={0} cy={-98} r={9} fill="#E2352F" stroke={OL} strokeWidth={3} />
  </g>
);
const BabyBundle: React.FC<{x: number; y: number; s?: number; color?: string; f?: number}> = ({x, y, s = 1, f = 0}) => <Newborn x={x} y={y - 40 * s} s={s * 0.8} f={f} />;
const Bed: React.FC = () => (
  <g>
    <rect x={560} y={1040} width={480} height={190} rx={30} fill="#fff" stroke={OL} strokeWidth={8} />
    <rect x={540} y={980} width={60} height={300} rx={20} fill="#ADB5BD" stroke={OL} strokeWidth={7} />
    <rect x={600} y={1120} width={440} height={140} rx={20} fill="#A5D8FF" stroke={OL} strokeWidth={8} />
  </g>
);


// ------------------------------------------------------------------ 2001 props
const CRT: React.FC<{x: number; y: number; s?: number; f: number; screen?: React.ReactNode}> = ({x, y, s = 1, f, screen}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-140} width={340} height={260} rx={30} fill="#868E96" stroke={OL} strokeWidth={8} />
    <rect x={-140} y={-112} width={250} height={200} rx={24} fill="#1C3D8C" stroke={OL} strokeWidth={6} />
    <rect x={-140} y={-112} width={250} height={200} rx={24} fill="#74C0FC" opacity={0.25 + Math.sin(f / 3) * 0.08} />
    {screen}
    <circle cx={140} cy={-70} r={12} fill="#495057" stroke={OL} strokeWidth={4} /><circle cx={140} cy={-30} r={12} fill="#495057" stroke={OL} strokeWidth={4} />
    <rect x={-100} y={120} width={200} height={40} fill="#495057" stroke={OL} strokeWidth={6} />
  </g>
);
const Crib: React.FC<{x: number; y: number; s?: number; front?: boolean}> = ({x, y, s = 1, front}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {!front && <rect x={-260} y={-260} width={520} height={260} rx={30} fill="#E7F5FF" stroke={OL} strokeWidth={8} />}
    {front && <g>{Array.from({length: 9}).map((_, i) => <rect key={i} x={-250 + i * 60} y={-200} width={20} height={200} rx={8} fill="#fff" stroke={OL} strokeWidth={5} />)}<rect x={-270} y={-220} width={540} height={36} rx={14} fill="#fff" stroke={OL} strokeWidth={7} /><rect x={-270} y={-20} width={540} height={36} rx={14} fill="#fff" stroke={OL} strokeWidth={7} /></g>}
  </g>
);
const DateTag: React.FC<{x: number; y: number; text: string; s?: number}> = ({x, y, text, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-240} y={-55} width={480} height={110} rx={16} fill="#FFF9DB" stroke={OL} strokeWidth={8} />
    <T x={0} y={24} fontSize={72} fill={OL}>{text}</T>
  </g>
);
const PlaneWindow: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={60} y={380} width={960} height={520} rx={20} fill="#8FD3FF" stroke={OL} strokeWidth={10} />
    {[0, 1, 2].map((i) => <line key={i} x1={60 + (i + 1) * 240} y1={380} x2={60 + (i + 1) * 240} y2={900} stroke={OL} strokeWidth={8} />)}
    <rect x={60} y={780} width={960} height={120} fill="#ADB5BD" />
    <g transform={`translate(${300 + Math.sin(f / 30) * 30} 720)`}>
      <ellipse rx={260} ry={46} fill="#fff" stroke={OL} strokeWidth={7} />
      <path d="M -40 0 L -150 -120 L -90 -120 L 60 0 Z" fill="#E9ECEF" stroke={OL} strokeWidth={6} />
      <path d="M 200 -20 L 250 -110 L 280 -110 L 260 -10 Z" fill="#2F80ED" stroke={OL} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-130 + i * 50} cy={-8} r={10} fill="#74C0FC" stroke={OL} strokeWidth={3} />)}
    </g>
    <rect x={380} y={300} width={320} height={80} rx={10} fill="#212529" stroke={OL} strokeWidth={6} />
    <T x={540} y={355} fontSize={44} fill="#FFD43B">GATE B12</T>
  </g>
);
const Tray: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-130} y={-40} width={260} height={60} rx={10} fill="#ADB5BD" stroke={OL} strokeWidth={6} />
    <path d="M -90 -40 q 10 -50 60 -40 l 20 40 Z M 10 -40 q 10 -50 60 -40 l 20 40 Z" fill="#E2352F" stroke={OL} strokeWidth={5} />
  </g>
);
const JuiceBox: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-40} y={-60} width={80} height={120} rx={8} fill="#FFA94D" stroke={OL} strokeWidth={6} />
    <circle cx={0} cy={0} r={22} fill="#E2352F" stroke={OL} strokeWidth={4} />
    <path d="M 20 -60 L 30 -100" stroke="#fff" strokeWidth={10} /><path d="M 20 -60 L 30 -100" stroke={OL} strokeWidth={3} fill="none" />
  </g>
);
const DownChart: React.FC<{x: number; y: number; s?: number; p: number}> = ({x, y, s = 1, p}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-150} width={460} height={300} rx={16} fill="#fff" stroke={OL} strokeWidth={8} />
    <path d={`M -190 -90 L -110 -60 L -40 -100 L 30 ${-40 + 130 * p} L 100 ${-10 + 120 * p} L 180 ${30 + 80 * p}`} stroke="#E2352F" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <T x={0} y={130} fontSize={34} fill="#E2352F">2008</T>
  </g>
);
const Laptop: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-280} y={-330} width={560} height={360} rx={20} fill="#343A40" stroke={OL} strokeWidth={8} />
    <rect x={-255} y={-305} width={510} height={310} fill="#1C2B4A" />
    {Array.from({length: 6}).map((_, i) => {
      const cx = -170 + (i % 3) * 170, cy = -235 + Math.floor(i / 3) * 150;
      const frozen = i === 4;
      return (
        <g key={i}>
          <rect x={cx - 78} y={cy - 65} width={156} height={130} fill={['#4DABF7', '#FF8FB8', '#69DB7C', '#FFD43B', '#B197FC', '#FFA94D'][i]} stroke={OL} strokeWidth={3} />
          <circle cx={cx} cy={cy - 5 + (frozen ? 0 : Math.sin(f / 4 + i) * 4)} r={30} fill={C.skinLight} stroke={OL} strokeWidth={3} />
          {frozen && <g><rect x={cx - 78} y={cy - 65} width={156} height={130} fill="#fff" opacity={0.35} /><circle cx={cx} cy={cy} r={22} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="30 12" transform={`rotate(${f * 12} ${cx} ${cy})`} /></g>}
        </g>
      );
    })}
    <path d="M -330 30 L 330 30 L 300 80 L -300 80 Z" fill="#ADB5BD" stroke={OL} strokeWidth={7} />
  </g>
);

const BabyHook = (f: number, d: number, mode: 'hook' | 'loop') => {
  const years = ['1997', '1998', '1999', '2000', '2001', '2002', '2003', '2004', '2005', '2006', '2007', '2008'];
  return (
    <Scene set="hospital_room" f={f} d={d} hud={mode === 'hook' ? <QuestionBox text={QTEXT} f={f} animate /> : null}
      front={<><Crib x={540} y={1300} s={1.4} front /><Pop f={f} delay={mode === 'hook' ? 4 : 0} cx={540} cy={1620}><DateTag x={540} y={1620} text="SEP 3, 2001" s={1.05} /></Pop><FloorStuff f={f} /></>}>
      <Crib x={540} y={1300} s={1.4} />
      <CRT x={190} y={640} s={0.9} f={f} />
      <Character {...you(1, {expr: mode === 'loop' ? 'curious' : 'excited', arms: 'raiseR'})} x={540} y={1210} s={2.6} frame={f} />
      <Sparkles x={540} y={720} frame={f} spread={280} n={6} />
      {mode === 'loop' && <Pop f={f} delay={2} cx={540} cy={320}><T x={540} y={400} fontSize={170} fill="#FFD43B" stroke={OL} strokeWidth={9} paintOrder="stroke">?</T></Pop>}
      {mode === 'loop' && years.map((m, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const x = 540 + Math.cos(a) * 430, y = 780 + Math.sin(a) * 330;
        return <Pop key={m} f={f} delay={6 + i * 2} cx={x} cy={y}><Badge x={x} y={y} text={m} s={0.72} color={m === '2001' ? '#4DABF7' : '#fff'} /></Pop>;
      })}
    </Scene>
  );
};

// ---- reference-style props for 2001
const Card: React.FC<{f: number; children: React.ReactNode}> = ({f, children}) => (
  <g transform={`translate(540 860) rotate(${-3 + Math.sin(f / 20)}) scale(${popScale(f, 0, 7) || 1})`}>
    <rect x={-420} y={-430} width={840} height={860} rx={36} fill="#FFFBF5" stroke={OL} strokeWidth={8} />
    <g transform="translate(-540 -860)">{children}</g>
  </g>
);
const Thought: React.FC<{x: number; y: number; f: number; s?: number; children: React.ReactNode}> = ({x, y, f, s = 1, children}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 10) * 6}) scale(${s})`}>
    <circle cx={-60} cy={150} r={14} fill="#fff" stroke={OL} strokeWidth={4} /><circle cx={-30} cy={115} r={22} fill="#fff" stroke={OL} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={170} ry={110} fill="#fff" stroke={OL} strokeWidth={6} />
    {children}
  </g>
);
const FlagTV: React.FC<{f: number}> = ({f}) => (
  <g transform="translate(540 700) scale(0.85)">
    <rect x={-360} y={-300} width={720} height={520} rx={30} fill="#212529" stroke={OL} strokeWidth={10} />
    <rect x={-325} y={-265} width={650} height={400} rx={14} fill="#1C2B4A" />
    <g transform={`translate(-150 -200) skewY(${Math.sin(f / 6) * 3})`}>
      {Array.from({length: 7}).map((_, i) => <rect key={i} x={0} y={i * 30} width={330} height={15} fill="#E2352F" />)}
      <rect x={0} y={0} width={330} height={210} fill="none" stroke={OL} strokeWidth={4} />
      <rect x={0} y={0} width={140} height={105} fill="#1C3D8C" />
      {Array.from({length: 12}).map((_, i) => <circle key={i} cx={18 + (i % 4) * 34} cy={18 + Math.floor(i / 4) * 34} r={6} fill="#fff" />)}
    </g>
    <line x1={-160} y1={-210} x2={-160} y2={110} stroke="#ADB5BD" strokeWidth={8} />
    <rect x={-325} y={80} width={650} height={60} fill="#E2352F" />
    <T x={0} y={124} fontSize={38} fill="#fff">BREAKING NEWS · SEPT 11</T>
    <rect x={-120} y={220} width={240} height={60} fill="#8A4B22" stroke={OL} strokeWidth={6} />
  </g>
);
const Controller: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 -40 Q -60 -70 0 -60 Q 60 -70 110 -40 Q 150 40 110 60 Q 80 70 50 30 L -50 30 Q -80 70 -110 60 Q -150 40 -110 -40 Z" fill="#343A40" stroke={OL} strokeWidth={7} />
    <circle cx={60} cy={-20} r={12} fill="#E2352F" /><circle cx={85} cy={0} r={12} fill="#2F9E44" /><rect x={-90} y={-25} width={50} height={14} rx={4} fill="#ADB5BD" /><rect x={-72} y={-43} width={14} height={50} rx={4} fill="#ADB5BD" />
  </g>
);



/** Newborn like the reference: upright bean-shaped yellow swaddle, small face near the top, knit beanie with a red bow,
 *  little hands peeking out at the sides (raised when crying). */
const Newborn: React.FC<{x: number; y: number; s?: number; f?: number; cry?: boolean; color?: string}> = ({x, y, s = 1, f = 0, cry, color = '#FBEBA4'}) => {
  // Same build as the reference baby: big round head on top, ears, knit beanie dome with a ribbed brim and a red bow,
  // simple yellow swaddle body BELOW the head, little round hands.
  const wail = Math.abs(Math.sin(f / 3));
  const brim = '#EFE29A';
  const hand = cry ? Math.sin(f / 2.5) * 6 : 0;
  return (
    <g transform={`translate(${x} ${y + (cry ? Math.sin(f / 2.2) * 3 : 0)}) scale(${s})`}>
      {/* body (swaddle) below the head */}
      <path d="M -70 40 L -74 150 Q -74 176 -48 176 L 48 176 Q 74 176 74 150 L 70 40 Z" fill={color} stroke={OL} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -70 110 Q 0 132 70 100" stroke={brim} strokeWidth={5} fill="none" />
      {/* arms */}
      {cry
        ? [-1, 1].map((k) => <g key={k} transform={`rotate(${k * hand} ${k * 66} 70)`}><path d={`M ${k * 64} 80 L ${k * 92} -20`} stroke={OL} strokeWidth={30} strokeLinecap="round" /><path d={`M ${k * 64} 80 L ${k * 92} -20`} stroke={color} strokeWidth={20} strokeLinecap="round" /><circle cx={k * 94} cy={-34} r={17} fill={C.skinLight} stroke={OL} strokeWidth={4} /></g>)
        : [-1, 1].map((k) => <circle key={k} cx={k * 66} cy={74} r={17} fill={C.skinLight} stroke={OL} strokeWidth={4} />)}
      {/* ears + head */}
      <circle cx={-80} cy={0} r={16} fill={C.skinLight} stroke={OL} strokeWidth={4} />
      <circle cx={80} cy={0} r={16} fill={C.skinLight} stroke={OL} strokeWidth={4} />
      <circle cx={0} cy={-6} r={80} fill={C.skinLight} stroke={OL} strokeWidth={5} />
      {/* face */}
      <ellipse cx={-42} cy={22} rx={14} ry={9} fill={C.blush} opacity={0.8} /><ellipse cx={42} cy={22} rx={14} ry={9} fill={C.blush} opacity={0.8} />
      {cry ? (
        <g>
          <path d="M -40 -4 q 10 -11 20 0 M 20 -4 q 10 -11 20 0" stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />
          <rect x={-36} y={0} width={9} height={30 + (f % 8) * 2} rx={4.5} fill="#74C0FC" stroke="#3B8BD4" strokeWidth={1.5} />
          <rect x={27} y={0} width={9} height={30 + ((f + 4) % 8) * 2} rx={4.5} fill="#74C0FC" stroke="#3B8BD4" strokeWidth={1.5} />
          <ellipse cx={0} cy={30} rx={10} ry={5 + wail * 6} fill="#9B2C2C" stroke={OL} strokeWidth={3} />
        </g>
      ) : (
        <g>
          <circle cx={-26} cy={4} r={9} fill="#1A1210" /><circle cx={26} cy={4} r={9} fill="#1A1210" />
          <circle cx={-23} cy={0} r={3} fill="#fff" /><circle cx={29} cy={0} r={3} fill="#fff" />
          <path d="M -10 28 q 10 7 20 0" stroke={OL} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </g>
      )}
      {/* beanie */}
      <path d="M -84 -34 Q -84 -112 0 -114 Q 84 -112 84 -34 Z" fill={color} stroke={OL} strokeWidth={5} />
      <rect x={-90} y={-46} width={180} height={30} rx={15} fill={brim} stroke={OL} strokeWidth={5} />
      {Array.from({length: 10}).map((_, i) => <line key={i} x1={-72 + i * 16} y1={-42} x2={-72 + i * 16} y2={-20} stroke={OL} strokeWidth={2} opacity={0.45} />)}
      <g transform="translate(-34 -98)">
        <path d="M 0 0 L -24 -13 L -24 13 Z M 0 0 L 24 -13 L 24 13 Z" fill="#E8574D" stroke={OL} strokeWidth={3.5} strokeLinejoin="round" />
        <circle r={7} fill="#C0392B" stroke={OL} strokeWidth={3} />
      </g>
    </g>
  );
};

/** Hook like the reference: mom sitting up in the hospital bed, crying newborn in her arms, "2001" tag on the bed. */
const CryHook = (f: number, d: number, mode: 'hook' | 'loop') => {
  const years = ['1997', '1998', '1999', '2000', '2001', '2002', '2003', '2004', '2005', '2006', '2007', '2008'];
  return (
    <Scene set="hospital_room" f={f} d={d} noFloor stage={false} camera="push" hud={mode === 'hook' ? <QuestionBox text={QTEXT} f={f} animate /> : null}>
      <rect x={0} y={1180} width={1080} height={740} fill="#D8DEE6" />
      <rect x={140} y={560} width={800} height={1000} rx={70} fill="#BFD7EA" stroke={OL} strokeWidth={9} />
      <rect x={210} y={660} width={660} height={300} rx={50} fill="#fff" stroke={OL} strokeWidth={8} />
      <Character {...mom({expr: mode === 'loop' ? 'warm' : 'worried', arms: 'hug'})} x={540} y={feet('adult', 2.5, 700)} s={2.5} frame={f} seed={4} />
      <Newborn x={540} y={1040} s={2.0} f={f} cry={mode === 'hook'} />
      <path d="M 60 1360 Q 540 1290 1020 1360 L 1060 1940 L 20 1940 Z" fill="#A5D8FF" stroke={OL} strokeWidth={9} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={90 + i * 4} y1={1440 + i * 95} x2={990 - i * 4} y2={1440 + i * 95} stroke="#74C0FC" strokeWidth={10} />)}
      <g transform={`translate(850 980) rotate(${6 + Math.sin(f / 6) * 3})`}><rect x={-125} y={-55} width={250} height={110} rx={16} fill="#fff" stroke={OL} strokeWidth={8} /><T x={0} y={32} fontSize={84} fill={OL}>2001</T></g>
      {mode === 'loop' && years.map((m, k) => {
        const ang = (k / 12) * Math.PI * 2 - Math.PI / 2;
        const x = 540 + Math.cos(ang) * 420, y = 700 + Math.sin(ang) * 300;
        return <Pop key={m} f={f} delay={4 + k * 2} cx={x} cy={y}><Badge x={x} y={y} text={m} s={0.62} color={m === '2001' ? '#4DABF7' : '#fff'} /></Pop>;
      })}
    </Scene>
  );
};

export const SHOTS: Record<number, R> = {
  1: (f, d) => CryHook(f, d, 'hook'),
  2: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      <Drop f={f} from={-900}>
        <g transform="translate(540 500)">
          <rect x={-300} y={0} width={600} height={640} rx={30} fill="#fff" stroke={OL} strokeWidth={9} />
          <path d="M -300 30 Q -300 0 -270 0 L 270 0 Q 300 0 300 30 L 300 150 L -300 150 Z" fill="#1C7ED6" stroke={OL} strokeWidth={9} />
          <T x={0} y={105} fontSize={76} fill="#fff">SEPTEMBER</T>
          <T x={0} y={460} fontSize={280} fill="#212529">3</T>
          <T x={0} y={590} fontSize={70} fill="#868E96">2001</T>
          {[-200, 200].map((x) => <circle key={x} cx={x} cy={0} r={22} fill="#ADB5BD" stroke={OL} strokeWidth={6} />)}
        </g>
      </Drop>
    </Scene>
  ),
  3: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} front={<FloorStuff f={f} />}>
      <Bed />
      <Character {...mom({expr: 'warm', arms: 'hug'})} x={720} y={feet('adult', 1.6, 900)} s={1.6} frame={f} seed={4} />
      <Newborn x={720} y={1040} s={0.95} f={f} />
      {[1, 2, 3, 4, 5].map((n, i) => <Pop key={n} f={f} delay={6 + i * 5} cx={330 + i * 90} cy={600}><T x={330 + i * 90} y={620} fontSize={80} fill="#FFD43B" stroke={OL} strokeWidth={7} paintOrder="stroke">{n}</T></Pop>)}
    </Scene>
  ),
  4: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} camera="push" hud={<SpeechBubble text="YOU PICKED A GOOD YEAR, KID." x={560} y={330} tailX={520} tailY={560} w={520} delay={Math.round(d * 0.3)} f={f} />} front={<><FloorStuff f={f} /><Newborn x={540} y={1110} s={1.3} f={f} /></>}>
      <Character {...dad({expr: 'smile', arms: 'hold', talk: f > d * 0.3 && f < d * 0.8})} x={540} y={feet('adult', 2.4, 860)} s={2.4} frame={f} seed={31} />
    </Scene>
  ),
  5: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      <FlagTV f={f} />
    </Scene>
  ),
  6: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} front={<FloorStuff f={f} />}>
      <CRT x={540} y={560} s={1.1} f={f} />
      <Character {...mom({expr: 'worried', arms: 'hug'})} x={360} y={feet('adult', 1.45, 900)} s={1.45} frame={f} seed={4} />
      <Character {...dad({expr: 'worried'})} x={740} y={feet('adult', 1.45, 900)} s={1.45} frame={f} seed={31} />
      <Newborn x={360} y={1030} s={0.82} f={f} />
    </Scene>
  ),
  7: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} front={<FloorStuff f={f} />}>
      <Character {...mom({expr: 'sad', arms: 'hug'})} x={360} y={feet('adult', 1.5, 940)} s={1.5} frame={f} seed={4} />
      <Character {...dad({expr: 'sad'})} x={740} y={feet('adult', 1.5, 940)} s={1.5} frame={f} seed={31} />
      <Newborn x={360} y={1030} s={0.82} f={f} />
      <Pop f={f} delay={4} cx={540} cy={500}><Thought x={540} y={480} f={f} s={1.2}>
        <rect x={-140} y={-80} width={280} height={150} rx={20} fill="#8FD3FF" /><circle cx={100} cy={-50} r={22} fill="#FFD43B" />
        <path d="M -140 40 Q -60 -10 20 40 Q 90 0 140 40 L 140 70 L -140 70 Z" fill="#69DB7C" />
        {[-70, 0, 70].map((x) => <g key={x}><circle cx={x - 14} cy={30} r={12} fill="none" stroke={OL} strokeWidth={4} /><circle cx={x + 14} cy={30} r={12} fill="none" stroke={OL} strokeWidth={4} /><circle cx={x} cy={4} r={8} fill={C.skinLight} stroke={OL} strokeWidth={3} /></g>)}
      </Thought></Pop>
    </Scene>
  ),
  8: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} noFloor stage front={<><FloorStuff f={f} /></>}>
      <rect x={-200} y={-200} width={1480} height={1390} fill="#E9F5FF" /><rect x={-200} y={1180} width={1480} height={800} fill="#2B4C8C" /><ellipse cx={540} cy={1560} rx={520} ry={130} fill="#3A63B0" opacity={0.8} />
      <PlaneWindow f={f} />
      <Character {...you(5, {expr: 'excited', arms: 'raiseR'})} x={540} y={feet('kid', 1.9, 900)} s={1.9} frame={f} />
      <g transform="translate(820 1260)"><rect x={-90} y={-180} width={180} height={180} rx={20} fill="#E2352F" stroke={OL} strokeWidth={7} /><rect x={-40} y={-220} width={80} height={44} rx={10} fill="none" stroke={OL} strokeWidth={8} /></g>
    </Scene>
  ),
  9: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} noFloor stage front={<><FloorStuff f={f} /></>}>
      <rect x={-200} y={-200} width={1480} height={1390} fill="#E9F5FF" /><rect x={-200} y={1180} width={1480} height={800} fill="#2B4C8C" /><ellipse cx={540} cy={1560} rx={520} ry={130} fill="#3A63B0" opacity={0.8} />
      <PlaneWindow f={f} />
      <Character {...kidC('teen', {expr: 'grin', arms: 'wave', top: '#2F80ED'})} x={340} y={feet('teen', 1.7, 900)} s={1.7} frame={f} seed={44} />
      <Character {...you(5, {expr: 'surprised'})} x={790} y={feet('kid', 1.7, 940)} s={1.7} frame={f} />
    </Scene>
  ),
  10: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} noFloor stage front={<><Tray x={540} y={1560} /><FloorStuff f={f} /></>}>
      <rect x={-200} y={-200} width={1480} height={1390} fill="#E9F5FF" /><rect x={-200} y={1180} width={1480} height={800} fill="#2B4C8C" /><ellipse cx={540} cy={1560} rx={520} ry={130} fill="#3A63B0" opacity={0.8} />
      <rect x={0} y={330} width={1080} height={110} fill="#1C3D8C" stroke={OL} strokeWidth={8} />
      <T x={540} y={410} fontSize={64} fill="#fff">SECURITY</T>
      {[0, 1, 2, 3].map((i) => <Character key={i} {...friend(i % 3, 'adult', {expr: 'bored'})} x={140 + i * 150} y={feet('adult', 0.95, 860 + i * 10)} s={0.95} frame={f} seed={60 + i} />)}
      <Character {...you(5, {expr: 'sad'})} x={830} y={feet('kid', 1.7, 940)} s={1.7} frame={f} />
      <Pop f={f} delay={6} cx={830} cy={560}><Badge x={830} y={560} text="2 HOURS" color="#FFD43B" s={0.85} /></Pop>
    </Scene>
  ),
  11: (f, d) => {
    const fall = interpolate(f, [8, 20], [0, 1], clamp);
    return (
      <Scene set="school_hallway" f={f} d={d} noFloor stage front={<><g transform="translate(760 1560)"><rect x={-110} y={-160} width={220} height={240} rx={20} fill="#868E96" stroke={OL} strokeWidth={8} /><rect x={-130} y={-180} width={260} height={40} rx={10} fill="#495057" stroke={OL} strokeWidth={7} /></g><FloorStuff f={f} /></>}>
        <rect x={-200} y={-200} width={1480} height={1390} fill="#E9F5FF" /><rect x={-200} y={1180} width={1480} height={800} fill="#2B4C8C" /><ellipse cx={540} cy={1560} rx={520} ry={130} fill="#3A63B0" opacity={0.8} />
        <Character {...friend(2, 'adult', {expr: 'deadpan', top: '#1C3D8C', arms: 'offerR'})} x={460} y={feet('adult', 1.85, 860)} s={1.85} frame={f} seed={70} />
        <JuiceBox x={680 + fall * 80} y={940 + fall * 520} rot={fall * 140} s={1.2} />
        <Character {...you(5, {expr: f > 16 ? 'sad' : 'surprised'})} x={190} y={feet('kid', 1.4, 1020)} s={1.4} frame={f} />
      </Scene>
    );
  },
  12: (f, d) => (
    <Scene set="infographic" f={f} d={d} front={<FloorStuff f={f} />}>
      <Card f={f}>
        <g transform="translate(540 560) rotate(-4)"><rect x={-170} y={-55} width={340} height={110} rx={10} fill="#FFF9DB" stroke={OL} strokeWidth={6} /><T x={0} y={26} fontSize={74} fill={OL}>2008</T></g>
        <path d={`M 200 820 L 330 760 L 450 840 L 560 ${780 + 60 * lerp(f, 6, d * 0.7, 0, 1)} L 700 ${900 + 120 * lerp(f, 6, d * 0.7, 0, 1)} L 860 ${960 + 160 * lerp(f, 6, d * 0.7, 0, 1)}`} stroke="#E2352F" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(540 1160)"><rect x={-180} y={-60} width={360} height={110} rx={14} fill="#1F5F46" stroke={OL} strokeWidth={6} /><T x={0} y={18} fontSize={60} fill="#fff">7 × 8 = 5</T></g>
      </Card>
    </Scene>
  ),
  13: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      <CRT x={540} y={560} s={1.25} f={f} screen={<g transform="scale(0.5) translate(-30 -20)"><DownChart x={0} y={0} p={lerp(f, 0, d, 0.3, 1)} /></g>} />
      <Character {...dad({expr: 'deadpan'})} x={540} y={feet('adult', 1.7, 940)} s={1.7} frame={f} seed={31} still />
    </Scene>
  ),
  14: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} front={<FloorStuff f={f} />}>
      <Character {...dad({expr: 'sad', arms: 'raiseR'})} x={300} y={feet('adult', 1.6, 900)} s={1.6} frame={f} seed={31} />
      <Character {...you(7, {expr: f > d * 0.5 ? 'sad' : 'hopeful', arms: 'hold', holdItem: <g><rect x={-80} y={-90} width={160} height={180} rx={8} fill="#fff" stroke={OL} strokeWidth={6} /><T x={0} y={-45} fontSize={30} fill="#E2352F">TOYS</T></g>})} x={790} y={feet('kid', 1.8, 920)} s={1.8} frame={f} />
      <g opacity={lerp(f, d * 0.4, d * 0.9, 1, 0.15)}><Thought x={800} y={470} f={f} s={0.85}><Controller x={0} y={0} s={1.1} /></Thought></g>
    </Scene>
  ),
  15: (f, d) => (
    <Scene set="school_hallway" f={f} d={d}>
      <Pop f={f} delay={2} cx={230} cy={600}><g transform="translate(230 600) rotate(-4)"><rect x={-170} y={-170} width={340} height={300} rx={20} fill="#FF922B" stroke={OL} strokeWidth={8} /><T x={0} y={-110} fontSize={36} fill="#fff">MILLENNIALS</T><rect x={-110} y={-70} width={220} height={140} rx={14} fill="#343A40" stroke={OL} strokeWidth={5} /><circle cx={-50} cy={0} r={30} fill="#fff" /><circle cx={50} cy={0} r={30} fill="#fff" /></g></Pop>
      <Pop f={f} delay={6} cx={850} cy={600}><g transform="translate(850 600) rotate(4)"><rect x={-170} y={-170} width={340} height={300} rx={20} fill="#2F80ED" stroke={OL} strokeWidth={8} /><T x={0} y={-110} fontSize={40} fill="#fff">GEN Z</T><rect x={-50} y={-80} width={100} height={180} rx={16} fill="#212529" stroke={OL} strokeWidth={5} /><rect x={-38} y={-66} width={76} height={150} rx={8} fill="#8FD3FF" /></g></Pop>
      <Character {...you(13, {expr: 'awkward', arms: 'raiseL'})} x={540} y={feet('teen', 2.0, 900)} s={2.0} frame={f} />
    </Scene>
  ),
  16: (f, d) => (
    <Scene set="school_hallway" f={f} d={d}>
      <g transform="translate(290 760)"><rect x={-200} y={-150} width={400} height={300} rx={20} fill="#1C3D8C" stroke={OL} strokeWidth={8} /><T x={0} y={20} fontSize={64} fill="#fff">MySpace</T><Stamp x={0} y={0} f={f} delay={4} s={0.6} /></g>
      <g transform="translate(790 760)"><rect x={-150} y={-200} width={300} height={400} rx={30} fill="#343A40" stroke={OL} strokeWidth={8} /><rect x={-125} y={-170} width={250} height={340} rx={12} fill="#74C0FC" /><T x={0} y={20} fontSize={50} fill={OL}>iPad kid</T><Stamp x={0} y={0} f={f} delay={Math.round(d * 0.5)} s={0.6} /></g>
      <Character {...you(13, {expr: 'deadpan'})} x={540} y={feet('teen', 1.3, 1100)} s={1.3} frame={f} />
    </Scene>
  ),
  17: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} hud={<SpeechBubble text="YOU MISSED THE REAL 2000s." x={720} y={330} tailX={760} tailY={560} w={480} delay={Math.round(d * 0.4)} f={f} />} front={<FloorStuff f={f} />}>
      <Character {...you(13, {expr: 'deadpan', arms: 'hold', holdItem: <g><rect x={-28} y={-60} width={56} height={110} rx={10} fill="#ADB5BD" stroke={OL} strokeWidth={5} /><rect x={-20} y={-50} width={40} height={40} fill="#8FD3FF" /></g>})} x={300} y={feet('teen', 1.8, 900)} s={1.8} frame={f} />
      <g transform={`rotate(${f % 30 < 15 ? -6 : 0} 780 1200)`}>
        <Character {...kidC('teen', {expr: 'grin', arms: f % 30 < 15 ? 'raiseL' : 'raiseR', hat: 'beanie', talk: f > d * 0.4})} x={780} y={feet('teen', 1.8, 900)} s={1.8} frame={f} seed={45} />
      </g>
      <Pop f={f} delay={2} cx={780} cy={1210}><Badge x={780} y={1210} text="'90s KID" color="#FFD43B" s={0.7} /></Pop>
    </Scene>
  ),
  18: (f, d) => (
    <Scene set="dorm" f={f} d={d} front={<><g transform="translate(250 1650)"><rect x={-120} y={-100} width={240} height={180} fill="#D9A066" stroke={OL} strokeWidth={7} /><path d="M -120 -40 L 120 -40" stroke={OL} strokeWidth={5} /></g><g transform="translate(860 1700)"><rect x={-100} y={-80} width={200} height={150} fill="#D9A066" stroke={OL} strokeWidth={7} /></g></>}>
      <Character {...you(18, {expr: 'excited', arms: 'raiseR'})} x={540} y={feet('teen', 2.0, 860)} s={2.0} frame={f} />
      <Pop f={f} delay={4} cx={540} cy={620}><Badge x={540} y={620} text="FRESHMAN 2019" color="#FFD43B" s={0.85} /></Pop>
    </Scene>
  ),
  19: (f, d) => (
    <Scene set="infographic" f={f} d={d} front={<FloorStuff f={f} />}>
      <Card f={f}>
        <circle cx={540} cy={830} r={230} fill="#4DABF7" stroke={OL} strokeWidth={9} />
        <path d="M 420 760 q 60 -80 140 -20 q 40 60 -20 90 q -80 20 -120 -70 Z M 600 900 q 60 -20 90 30 q -40 60 -90 -30 Z" fill="#40C057" />
        <T x={540} y={1000} fontSize={60} fill="#E2352F">2020</T>
        <Drop f={f} delay={Math.round(d * 0.3)}><g transform="translate(540 600)"><path d="M -60 0 L -60 -60 Q -60 -120 0 -120 Q 60 -120 60 -60 L 60 0" stroke="#868E96" strokeWidth={22} fill="none" /><rect x={-95} y={-10} width={190} height={150} rx={18} fill="#FFC21A" stroke={OL} strokeWidth={8} /><circle cx={0} cy={55} r={18} fill={OL} /></g></Drop>
        {[0, 1, 2, 3].map((i) => <Pop key={i} f={f} delay={Math.round(d * 0.45) + i * 3} cx={260 + i * 187} cy={1180}><g transform={`translate(${260 + i * 187} 1180)`}><path d="M -50 0 L 0 -45 L 50 0 Z" fill="#E2352F" stroke={OL} strokeWidth={5} /><rect x={-40} y={0} width={80} height={60} fill="#FFF9DB" stroke={OL} strokeWidth={5} /></g></Pop>)}
      </Card>
    </Scene>
  ),
  20: (f, d) => (
    <Scene set="apartment" f={f} d={d} front={<FloorStuff f={f} />}>
      <Character {...you(18, {expr: 'bored'})} x={540} y={feet('teen', 1.5, 980)} s={1.5} frame={f} />
      <rect x={130} y={1150} width={820} height={40} rx={10} fill="#B5743A" stroke={OL} strokeWidth={7} />
      <Laptop x={540} y={1150} s={1.15} f={f} />
    </Scene>
  ),
  21: (f, d) => {
    const toss = lerp(f, 4, d * 0.4, 0, 1);
    return (
      <Scene set="dorm" f={f} d={d} front={<FloorStuff f={f} />}>
        <rect x={0} y={480} width={1080} height={110} fill="#1C3D8C" stroke={OL} strokeWidth={8} />
        <T x={540} y={560} fontSize={70} fill="#fff">CLASS OF 2023</T>
        <Character {...you(22, {expr: toss < 1 ? 'excited' : 'worried', arms: toss < 1 ? 'raiseR' : 'down'})} x={540} y={feet('adult', 1.75, 880)} s={1.75} frame={f} />
        <g transform={`translate(${540 + toss * 120} ${640 - Math.sin(toss * Math.PI) * 330}) rotate(${toss * 540})`}><path d="M -110 0 L 0 -45 L 110 0 L 0 45 Z" fill="#212529" stroke={OL} strokeWidth={6} /></g>
        <Pop f={f} delay={Math.round(d * 0.45)} cx={200} cy={760}><g transform="translate(200 760) rotate(-6)"><rect x={-150} y={-80} width={300} height={160} rx={14} fill="#fff" stroke={OL} strokeWidth={7} /><T x={0} y={-15} fontSize={36} fill={OL}>RENT</T><T x={0} y={45} fontSize={52} fill="#E2352F">$$$$</T></g></Pop>
        <Pop f={f} delay={Math.round(d * 0.7)} cx={870} cy={760}><g transform="translate(870 760) rotate(5)"><rect x={-180} y={-90} width={360} height={180} rx={14} fill="#FFF9DB" stroke={OL} strokeWidth={7} /><T x={0} y={-25} fontSize={34} fill={OL}>ENTRY LEVEL</T><T x={0} y={35} fontSize={36} fill="#E2352F">3 YRS EXPERIENCE</T></g></Pop>
      </Scene>
    );
  },
  22: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} hud={<SpeechBubble text="YOU PICKED A GOOD YEAR, KID." x={360} y={330} tailX={320} tailY={560} w={500} delay={1} f={f} />} front={<FloorStuff f={f} />}>
      <Character {...dad({expr: 'grin', arms: 'thumbs', talk: f < 30, hair: 'short', hairColor: C.hairGray, beard: C.hairGray})} x={300} y={feet('adult', 1.7, 880)} s={1.7} frame={f} seed={31} />
      <Character {...you(22, {expr: 'deadpan'})} x={790} y={feet('adult', 1.7, 880)} s={1.7} frame={f} />
    </Scene>
  ),
  23: (f, d) => {
    const hit = (f % 18) < 4;
    return (
      <Scene set="infographic" f={f} d={d} hud={<FindingBox finding="SOME EARLY HARDSHIP = BETTER STRESS COPING LATER" citation="Seery et al., Journal of Personality and Social Psychology (2010)" f={f} />} front={<FloorStuff f={f} />}>
        <g transform="translate(540 1080)">
          <path d="M -240 0 L 240 0 L 170 70 L 120 70 L 160 170 L -160 170 L -120 70 L -170 70 Z M -240 0 Q -300 -10 -320 -60 L 240 -60 L 240 0 Z" fill="#495057" stroke={OL} strokeWidth={8} />
          <g transform={`translate(160 -140) rotate(${hit ? 10 : -35} 60 40)`}><rect x={-20} y={-30} width={140} height={70} rx={10} fill="#868E96" stroke={OL} strokeWidth={7} /><rect x={40} y={40} width={26} height={200} rx={8} fill="#8A4B22" stroke={OL} strokeWidth={6} /></g>
          <Pop f={f} delay={Math.round(d * 0.5)} cx={-40} cy={-150}><g transform="translate(-40 -150)"><path d="M 0 -80 L 70 -55 L 62 30 Q 0 85 0 85 Q 0 85 -62 30 L -70 -55 Z" fill="#FFC21A" stroke={OL} strokeWidth={7} /><T x={0} y={18} fontSize={44} fill={OL}>2001</T></g></Pop>
          {hit && [0, 1, 2, 3, 4].map((i) => <line key={i} x1={40} y1={-70} x2={40 + Math.cos(i * 0.8 - 2.2) * 90} y2={-70 + Math.sin(i * 0.8 - 2.2) * 90} stroke="#FFD43B" strokeWidth={8} strokeLinecap="round" />)}
        </g>
      </Scene>
    );
  },
  24: (f, d) => (
    <Scene set="office_gray" f={f} d={d} front={<FloorStuff f={f} />}>
      <Character {...friend(0, 'adult', {expr: 'surprised', arms: 'raiseR', top: '#E2352F'})} x={780} y={feet('adult', 1.6, 900)} s={1.6} frame={f} seed={90} />
      <Character {...you(25, {expr: 'smile', arms: 'hold', holdItem: <g><rect x={-40} y={-50} width={80} height={90} rx={12} fill="#fff" stroke={OL} strokeWidth={6} /><path d="M 40 -30 q 30 0 30 25 q 0 25 -30 25" stroke={OL} strokeWidth={6} fill="none" /></g>})} x={320} y={feet('adult', 1.6, 900)} s={1.6} frame={f} still />
      {Array.from({length: 12}).map((_, i) => <rect key={i} x={-30} y={-38} width={60} height={76} fill="#fff" stroke={OL} strokeWidth={4} transform={`translate(${(i * 97 + f * (4 + i % 3)) % 1080} ${380 + ((i * 131 + f * 3) % 600)}) rotate(${f * 6 + i * 40})`} />)}
    </Scene>
  ),
  25: (f, d) => {
    const n = Math.round(interpolate(f, [0, Math.min(d * 0.45, 40)], [0, 4000000], {...clamp, easing: Easing.out(Easing.cubic)}));
    const cleared = f > d * 0.55;
    return (
      <Scene set="living_room_couch" f={f} d={d} front={<>{cleared && <Confetti x={540} y={700} frame={f - Math.round(d * 0.55)} n={34} />}<FloorStuff f={f} /></>}>
        <rect x={190} y={330} width={700} height={130} rx={24} fill="#FFD43B" stroke={OL} strokeWidth={8} />
        <T x={540} y={428} fontSize={86} fill={OL}>{n.toLocaleString('en-US')}</T>
        <g transform="translate(300 900)"><rect x={-230} y={-170} width={460} height={300} rx={20} fill="#212529" stroke={OL} strokeWidth={9} /><rect x={-205} y={-145} width={410} height={250} rx={10} fill="#1C2B5A" />
          <T x={0} y={-60} fontSize={54} fill="#FF6BD6">HARD MODE</T>{cleared && <T x={0} y={20} fontSize={54} fill="#FFD43B">CLEARED ★</T>}</g>
        <Character {...you(25, {expr: cleared ? 'grin' : 'focused', arms: 'hold', holdItem: <Controller x={0} y={20} s={0.7} />})} x={790} y={feet('adult', 1.7, 900)} s={1.7} frame={f} />
      </Scene>
    );
  },
  26: (f, d) => CryHook(f, d, 'loop'),
};

export const MERGES: Record<number, number> = {};
type M = (f: number, d: number, split: number) => React.ReactNode;
export const MERGED: Record<number, M> = {};
export const FADE_INTO = new Set([5, 8, 12, 15, 18, 21, 23, 24]);
export {Card, Thought, FlagTV, Controller, popScale, Balloons, StarBadge, Confetti, HighChair, Gift, Sparkles, daughter, Heart, HeartBalloon, CandyHeart, Cupcake, nurse};

