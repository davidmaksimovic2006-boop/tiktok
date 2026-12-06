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
export const QTEXT = 'BORN IN FEBRUARY?';
export const BDAY = 9;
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

// ------------------------------------------------------------------ hook / loop: you at 30 with your newborn daughter
const Ward = (f: number, d: number, mode: 'hook' | 'mid' | 'loop') => {
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return (
    <Scene set="hospital_room" f={f} d={d} hud={mode === 'hook' ? <QuestionBox text={QTEXT} f={f} animate /> : null}
      front={<><FloorStuff f={f} /><g transform="translate(860 1700)"><Heart x={0} y={0} s={1.2} /></g><BabyBundle x={720} y={1190} s={1.05} f={f} /></>}>
      <Bed />
      {[[140, 0], [930, 1], [250, 2]].map(([x, k], i) => <HeartBalloon key={i} x={x} y={560 + i * 40} f={f} s={0.9} seed={i} text={i !== 2} color={['#FF4D6D', '#FF8FB8', '#E2352F'][i]} />)}
      <Character {...nurse({expr: mode === 'loop' ? 'surprised' : 'grin', arms: 'down', tilt: -10, talk: mode === 'mid' && f < 40})} x={250} y={feet('adult', 1.6, 900)} s={1.6} frame={f} seed={30} />
      <Character {...you(30, {expr: mode === 'loop' ? 'curious' : 'smile', arms: 'hold'})} x={720} y={feet('adult', 1.75, 860)} s={1.75} frame={f} seed={1} />
      <Hearts x={600} y={760} frame={f} n={5} />
      {mode === 'loop' && <Pop f={f} delay={2} cx={720} cy={300}><T x={720} y={360} fontSize={170} fill="#FFD43B" stroke={OL} strokeWidth={9} paintOrder="stroke">?</T></Pop>}
      {mode === 'loop' && months.map((m, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const x = 540 + Math.cos(a) * 420, y = 760 + Math.sin(a) * 330;
        return <Pop key={m} f={f} delay={6 + i * 2} cx={x} cy={y}><Badge x={x} y={y} text={m} s={0.75} color={m === 'FEB' ? '#FF8FB8' : '#fff'} /></Pop>;
      })}
    </Scene>
  );
};

const Classroom = (f: number, d: number, children: React.ReactNode, front?: React.ReactNode) => (
  <Scene set="classroom" f={f} d={d} front={<>{front}<FloorStuff f={f} /></>}>
    {Array.from({length: 7}).map((_, i) => <Heart key={i} x={120 + i * 140} y={300 + (i % 2) * 30} s={0.5} color={['#FF4D6D', '#FF8FB8'][i % 2]} rot={Math.sin(f / 9 + i) * 10} />)}
    {children}
  </Scene>
);

export const SHOTS: Record<number, R> = {
  1: (f, d) => Ward(f, d, 'hook'),
  2: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      <Drop f={f} from={-900}>
        <g transform="translate(540 520)">
          <rect x={-300} y={0} width={600} height={620} rx={30} fill="#fff" stroke={OL} strokeWidth={9} />
          <path d="M -300 30 Q -300 0 -270 0 L 270 0 Q 300 0 300 30 L 300 150 L -300 150 Z" fill="#FF4D8D" stroke={OL} strokeWidth={9} />
          <T x={0} y={105} fontSize={80} fill="#fff">FEBRUARY</T>
          <T x={0} y={480} fontSize={300} fill="#212529">9</T>
          {[-200, 200].map((x) => <circle key={x} cx={x} cy={0} r={22} fill="#ADB5BD" stroke={OL} strokeWidth={6} />)}
        </g>
      </Drop>
      <Hearts x={540} y={1250} frame={f} n={6} />
    </Scene>
  ),
  3: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} front={<FloorStuff f={f} />}>
      <rect x={120} y={430} width={840} height={70} rx={12} fill="#FF4D8D" stroke={OL} strokeWidth={8} />
      <T x={540} y={486} fontSize={50} fill="#fff">GIFT SHOP</T>
      <rect x={120} y={500} width={840} height={790} fill="#FFF4E6" stroke={OL} strokeWidth={8} />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><line x1={200 + i * 130} y1={560} x2={200 + i * 130} y2={640} stroke={OL} strokeWidth={6} /><circle cx={200 + i * 130} cy={650} r={10} fill="#ADB5BD" stroke={OL} strokeWidth={4} /></g>)}
      <rect x={160} y={880} width={760} height={30} fill="#B5743A" stroke={OL} strokeWidth={6} />
      <Pop f={f} delay={6} cx={540} cy={760}><g transform={`rotate(${Math.sin(f / 5) * 4} 540 760)`}><rect x={330} y={710} width={420} height={110} rx={12} fill="#E2352F" stroke={OL} strokeWidth={8} /><T x={540} y={786} fontSize={64} fill="#fff">SOLD OUT</T></g></Pop>
      <Character {...dad({expr: 'surprised'})} x={540} y={feet('adult', 1.25, 1040)} s={1.25} frame={f} seed={31} />
    </Scene>
  ),
  4: (f, d) => (
    <Scene set="hospital_room" blur f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      {[[300, 700, 0], [540, 600, 1], [780, 700, 2], [420, 900, 3], [660, 900, 4]].map(([x, y, i]) => <Pop key={i} f={f} delay={i * 3} cx={x} cy={y}><HeartBalloon x={x} y={y} f={f} s={1.15} seed={i} color={['#FF4D6D', '#E2352F', '#FF8FB8'][i % 3]} /></Pop>)}
    </Scene>
  ),
  5: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} front={<FloorStuff f={f} />}>
      <Slide f={f} from={-700} dur={10}>
        <Character {...dad({expr: 'grin', arms: 'raiseR'})} x={520} y={feet('adult', 1.85, 880)} s={1.85} frame={f} seed={31} />
        {[0, 1, 2].map((i) => <HeartBalloon key={i} x={640 + i * 90} y={360 + (i % 2) * 50} f={f} s={0.8} seed={i} />)}
      </Slide>
      <Pop f={f} delay={10} cx={260} cy={560}><Badge x={260} y={560} text="x3" color="#FFD43B" /></Pop>
    </Scene>
  ),
  6: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} camera="push" hud={<SpeechBubble text="AWW, A VALENTINE BABY!" x={480} y={330} tailX={420} tailY={570} w={480} delay={Math.round(d * 0.35)} f={f} />} front={<FloorStuff f={f} />}>
      <Character {...nurse({expr: 'grin', tilt: -14, talk: f > d * 0.35 && f < d * 0.8})} x={360} y={feet('adult', 2.1, 860)} s={2.1} frame={f} seed={30} />
      <rect x={600} y={1050} width={380} height={200} rx={50} fill="#fff" stroke={OL} strokeWidth={8} />
      <BabyBundle x={790} y={1060} s={1} f={f} color={C.hero} />
    </Scene>
  ),
  7: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} front={<FloorStuff f={f} />}>
      <MonthGrid x={150} y={420} w={780} month={1} marks={false} bday={BDAY} circle={14} />
      <Pop f={f} delay={8} cx={700} cy={900}><g><path d="M 560 760 Q 640 680 720 760" stroke="#E2352F" strokeWidth={10} fill="none" strokeLinecap="round" /><Badge x={640} y={660} text="5 DAYS EARLY" color="#FFD43B" s={0.8} /></g></Pop>
      <g transform="translate(540 1180)"><BabyBundle x={0} y={0} s={1.1} f={f} color={C.hero} /></g>
      <path d="M 500 1130 L 580 1130" stroke={OL} strokeWidth={6} />
    </Scene>
  ),
  8: (f, d) => Classroom(f, d, (
    <g>
      <Character {...you(6, {expr: 'excited', arms: 'hold', holdItem: <g><rect x={-130} y={-20} width={260} height={30} rx={10} fill="#B5743A" stroke={OL} strokeWidth={6} />{[-80, 0, 80].map((x) => <Cupcake key={x} x={x} y={-20} s={0.8} />)}</g>})} x={540} y={feet('kid', 2.1, 870)} s={2.1} frame={f} />
    </g>
  )),
  9: (f, d) => (
    <Scene set="classroom" f={f} d={d} camera="push" noFloor>
      <rect x={0} y={0} width={1080} height={1920} fill="#C98F5E" />
      {[-200, 0, 200].map((x) => <Cupcake key={x} x={540 + x} y={1150} s={2} />)}
      {Array.from({length: 40}).map((_, i) => {
        const t0 = (i % 20) * 1.2;
        const y = Math.min(1180 - (i % 5) * 50 - Math.floor(i / 10) * 40, interpolate(f - t0, [0, 10], [200, 1180 - (i % 5) * 50 - Math.floor(i / 10) * 40], clamp));
        return f > t0 ? <CandyHeart key={i} x={180 + ((i * 137) % 720)} y={y} rot={(i * 47) % 60 - 30} c={['#FFC9DE', '#B2F2BB', '#FFEC99', '#D0BFFF', '#A5D8FF'][i % 5]} word={['LOVE', 'BE MINE', 'XOXO', 'HUG ME', 'CUTIE'][i % 5]} /> : null;
      })}
    </Scene>
  ),
  10: (f, d) => (
    <Scene set="classroom" f={f} d={d} front={<FloorStuff f={f} />}>
      <line x1={540} y1={320} x2={540} y2={1290} stroke={OL} strokeWidth={8} strokeDasharray="30 20" />
      <Badge x={270} y={420} text="OCTOBER" color="#FFA94D" s={0.8} /><Badge x={810} y={420} text="FEBRUARY" color="#FF8FB8" s={0.8} />
      <Character {...kidB('kid', {expr: 'excited', hat: 'crown', arms: 'raiseR'})} x={270} y={feet('kid', 1.5, 880)} s={1.5} frame={f} seed={40} />
      <Pop f={f} delay={4} cx={270} cy={640}><g transform="translate(270 640)"><rect x={-170} y={-36} width={340} height={72} rx={14} fill="#FFD43B" stroke={OL} strokeWidth={6} /><T x={0} y={14} fontSize={34} fill={OL}>HER WHOLE DAY</T></g></Pop>
      <Character {...you(6, {expr: 'deadpan'})} x={810} y={feet('kid', 1.5, 900)} s={1.5} frame={f} />
      <rect x={600} y={1180} width={420} height={40} rx={8} fill="#FFDEEB" stroke={OL} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <CandyHeart key={i} x={640 + i * 80} y={1170} c="#FFC9DE" />)}
      <Pop f={f} delay={Math.round(d * 0.5)} cx={810} cy={640}><g transform="translate(810 640)"><rect x={-170} y={-36} width={340} height={72} rx={14} fill="#fff" stroke={OL} strokeWidth={6} /><T x={0} y={14} fontSize={34} fill={OL}>SHARED TABLE</T></g></Pop>
    </Scene>
  ),
  11: (f, d) => (
    <Scene set="city_street" f={f} d={d} shakeAt={Math.round(d * 0.45)} front={<Snow f={f} n={14} top={1290} />}>
      <Character {...you(9, {expr: f < d * 0.45 ? 'excited' : 'sad', arms: 'hold', holdItem: <g>{[0, 1, 2].map((i) => <rect key={i} x={-60 + i * 8} y={-40 - i * 12} width={120} height={76} rx={6} fill="#FFDEEB" stroke={OL} strokeWidth={5} />)}</g>})} x={300} y={feet('kid', 1.7, 900)} s={1.7} frame={f} />
      <Drop f={f} delay={Math.round(d * 0.45)}><g transform="translate(760 760) rotate(5)"><rect x={-200} y={-120} width={400} height={240} rx={16} fill="#fff" stroke={OL} strokeWidth={8} /><T x={0} y={-30} fontSize={64} fill="#E2352F">CLOSED</T><T x={0} y={50} fontSize={48} fill="#1C3D8C">SNOW DAY x2</T></g></Drop>
    </Scene>
  ),
  12: (f, d) => (
    <Scene set="apartment" blur f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      <g transform="translate(540 1050)">
        <rect x={-260} y={-300} width={520} height={560} rx={80} fill="#4DABF7" stroke={OL} strokeWidth={9} />
        <rect x={-180} y={-60} width={360} height={220} rx={30} fill="#339AF0" stroke={OL} strokeWidth={7} />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-200 + i * 60} y={-380 - (i % 2) * 20} width={130} height={90} rx={6} fill={['#FFDEEB', '#FFF3BF'][i % 2]} stroke={OL} strokeWidth={5} transform={`rotate(${(i - 3) * 6} ${-135 + i * 60} -340)`} />)}
      </g>
      {f > 8 && <g transform={`translate(${760 + (f - 8) * 4} ${700 + Math.min(500, (f - 8) * 22)}) rotate(${(f - 8) * 9})`}><rect x={-65} y={-42} width={130} height={84} rx={6} fill="#FFDEEB" stroke={OL} strokeWidth={5} /></g>}
    </Scene>
  ),
  13: (f, d) => (
    <Scene set="apartment" f={f} d={d} front={<FloorStuff f={f} />}>
      <Character {...you(13, {expr: f < 10 ? 'excited' : 'sad', hat: 'party', arms: 'hold', holdItem: (
        <g><rect x={-80} y={-150} width={160} height={290} rx={22} fill="#22252E" stroke={OL} strokeWidth={6} /><rect x={-66} y={-132} width={132} height={250} rx={10} fill="#F8F9FA" />
          {[0, 1, 2].map((i) => <Pop key={i} f={f} delay={6 + i * 6} cx={0} cy={-90 + i * 70}><g><rect x={-56} y={-110 + i * 70} width={112} height={50} rx={14} fill="#E9ECEF" stroke="#ADB5BD" strokeWidth={3} /><T x={0} y={-76 + i * 70} fontSize={30} fill={OL}>flu.</T></g></Pop>)}
        </g>
      )})} x={540} y={feet('teen', 2.0, 820)} s={2.0} frame={f} />
    </Scene>
  ),
  14: (f, d) => (
    <Scene set="apartment" f={f} d={d} front={<><Table y={1290} /><FloorStuff f={f} /></>}>
      <Pop f={f} cx={540} cy={1200}><Cake x={540} y={1300} s={1.2} frame={f} candles={1} /></Pop>
      <Character {...kidA('teen', {expr: 'sad', arms: 'raiseL'})} x={230} y={feet('teen', 1.5, 920)} s={1.5} frame={f} seed={41} />
      {[0, 1, 2].map((i) => (f > 6 + i * 10 && f < 14 + i * 10) ? <T key={i} x={360} y={700 - i * 10} fontSize={60} fill="#868E96" stroke={OL} strokeWidth={4} paintOrder="stroke">*cough*</T> : null)}
      <g transform="translate(860 1180) rotate(-20)"><rect x={-20} y={-160} width={40} height={180} rx={20} fill="#fff" stroke={OL} strokeWidth={6} /><circle cx={0} cy={20} r={28} fill="#E2352F" stroke={OL} strokeWidth={6} /><rect x={-8} y={-120} width={16} height={130} fill="#E2352F" /></g>
      <Pop f={f} delay={4} cx={540} cy={520}><Badge x={540} y={520} text="PEAK FLU SEASON" color="#FFD43B" s={0.85} /></Pop>
    </Scene>
  ),
  15: (f, d) => (
    <Scene set="city_street" f={f} d={d} front={<Snow f={f} n={10} top={1290} />}>
      {[[300, 'BISTRO'], [780, 'TRATTORIA']].map(([x, n], i) => (
        <g key={i}>
          <rect x={(x as number) - 200} y={760} width={400} height={530} fill="#FFF4E6" stroke={OL} strokeWidth={8} />
          <rect x={(x as number) - 210} y={700} width={420} height={80} rx={10} fill="#E2352F" stroke={OL} strokeWidth={8} />
          <T x={x as number} y={756} fontSize={44} fill="#fff">{n}</T>
          <rect x={(x as number) - 150} y={820} width={300} height={200} fill="#FFE8CC" stroke={OL} strokeWidth={6} />
          <Heart x={(x as number) - 50} y={920} s={0.8} /><Heart x={(x as number) + 50} y={920} s={0.8} color="#FF8FB8" />
          <Pop f={f} delay={4 + i * 6} cx={x as number} cy={1120}><g transform={`translate(${x} 1120) rotate(${i ? 4 : -4})`}><rect x={-170} y={-60} width={340} height={120} rx={12} fill="#fff" stroke="#E2352F" strokeWidth={8} /><T x={0} y={-8} fontSize={44} fill="#E2352F">FULLY BOOKED</T><T x={0} y={36} fontSize={28} fill={OL}>VALENTINE'S</T></g></Pop>
        </g>
      ))}
      <Character {...you(16, {expr: 'sad'})} x={540} y={feet('teen', 1.2, 1110)} s={1.2} frame={f} />
    </Scene>
  ),
  16: (f, d) => (
    <Scene set="apartment" f={f} d={d} hud={<SpeechBubble text="AWW, A VALENTINE BABY!" x={300} y={330} tailX={260} tailY={560} w={460} delay={Math.round(d * 0.62)} f={f} />} front={<><rect x={0} y={1180} width={1080} height={110} fill="#E2352F" stroke={OL} strokeWidth={8} /><FloorStuff f={f} /></>}>
      <rect x={0} y={380} width={1080} height={120} fill="#FFD43B" stroke={OL} strokeWidth={8} />
      <T x={540} y={465} fontSize={70} fill="#E2352F">BURGER HUT</T>
      <Character {...kidC('adult', {expr: 'grin', top: '#E2352F', talk: f > d * 0.62})} x={260} y={feet('adult', 1.45, 900)} s={1.45} frame={f} seed={42} />
      <Character {...you(16, {expr: 'deadpan', hat: 'crown'})} x={780} y={feet('teen', 1.75, 880)} s={1.75} frame={f} />
      <g transform="translate(780 1180)"><rect x={-90} y={-60} width={180} height={60} rx={10} fill="#FFD43B" stroke={OL} strokeWidth={6} /></g>
    </Scene>
  ),
  17: (f, d) => (
    <Scene set="dorm" f={f} d={d} front={<FloorStuff f={f} />}>
      <MonthGrid x={110} y={430} w={520} month={1} year={2027} marks={false} />
      <g transform={`translate(840 640)`}><circle r={150} fill="#fff" stroke={OL} strokeWidth={10} />{Array.from({length: 12}).map((_, i) => <line key={i} x1={Math.sin(i * Math.PI / 6) * 120} y1={-Math.cos(i * Math.PI / 6) * 120} x2={Math.sin(i * Math.PI / 6) * 135} y2={-Math.cos(i * Math.PI / 6) * 135} stroke={OL} strokeWidth={6} />)}<path d={`M 0 0 L ${Math.sin(f / 60) * 100} ${-Math.cos(f / 60) * 100}`} stroke="#E2352F" strokeWidth={8} strokeLinecap="round" /><circle r={12} fill={OL} /></g>
      <Pop f={f} delay={4} cx={370} cy={380}><Badge x={370} y={380} text="28 DAYS" color="#FFD43B" s={0.8} /></Pop>
      <Character {...you(21, {expr: 'bored'})} x={540} y={feet('adult', 1.3, 1080)} s={1.3} frame={f} />
    </Scene>
  ),
  18: (f, d) => {
    const vals = [0.86, 0.78, 0.86, 0.83, 0.87, 0.86, 0.92, 0.95, 0.91, 0.88, 0.84, 0.88];
    const ms = 'JFMAMJJASOND'.split('');
    return (
      <Scene set="infographic" f={f} d={d} front={<FloorStuff f={f} />}>
        <rect x={90} y={460} width={900} height={640} rx={24} fill="#fff" stroke={OL} strokeWidth={8} />
        <T x={540} y={540} fontSize={44} fill={OL}>U.S. BIRTHS BY MONTH</T>
        {vals.map((v, i) => {
          const h = 420 * v * lerp(f, i, i + 8, 0, 1);
          return <g key={i}><rect x={130 + i * 70} y={1040 - h} width={52} height={h} rx={8} fill={i === 1 ? '#FF4D8D' : '#74C0FC'} stroke={OL} strokeWidth={5} /><T x={156 + i * 70} y={1085} fontSize={30} fill={i === 1 ? '#E2352F' : OL}>{ms[i]}</T></g>;
        })}
        <Pop f={f} delay={14} cx={235} cy={560}><Badge x={300} y={620} text="FEWEST" color="#FF8FB8" s={0.7} /></Pop>
        <Character {...you(21, {expr: 'surprised'})} x={540} y={feet('adult', 0.9, 1250)} s={0.9} frame={f} />
      </Scene>
    );
  },
  19: (f, d) => (
    <Scene set="infographic" f={f} d={d} hud={<FindingBox finding="MORE BIRTHS ON VALENTINE'S DAY, FEWER ON HALLOWEEN" citation="Levy et al., Yale, Social Science & Medicine (2011)" f={f} />} front={<FloorStuff f={f} />}>
      <g transform="translate(300 900)"><Heart x={0} y={0} s={2.6} /><Pop f={f} delay={10} cx={0} cy={-200}><g><path d="M 0 -150 L 0 -260 M -40 -220 L 0 -260 L 40 -220" stroke="#2F9E44" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /><T x={0} y={170} fontSize={50} fill="#2F9E44">MORE</T></g></Pop></g>
      <g transform="translate(780 900)">
        <ellipse rx={150} ry={120} fill="#FF922B" stroke={OL} strokeWidth={8} /><path d="M -60 -100 Q 0 -150 60 -100" stroke={OL} strokeWidth={6} fill="none" /><rect x={-12} y={-160} width={24} height={50} fill="#2F9E44" stroke={OL} strokeWidth={5} />
        <path d="M -60 -20 l 30 -30 l 30 30 Z M 0 -20 l 30 -30 l 30 30 Z" fill={OL} /><path d="M -70 40 q 70 50 140 0" stroke={OL} strokeWidth={10} fill="none" />
        <Pop f={f} delay={Math.round(d * 0.55)} cx={0} cy={-200}><g><path d="M 0 -260 L 0 -150 M -40 -190 L 0 -150 L 40 -190" stroke="#E2352F" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /><T x={0} y={190} fontSize={50} fill="#E2352F">FEWER</T></g></Pop>
      </g>
    </Scene>
  ),
  20: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} front={<FloorStuff f={f} />}>
      {[0, 1, 2, 3].map((i) => (
        <Pop key={i} f={f} delay={i * 3} cx={180 + i * 240} cy={1000}>
          <g><rect x={80 + i * 240} y={1060} width={200} height={140} rx={30} fill="#fff" stroke={OL} strokeWidth={7} /><BabyBundle x={180 + i * 240} y={1050} s={0.85} f={f + i * 5} color={['#FF8FB8', '#FF4D6D', '#FFC9DE', '#E2352F'][i]} /><Heart x={180 + i * 240} y={880} s={0.7} /></g>
        </Pop>
      ))}
      <Pop f={f} delay={12} cx={540} cy={560}><Badge x={540} y={560} text="TEAM FEBRUARY" color="#FF8FB8" /></Pop>
    </Scene>
  ),
  21: (f, d) => {
    const slide = lerp(f, d * 0.35, d * 0.6, 0, 1);
    return (
      <Scene set="apartment" blur f={f} d={d} camera="push" noFloor>
        <rect x={0} y={0} width={1080} height={1920} fill="#C98F5E" />
        <rect x={100} y={480} width={880} height={860} rx={40} fill="#6F4E37" stroke={OL} strokeWidth={10} />
        <rect x={150} y={540} width={780} height={740} rx={26} fill="#8B6346" stroke={OL} strokeWidth={7} />
        <g transform="translate(540 900) rotate(-3)" opacity={0.92}>
          <rect x={-200} y={-240} width={400} height={480} fill="#F3E5C8" stroke={OL} strokeWidth={7} />
          <g filter="url(#sepia)"><rect x={-170} y={-210} width={340} height={360} fill="#E6D3B3" /><BabyBundle x={0} y={-10} s={1.1} color="#FF8FB8" f={0} /></g>
        </g>
        <g transform={`translate(${slide * 620} ${slide * 60}) rotate(${slide * 10} 540 900)`}>
          <rect x={210} y={640} width={660} height={420} rx={24} fill="#E7F5FF" stroke={OL} strokeWidth={8} />
          <rect x={250} y={700} width={190} height={240} rx={14} fill={C.skinLight} stroke={OL} strokeWidth={6} />
          <T x={640} y={740} fontSize={44} fill="#1C3D8C">DRIVER LICENSE</T>
          {[0, 1, 2].map((i) => <line key={i} x1={480} y1={800 + i * 50} x2={820} y2={800 + i * 50} stroke="#ADB5BD" strokeWidth={10} />)}
        </g>
      </Scene>
    );
  },
  22: (f, d) => {
    const flip = lerp(f, 2, 12, 0, 1);
    const sx = Math.abs(Math.cos(flip * Math.PI));
    return (
      <Scene set="apartment" blur f={f} d={d} camera="push" noFloor hud={null}>
        <rect x={0} y={0} width={1080} height={1920} fill="#C98F5E" />
        <g transform={`translate(540 880) scale(${sx * 1.4} 1.4) rotate(-3)`}>
          <rect x={-200} y={-240} width={400} height={480} fill="#F3E5C8" stroke={OL} strokeWidth={6} />
          {flip < 0.5
            ? <g filter="url(#sepia)"><rect x={-170} y={-210} width={340} height={360} fill="#E6D3B3" /><BabyBundle x={0} y={-10} s={1.1} color="#FF8FB8" f={0} /></g>
            : <g><text x={0} y={-30} fontSize={52} textAnchor="middle" fill="#1C3D8C" fontFamily="Fredoka" fontWeight={600} transform="rotate(-4)">My first</text><text x={0} y={40} fontSize={58} textAnchor="middle" fill="#1C3D8C" fontFamily="Fredoka" fontWeight={600} transform="rotate(-4)">Valentine</text><Heart x={110} y={110} s={0.7} /></g>}
        </g>
        {flip >= 1 && <Hearts x={540} y={1250} frame={f} n={6} />}
      </Scene>
    );
  },
  23: (f, d) => Ward(f, d, 'mid'),
  24: (f, d) => (
    <Scene set="hospital_room" blur f={f} d={d} camera="push" hud={<SpeechBubble text="YEAH. BEST KIND." x={760} y={340} tailX={640} tailY={560} w={420} delay={Math.round(d * 0.35)} f={f} />} front={<><FloorStuff f={f} /><BabyBundle x={540} y={1250} s={1.5} f={f} /></>}>
      <Character {...you(30, {expr: f < d * 0.35 ? 'smile' : 'warm', talk: f > d * 0.35 && f < d * 0.8, arms: 'hold'})} x={540} y={feet('adult', 2.5, 840)} s={2.5} frame={f} />
      <Hearts x={540} y={760} frame={f} n={4} />
    </Scene>
  ),
  25: (f, d) => Ward(f, d, 'loop'),
};

export const MERGES: Record<number, number> = {};
type M = (f: number, d: number, split: number) => React.ReactNode;
export const MERGED: Record<number, M> = {};
// soft fades on age jumps and into the fact section
export const FADE_INTO = new Set([8, 11, 13, 15, 17, 18, 21, 23]);
export {popScale, Balloons, StarBadge, Confetti, HighChair, Gift, Sparkles, daughter};
