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
const FloorStuff: React.FC<{f: number}> = ({f}) => (
  <g>
    <Float f={f} cx={170} cy={1640}><Gift x={170} y={1700} w={150} h={120} paper="party" rot={-6} /></Float>
    <g transform="translate(900 1720) rotate(8)"><rect x={-90} y={-30} width={180} height={60} rx={30} fill="#4DABF7" stroke={OL} strokeWidth={6} /><circle cx={-50} cy={-40} r={26} fill="#fff" stroke={OL} strokeWidth={5} /></g>
  </g>
);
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
const BabyBundle: React.FC<{x: number; y: number; s?: number; color?: string; f?: number}> = ({x, y, s = 1, color = '#FF8FB8', f = 0}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 6) * 3}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={120} ry={75} fill={color} stroke={OL} strokeWidth={7} />
    <path d="M -100 10 Q 0 80 100 10" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} />
    <circle cx={0} cy={-40} r={58} fill={C.skinLight} stroke={OL} strokeWidth={6} />
    <path d="M -26 -44 q 9 -9 18 0 M 8 -44 q 9 -9 18 0" stroke={OL} strokeWidth={5} fill="none" strokeLinecap="round" />
    <ellipse cx={-32} cy={-24} rx={11} ry={7} fill={C.blush} /><ellipse cx={32} cy={-24} rx={11} ry={7} fill={C.blush} />
    <path d="M -10 -14 q 10 8 20 0" stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);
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

export const SHOTS: Record<number, R> = {
  1: (f, d) => BabyHook(f, d, 'hook'),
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
      <BabyBundle x={720} y={1150} s={0.95} f={f} color="#74C0FC" />
      {[1, 2, 3, 4, 5].map((n, i) => <Pop key={n} f={f} delay={6 + i * 5} cx={330 + i * 90} cy={600}><T x={330 + i * 90} y={620} fontSize={80} fill="#FFD43B" stroke={OL} strokeWidth={7} paintOrder="stroke">{n}</T></Pop>)}
    </Scene>
  ),
  4: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} camera="push" hud={<SpeechBubble text="YOU PICKED A GOOD YEAR, KID." x={560} y={330} tailX={520} tailY={560} w={520} delay={Math.round(d * 0.3)} f={f} />} front={<><FloorStuff f={f} /><BabyBundle x={540} y={1250} s={1.4} f={f} color="#74C0FC" /></>}>
      <Character {...dad({expr: 'smile', arms: 'hold', talk: f > d * 0.3 && f < d * 0.8})} x={540} y={feet('adult', 2.4, 860)} s={2.4} frame={f} seed={31} />
    </Scene>
  ),
  5: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} camera="push" noFloor>
      <rect x={0} y={0} width={1080} height={1920} fill="#2B3A55" />
      <g transform="translate(540 760)">
        <rect x={-260} y={-260} width={520} height={560} rx={24} fill="#fff" stroke={OL} strokeWidth={9} />
        <path d="M -260 -230 Q -260 -260 -230 -260 L 230 -260 Q 260 -260 260 -230 L 260 -130 L -260 -130 Z" fill="#495057" stroke={OL} strokeWidth={9} />
        <T x={0} y={-170} fontSize={56} fill="#fff">SEPTEMBER</T>
        <T x={0} y={120} fontSize={240} fill="#212529">11</T>
        <T x={0} y={250} fontSize={60} fill="#868E96">2001</T>
      </g>
      <g transform="translate(540 1330)">
        <rect x={-14} y={-130} width={28} height={130} rx={6} fill="#FFF9DB" stroke={OL} strokeWidth={5} />
        <path d={`M 0 -130 q ${10 + Math.sin(f / 3) * 6} -30 0 -70 q ${-10 - Math.sin(f / 3) * 6} 30 0 70`} fill="#FFD43B" stroke={OL} strokeWidth={4} />
        <circle cx={0} cy={-160} r={70} fill="#FFD43B" opacity={0.18 + Math.sin(f / 4) * 0.05} />
      </g>
    </Scene>
  ),
  6: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} front={<FloorStuff f={f} />}>
      <CRT x={540} y={560} s={1.1} f={f} />
      <Character {...mom({expr: 'worried', arms: 'hug'})} x={360} y={feet('adult', 1.45, 900)} s={1.45} frame={f} seed={4} />
      <Character {...dad({expr: 'worried'})} x={740} y={feet('adult', 1.45, 900)} s={1.45} frame={f} seed={31} />
      <BabyBundle x={400} y={1160} s={0.8} f={f} color="#74C0FC" />
    </Scene>
  ),
  7: (f, d) => (
    <Scene set="living_room_couch" blur f={f} d={d} camera="push" noFloor>
      <rect x={0} y={0} width={1080} height={1920} fill="#C98F5E" />
      <g transform="translate(540 860) rotate(-4)">
        <rect x={-320} y={-360} width={640} height={700} fill="#F3E5C8" stroke={OL} strokeWidth={8} />
        <g filter="url(#sepia)">
          <rect x={-280} y={-320} width={560} height={540} fill="#BDE0F7" />
          <Character {...mom({expr: 'grin', arms: 'wave', top: '#F06595'})} x={-120} y={160} s={0.95} frame={0} still />
          <Character {...dad({expr: 'grin', arms: 'wave', beard: undefined})} x={130} y={160} s={0.95} frame={0} still />
        </g>
        <T x={0} y={300} fontSize={56} fill="#495057" fontFamily="Fredoka">1990s</T>
      </g>
    </Scene>
  ),
  8: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} noFloor front={<><rect x={0} y={1290} width={1080} height={630} fill="#DEE2E6" /><rect x={0} y={1282} width={1080} height={16} fill={OL} /><FloorStuff f={f} /></>}>
      <rect x={0} y={0} width={1080} height={1290} fill="#E9F5FF" />
      <PlaneWindow f={f} />
      <Character {...you(5, {expr: 'excited', arms: 'raiseR'})} x={540} y={feet('kid', 1.9, 900)} s={1.9} frame={f} />
      <g transform="translate(820 1260)"><rect x={-90} y={-180} width={180} height={180} rx={20} fill="#E2352F" stroke={OL} strokeWidth={7} /><rect x={-40} y={-220} width={80} height={44} rx={10} fill="none" stroke={OL} strokeWidth={8} /></g>
    </Scene>
  ),
  9: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} noFloor front={<><rect x={0} y={1290} width={1080} height={630} fill="#DEE2E6" /><rect x={0} y={1282} width={1080} height={16} fill={OL} /><FloorStuff f={f} /></>}>
      <rect x={0} y={0} width={1080} height={1290} fill="#E9F5FF" />
      <PlaneWindow f={f} />
      <Character {...kidC('teen', {expr: 'grin', arms: 'wave', top: '#2F80ED'})} x={340} y={feet('teen', 1.7, 900)} s={1.7} frame={f} seed={44} />
      <Character {...you(5, {expr: 'surprised'})} x={790} y={feet('kid', 1.7, 940)} s={1.7} frame={f} />
    </Scene>
  ),
  10: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} noFloor front={<><rect x={0} y={1290} width={1080} height={630} fill="#DEE2E6" /><rect x={0} y={1282} width={1080} height={16} fill={OL} /><Tray x={540} y={1560} /><FloorStuff f={f} /></>}>
      <rect x={0} y={0} width={1080} height={1290} fill="#E9F5FF" />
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
      <Scene set="school_hallway" f={f} d={d} noFloor front={<><rect x={0} y={1290} width={1080} height={630} fill="#DEE2E6" /><rect x={0} y={1282} width={1080} height={16} fill={OL} /><g transform="translate(760 1560)"><rect x={-110} y={-160} width={220} height={240} rx={20} fill="#868E96" stroke={OL} strokeWidth={8} /><rect x={-130} y={-180} width={260} height={40} rx={10} fill="#495057" stroke={OL} strokeWidth={7} /></g><FloorStuff f={f} /></>}>
        <rect x={0} y={0} width={1080} height={1290} fill="#E9F5FF" />
        <Character {...friend(2, 'adult', {expr: 'deadpan', top: '#1C3D8C', arms: 'offerR'})} x={460} y={feet('adult', 1.85, 860)} s={1.85} frame={f} seed={70} />
        <JuiceBox x={680 + fall * 80} y={940 + fall * 520} rot={fall * 140} s={1.2} />
        <Character {...you(5, {expr: f > 16 ? 'sad' : 'surprised'})} x={190} y={feet('kid', 1.4, 1020)} s={1.4} frame={f} />
      </Scene>
    );
  },
  12: (f, d) => (
    <Scene set="classroom" f={f} d={d} front={<FloorStuff f={f} />}>
      <rect x={150} y={360} width={780} height={420} rx={14} fill="#1F5F46" />
      <T x={540} y={560} fontSize={110} fill="#fff">7 x 8 = ?</T>
      <Pop f={f} delay={Math.round(d * 0.4)} cx={820} cy={760}><DownChart x={820} y={760} s={0.6} p={lerp(f, d * 0.4, d * 0.8, 0, 1)} /></Pop>
      <Character {...you(7, {expr: 'focused'})} x={430} y={feet('kid', 1.9, 900)} s={1.9} frame={f} />
    </Scene>
  ),
  13: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      <CRT x={540} y={560} s={1.25} f={f} screen={<g transform="scale(0.5) translate(-30 -20)"><DownChart x={0} y={0} p={lerp(f, 0, d, 0.3, 1)} /></g>} />
      <Character {...dad({expr: 'deadpan'})} x={540} y={feet('adult', 1.7, 940)} s={1.7} frame={f} seed={31} still />
    </Scene>
  ),
  14: (f, d) => {
    const fade = lerp(f, d * 0.3, d * 0.85, 1, 0.05);
    return (
      <Scene set="classroom" f={f} d={d} camera="push" noFloor>
        <rect x={0} y={0} width={1080} height={1920} fill="#C98F5E" />
        <Paper x={540} y={880} s={1.6} title="WISH LIST" lines={[]} />
        <g opacity={fade}>
          <rect x={380} y={640} width={320} height={160} rx={24} fill="#343A40" stroke={OL} strokeWidth={7} />
          <circle cx={460} cy={720} r={30} fill="#868E96" stroke={OL} strokeWidth={5} /><circle cx={620} cy={720} r={16} fill="#E2352F" /><circle cx={650} cy={700} r={16} fill="#2F80ED" />
          <T x={540} y={880} fontSize={54} fill={OL}>GAME CONSOLE</T>
        </g>
      </Scene>
    );
  },
  15: (f, d) => (
    <Scene set="school_hallway" f={f} d={d}>
      <Pop f={f} delay={2} cx={230} cy={520}><Badge x={230} y={520} text="TOO YOUNG" color="#FFD43B" s={0.8} /></Pop>
      <Pop f={f} delay={6} cx={850} cy={520}><Badge x={850} y={520} text="TOO OLD" color="#FF8FB8" s={0.8} /></Pop>
      <Character {...you(13, {expr: 'awkward'})} x={540} y={feet('teen', 2.0, 860)} s={2.0} frame={f} />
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
    <Scene set="living_room_couch" f={f} d={d} hud={<SpeechBubble text="YOU MISSED THE REAL 2000s." x={360} y={330} tailX={320} tailY={560} w={480} delay={Math.round(d * 0.4)} f={f} />} front={<FloorStuff f={f} />}>
      <Character {...kidB('teen', {expr: 'sly', arms: 'thumbs', talk: f > d * 0.4})} x={300} y={feet('teen', 1.8, 880)} s={1.8} frame={f} seed={45} />
      <Pop f={f} delay={2} cx={300} cy={1210}><Badge x={300} y={1210} text="BORN 1999" color="#FFD43B" s={0.7} /></Pop>
      <Character {...you(13, {expr: 'deadpan'})} x={790} y={feet('teen', 1.8, 880)} s={1.8} frame={f} />
    </Scene>
  ),
  18: (f, d) => (
    <Scene set="dorm" f={f} d={d} front={<><g transform="translate(250 1650)"><rect x={-120} y={-100} width={240} height={180} fill="#D9A066" stroke={OL} strokeWidth={7} /><path d="M -120 -40 L 120 -40" stroke={OL} strokeWidth={5} /></g><g transform="translate(860 1700)"><rect x={-100} y={-80} width={200} height={150} fill="#D9A066" stroke={OL} strokeWidth={7} /></g></>}>
      <Character {...you(18, {expr: 'excited', arms: 'raiseR'})} x={540} y={feet('teen', 2.0, 860)} s={2.0} frame={f} />
      <Pop f={f} delay={4} cx={540} cy={620}><Badge x={540} y={620} text="FRESHMAN 2019" color="#FFD43B" s={0.85} /></Pop>
    </Scene>
  ),
  19: (f, d) => (
    <Scene set="dorm" f={f} d={d} shakeAt={Math.round(d * 0.45)} front={<Stamp x={540} y={1450} f={f} delay={Math.round(d * 0.45)} text="CAMPUS CLOSED" s={0.95} />}>
      <MonthGrid x={240} y={420} w={600} month={2} year={2020} marks={false} circle={13} />
      <Character {...you(18, {expr: 'surprised'})} x={540} y={feet('teen', 1.1, 1140)} s={1.1} frame={f} />
    </Scene>
  ),
  20: (f, d) => (
    <Scene set="apartment" f={f} d={d} front={<FloorStuff f={f} />}>
      <Character {...you(18, {expr: 'bored'})} x={540} y={feet('teen', 1.5, 980)} s={1.5} frame={f} />
      <rect x={130} y={1150} width={820} height={40} rx={10} fill="#B5743A" stroke={OL} strokeWidth={7} />
      <Laptop x={540} y={1150} s={1.15} f={f} />
    </Scene>
  ),
  21: (f, d) => (
    <Scene set="office_gray" f={f} d={d} front={<FloorStuff f={f} />}>
      <Character {...you(22, {expr: 'worried', hat: undefined})} x={540} y={feet('adult', 1.7, 900)} s={1.7} frame={f} />
      <g transform="translate(540 590)"><path d="M -120 0 L 0 -50 L 120 0 L 0 50 Z" fill="#212529" stroke={OL} strokeWidth={6} /><line x1={100} y1={8} x2={110} y2={80} stroke="#FFD43B" strokeWidth={8} /></g>
      <Pop f={f} delay={Math.round(d * 0.2)} cx={210} cy={460}><g transform="translate(210 460) rotate(-6)"><rect x={-150} y={-80} width={300} height={160} rx={14} fill="#fff" stroke={OL} strokeWidth={7} /><T x={0} y={-15} fontSize={36} fill={OL}>RENT</T><T x={0} y={45} fontSize={52} fill="#E2352F">$$$$</T></g></Pop>
      <Pop f={f} delay={Math.round(d * 0.5)} cx={860} cy={460}><g transform="translate(860 460) rotate(5)"><rect x={-180} y={-90} width={360} height={180} rx={14} fill="#FFF9DB" stroke={OL} strokeWidth={7} /><T x={0} y={-25} fontSize={34} fill={OL}>ENTRY LEVEL</T><T x={0} y={35} fontSize={36} fill="#E2352F">3 YRS EXPERIENCE</T></g></Pop>
    </Scene>
  ),
  22: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} hud={<SpeechBubble text="YOU PICKED A GOOD YEAR, KID." x={360} y={330} tailX={320} tailY={560} w={500} delay={1} f={f} />} front={<FloorStuff f={f} />}>
      <Character {...dad({expr: 'grin', arms: 'thumbs', talk: f < 30, hair: 'short', hairColor: C.hairGray, beard: C.hairGray})} x={300} y={feet('adult', 1.7, 880)} s={1.7} frame={f} seed={31} />
      <Character {...you(22, {expr: 'deadpan'})} x={790} y={feet('adult', 1.7, 880)} s={1.7} frame={f} />
    </Scene>
  ),
  23: (f, d) => (
    <Scene set="infographic" f={f} d={d} hud={<FindingBox finding="SOME EARLY HARDSHIP = BETTER STRESS COPING LATER" citation="Seery et al., Journal of Personality and Social Psychology (2010)" f={f} />} front={<FloorStuff f={f} />}>
      <g transform="translate(540 950)">
        <path d="M 0 -200 L 170 -130 L 150 80 Q 0 200 0 200 Q 0 200 -150 80 L -170 -130 Z" fill="#4DABF7" stroke={OL} strokeWidth={10} />
        <path d="M -60 0 L -15 50 L 80 -60" stroke="#fff" strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {Array.from({length: 6}).map((_, i) => {
        const a = (i / 6) * Math.PI * 2 + f / 20, r = 330 - Math.min(1, f / 30) * 60;
        return <path key={i} d="M 0 -26 l 12 22 l -24 0 Z" fill="#E2352F" stroke={OL} strokeWidth={4} transform={`translate(${540 + Math.cos(a) * r} ${950 + Math.sin(a) * r * 0.8}) rotate(${a * 57})`} />;
      })}
    </Scene>
  ),
  24: (f, d) => (
    <Scene set="apartment" f={f} d={d} shakeAt={8} front={<FloorStuff f={f} />}>
      <Character {...you(25, {expr: 'smile', arms: 'hold', holdItem: <g><rect x={-40} y={-50} width={80} height={90} rx={12} fill="#fff" stroke={OL} strokeWidth={6} /><path d="M 40 -30 q 30 0 30 25 q 0 25 -30 25" stroke={OL} strokeWidth={6} fill="none" /></g>})} x={540} y={feet('adult', 2.1, 860)} s={2.1} frame={f} still />
      {[[180, 560, 'ALARM!'], [880, 620, 'DEADLINE'], [200, 1000, 'BILLS'], [880, 1040, 'TRAFFIC']].map(([x, y, t], i) => (
        <g key={i} transform={`translate(${(x as number) + Math.sin(f * 1.3 + i) * 8} ${y})`}><Badge x={0} y={0} text={t as string} color="#FF8FB8" s={0.62} /></g>
      ))}
    </Scene>
  ),
  25: (f, d) => {
    const n = Math.round(interpolate(f, [0, Math.min(d - 6, 40)], [0, 4000000], {...clamp, easing: Easing.out(Easing.cubic)}));
    return (
      <Scene set="infographic" f={f} d={d} front={<FloorStuff f={f} />}>
        <rect x={190} y={380} width={700} height={150} rx={24} fill="#FFD43B" stroke={OL} strokeWidth={8} />
        <T x={540} y={490} fontSize={96} fill={OL}>{n.toLocaleString('en-US')}</T>
        {Array.from({length: 15}).map((_, i) => {
          const x = 180 + (i % 5) * 180 + (Math.floor(i / 5) % 2) * 40, y = 700 + Math.floor(i / 5) * 160;
          return <Pop key={i} f={f} delay={i * 2} cx={x} cy={y}><Character {...friend(i % 3, (['adult', 'teen', 'adult'] as Age[])[i % 3], {top: C.hero, expr: 'grin'})} x={x} y={y + 130} s={0.45} frame={f} seed={80 + i} /></Pop>;
        })}
        <Pop f={f} delay={Math.round(d * 0.55)} cx={540} cy={1200}><g transform="translate(540 1200) rotate(-4)"><rect x={-260} y={-60} width={520} height={120} rx={16} fill="#E2352F" stroke={OL} strokeWidth={8} /><T x={0} y={24} fontSize={64} fill="#fff">HARD MODE ✓</T></g></Pop>
      </Scene>
    );
  },
  26: (f, d) => BabyHook(f, d, 'loop'),
};

export const MERGES: Record<number, number> = {};
type M = (f: number, d: number, split: number) => React.ReactNode;
export const MERGED: Record<number, M> = {};
export const FADE_INTO = new Set([5, 8, 12, 15, 18, 21, 23, 24]);
export {popScale, Balloons, StarBadge, Confetti, HighChair, Gift, Sparkles, daughter, Heart, HeartBalloon, CandyHeart, Cupcake, nurse};

