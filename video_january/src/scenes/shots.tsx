import React from 'react';
import {interpolate, Easing} from 'remotion';
import {Scene, Pop, Slide, Drop, Float, feet} from './Scene';
import {Character, you, mom, kidA, kidB, kidC, Age} from '../art/Character';
import {Gift, Sparkles, Hearts, Confetti, Cake, HighChair, StarBadge, Balloons} from '../art/Props';
import {MonthGrid} from '../art/Sets';
import {QuestionBox, FindingBox, popScale} from '../components/Overlays';
import {C} from '../theme';

type R = (f: number, d: number) => React.ReactNode;
const OL = C.outline;
export const QTEXT = 'BORN IN JANUARY?';
export const BDAY = 14;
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

// ------------------------------------------------------------------ hook / loop: the 26th birthday party
const Party = (f: number, d: number, mode: 'hook' | 'arrive' | 'loop') => {
  const s = 1.55;
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return (
    <Scene set="apartment" f={f} d={d} hud={mode === 'hook' ? <QuestionBox text={QTEXT} f={f} animate /> : null}
      front={<><Table y={1290} /><Pop f={f} delay={mode === 'arrive' ? 10 : 0} cx={540} cy={1180}><Cake x={540} y={1300} s={1.15} frame={f} candles={2} /></Pop><Rug /><FloorStuff f={f} /></>}>
      {[[170, 0, 'excited'], [910, 1, 'happy'], [360, 2, 'grin']].map(([x, k, e], i) => (
        mode === 'arrive'
          ? <Slide key={i} f={f} from={i === 1 ? 700 : -700} delay={i * 4} dur={9}><Character {...friend(k as number, 'adult', {expr: e, arms: i === 0 ? 'raiseL' : 'wave', hat: 'party'})} x={x as number} y={feet('adult', s * 0.92, 900)} s={s * 0.92} frame={f} seed={20 + i} /></Slide>
          : <Character key={i} {...friend(k as number, 'adult', {expr: mode === 'loop' ? 'surprised' : e, arms: i === 0 ? 'raiseL' : 'wave', hat: 'party'})} x={x as number} y={feet('adult', s * 0.92, 900)} s={s * 0.92} frame={f} seed={20 + i} />
      ))}
      <Character {...you(26, {expr: mode === 'loop' ? 'curious' : 'grin', arms: mode === 'loop' ? 'raiseR' : 'raiseL', hat: 'crown'})} x={680} y={feet('adult', s, 860)} s={s} frame={f} seed={1} />
      <Hearts x={540} y={760} frame={f} n={5} />
      <Sparkles x={540} y={1120} frame={f} spread={300} n={5} />
      {mode === 'loop' && <Pop f={f} delay={2} cx={700} cy={300}><T x={700} y={360} fontSize={170} fill="#FFD43B" stroke={OL} strokeWidth={9} paintOrder="stroke">?</T></Pop>}
      {mode === 'loop' && months.map((m, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const x = 540 + Math.cos(a) * 420, y = 760 + Math.sin(a) * 330;
        return <Pop key={m} f={f} delay={6 + i * 2} cx={x} cy={y}><Badge x={x} y={y} text={m} s={0.75} color={m === 'JAN' ? '#FFD43B' : '#fff'} /></Pop>;
      })}
    </Scene>
  );
};

// ------------------------------------------------------------------ shots
export const SHOTS: Record<number, R> = {
  1: (f, d) => Party(f, d, 'hook'),
  2: (f, d) => {
    const rip = lerp(f, 2, 12, 0, 1);
    return (
      <Scene set="hospital_room" f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
        <g transform="translate(540 560)">
          <rect x={-300} y={0} width={600} height={620} rx={30} fill="#fff" stroke={OL} strokeWidth={9} />
          <path d="M -300 30 Q -300 0 -270 0 L 270 0 Q 300 0 300 30 L 300 150 L -300 150 Z" fill="#2F80ED" stroke={OL} strokeWidth={9} />
          <T x={0} y={105} fontSize={80} fill="#fff">JANUARY</T>
          <T x={0} y={480} fontSize={300} fill="#212529">14</T>
          {rip < 1 && (
            <g transform={`translate(${rip * 300} ${rip * 700}) rotate(${rip * 50})`} opacity={1 - rip * 0.5}>
              <rect x={-300} y={0} width={600} height={620} rx={30} fill="#fff" stroke={OL} strokeWidth={9} />
              <path d="M -300 30 Q -300 0 -270 0 L 270 0 Q 300 0 300 30 L 300 150 L -300 150 Z" fill="#E2352F" stroke={OL} strokeWidth={9} />
              <T x={0} y={105} fontSize={80} fill="#fff">DECEMBER</T>
              <T x={0} y={480} fontSize={300} fill="#212529">31</T>
            </g>
          )}
          {[-200, 200].map((x) => <circle key={x} cx={x} cy={0} r={22} fill="#ADB5BD" stroke={OL} strokeWidth={6} />)}
        </g>
        <Snow f={f} n={14} bottom={1250} />
      </Scene>
    );
  },
  3: (f, d) => {
    const g = lerp(f, 0, d * 0.8, 0, 1);
    const fern = (x: number, y: number, r: number, k: number) => (
      <g transform={`translate(${x} ${y}) rotate(${r}) scale(${g * k})`}>
        <path d="M 0 0 L 0 -200" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
        {Array.from({length: 7}).map((_, i) => <g key={i}><path d={`M 0 ${-25 * i - 20} q -50 -10 -80 -50`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /><path d={`M 0 ${-25 * i - 20} q 50 -10 80 -50`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
      </g>
    );
    return (
      <Scene set="hospital_room" f={f} d={d} camera="push" noFloor>
        <rect x={60} y={300} width={960} height={1320} fill="#3B5BA8" />
        <Snow f={f} n={22} top={300} bottom={1620} />
        <path d="M 60 1450 Q 540 1300 1020 1450 L 1020 1620 L 60 1620 Z" fill="#fff" />
        {fern(200, 1550, -20, 1.5)}{fern(860, 1580, 25, 1.7)}{fern(540, 600, 180, 1.2)}{fern(120, 700, 120, 1)}{fern(960, 700, 230, 1)}
        <rect x={60} y={300} width={960} height={1320} fill="none" stroke="#E9F7F6" strokeWidth={40} />
        <line x1={540} y1={300} x2={540} y2={1620} stroke="#E9F7F6" strokeWidth={30} />
        <line x1={60} y1={960} x2={1020} y2={960} stroke="#E9F7F6" strokeWidth={30} />
        <rect x={40} y={280} width={1000} height={1360} fill="none" stroke={OL} strokeWidth={10} />
        <rect x={0} y={1640} width={1080} height={280} fill="#DDF4F2" />
        <rect x={0} y={1640} width={1080} height={40} fill="#E9F7F6" stroke={OL} strokeWidth={8} />
        <g transform="translate(860 1810)"><rect x={-70} y={-80} width={140} height={110} rx={16} fill="#FF8FB8" stroke={OL} strokeWidth={6} /><path d="M -40 -80 q 40 -60 80 0" stroke={OL} strokeWidth={6} fill="none" /></g>
      </Scene>
    );
  },
  4: (f, d) => (
    <Scene set="city_street" f={f} d={d} front={<>
      <rect x={0} y={1420} width={1080} height={30} fill="#ADB5BD" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 240 + 40} y={1500} width={130} height={20} rx={10} fill="#fff" opacity={0.7} />)}
      <g transform={`translate(${lerp(f, 0, d, -380, 1200)} 1560)`}>
        <rect x={-180} y={-180} width={300} height={150} rx={20} fill="#FFC21A" stroke={OL} strokeWidth={8} />
        <rect x={-120} y={-260} width={150} height={90} rx={12} fill="#8FD3FF" stroke={OL} strokeWidth={8} />
        <path d="M 120 -150 L 230 -60 L 230 -10 L 120 -10 Z" fill="#ADB5BD" stroke={OL} strokeWidth={8} />
        {[-120, 60].map((x) => <circle key={x} cx={x} cy={-20} r={44} fill="#343A40" stroke={OL} strokeWidth={8} />)}
        {Array.from({length: 6}).map((_, i) => <circle key={i} cx={250 + (f * 7 + i * 30) % 120} cy={-80 - ((f * 5 + i * 37) % 100)} r={14} fill="#fff" stroke={OL} strokeWidth={3} />)}
      </g>
      <Snow f={f} n={10} top={1290} />
    </>}>
      {[[200, '#4DABF7'], [800, '#FF6B6B']].map(([x, c], i) => (
        <g key={i} transform={`translate(${x} 1300)`}>
          <rect x={-150} y={-120} width={300} height={100} rx={30} fill={c as string} stroke={OL} strokeWidth={8} />
          <path d={`M -150 -110 Q 0 ${-200 - Math.min(f, 40)} 150 -110 Z`} fill="#fff" stroke={OL} strokeWidth={6} />
        </g>
      ))}
    </Scene>
  ),
  5: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} front={<FloorStuff f={f} />}>
      <rect x={140} y={980} width={800} height={230} rx={30} fill="#fff" stroke={OL} strokeWidth={8} />
      <Character {...mom({expr: 'grin', arms: 'hug', talk: false})} x={540} y={feet('adult', 1.75, 820)} s={1.75} frame={f} seed={4} />
      <g transform={`translate(540 ${1160 + Math.sin(f / 5) * 6})`}>
        <ellipse cx={0} cy={0} rx={170} ry={110} fill={C.hero} stroke={OL} strokeWidth={8} />
        <path d="M -150 -20 Q 0 70 150 -20" stroke={C.heroDark} strokeWidth={10} fill="none" />
        <circle cx={0} cy={-70} r={70} fill={C.skinLight} stroke={OL} strokeWidth={7} />
        <path d="M -30 -75 q 10 -10 20 0 M 10 -75 q 10 -10 20 0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
        <ellipse cx={-38} cy={-50} rx={13} ry={8} fill={C.blush} /><ellipse cx={38} cy={-50} rx={13} ry={8} fill={C.blush} />
      </g>
      <rect x={100} y={1150} width={880} height={140} rx={30} fill="#A5D8FF" stroke={OL} strokeWidth={8} />
      <Hearts x={540} y={760} frame={f} n={6} />
    </Scene>
  ),
  6: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      <g>
        <path d="M 120 280 Q 540 400 960 280" stroke={OL} strokeWidth={6} fill="none" />
        {'HAPPY NEW YEAR'.split('').map((ch, i) => {
          const x = 170 + i * 57, y = 300 + Math.sin((i / 13) * Math.PI) * 55;
          return ch === ' ' ? null : <g key={i} transform={`rotate(${Math.sin(f / 8 + i) * 4} ${x} ${y})`}><path d={`M ${x - 26} ${y} L ${x + 26} ${y} L ${x} ${y + 70} Z`} fill={['#FFD43B', '#4DABF7', '#FF6B9A'][i % 3]} stroke={OL} strokeWidth={4} /><T x={x} y={y + 36} fontSize={30} fill={OL}>{ch}</T></g>;
        })}
      </g>
      <HighChair x={540} y={1330} s={1.3} />
      <rect x={330} y={900} width={420} height={250} rx={60} fill="#fff" stroke={OL} strokeWidth={8} />
      <Character {...you(1, {expr: 'deadpan'})} x={540} y={1150} s={1.5} frame={f} still />
      <rect x={300} y={1080} width={480} height={120} rx={50} fill={C.hero} stroke={OL} strokeWidth={8} />
      {['Z', 'z', 'Z'].map((z, i) => <T key={i} x={700 + i * 60 + Math.sin(f / 6 + i) * 10} y={760 - i * 80 - ((f * 2) % 40)} fontSize={70 - i * 10} fill="#4DABF7" stroke={OL} strokeWidth={5} paintOrder="stroke">{z}</T>)}
    </Scene>
  ),
  7: (f, d) => (
    <Scene set="classroom" f={f} d={d} front={<>{[180, 900].map((x) => <g key={x}><rect x={x - 115} y={1300} width={230} height={30} rx={6} fill="#C98F5E" stroke={OL} strokeWidth={6} /></g>)}<FloorStuff f={f} /></>}>
      <rect x={150} y={360} width={780} height={420} rx={14} fill="#1F5F46" />
      <T x={540} y={540} fontSize={96} fill="#fff">JANUARY</T>
      <T x={540} y={660} fontSize={66} fill="#FFE066">2ND GRADE</T>
      <Character {...you(7, {expr: 'excited', arms: 'wave'})} x={540} y={feet('kid', 2.2, 900)} s={2.2} frame={f} />
    </Scene>
  ),
  8: (f, d) => (
    <Scene set="apartment" f={f} d={d} front={<FloorStuff f={f} />}>
      <Pop f={f} cx={540} cy={800}><MonthGrid x={130} y={430} w={820} month={0} marks={false} bday={BDAY} band={f > 6 ? [17, 19] : undefined} /></Pop>
      <Pop f={f} delay={8} cx={760} cy={1160}><Badge x={760} y={1160} text="3-DAY WEEKEND!" color="#69DB7C" s={0.9} /></Pop>
      <Character {...you(7, {expr: 'excited', arms: 'raiseL'})} x={200} y={feet('kid', 1.4, 1100)} s={1.4} frame={f} />
    </Scene>
  ),
  9: (f, d) => {
    const p = lerp(f, 0, d, 0, 1);
    const x = 120 + p * 860, y = 1150 + p * -260 + Math.sin(f / 3) * 6;
    return (
      <Scene set="snowy_hill" f={f} d={d} noFloor>
        <g transform={`translate(${x} ${y + 180}) rotate(-14)`}>
          <Character {...you(7, {expr: 'excited', arms: 'raiseR', hat: 'beanie'})} x={0} y={0} s={1.3} frame={f} />
          <rect x={-170} y={-30} width={340} height={40} rx={20} fill="#E2352F" stroke={OL} strokeWidth={7} />
          <path d="M -190 20 L 190 20 q 30 0 30 -30" stroke={OL} strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
        {Array.from({length: 10}).map((_, i) => <circle key={i} cx={x - 160 - i * 35} cy={y + 190 + Math.sin(i + f) * 20} r={18 - i} fill="#fff" stroke={OL} strokeWidth={3} />)}
      </Scene>
    );
  },
  10: (f, d) => (
    <Scene set="apartment" blur f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      <Table y={1290} />
      <Mug x={540} y={1290} s={1.6} f={f} marsh={Math.min(3, Math.floor(f / 6))} />
      {Array.from({length: 3}).map((_, i) => {
        const t0 = i * 6;
        if (f < t0 || f > t0 + 6) return null;
        return <rect key={i} x={440 + i * 70} y={lerp(f, t0, t0 + 6, 500, 960)} width={70} height={56} rx={14} fill="#fff" stroke={OL} strokeWidth={6} />;
      })}
    </Scene>
  ),
  11: (f, d) => (
    <Scene set="classroom" f={f} d={d} front={<><rect x={250} y={1300} width={580} height={40} rx={8} fill="#C98F5E" stroke={OL} strokeWidth={7} /><FloorStuff f={f} /></>}>
      <Character {...kidA('kid', {expr: 'sad', arms: 'hold'})} x={540} y={feet('kid', 2.1, 880)} s={2.1} frame={f} seed={7} />
      <Pop f={f} delay={3} cx={800} cy={620}><Badge x={800} y={620} text="BORN IN MAY" color="#FFDEEB" s={0.9} /></Pop>
    </Scene>
  ),
  12: (f, d) => (
    <Scene set="classroom" f={f} d={d} camera="push" noFloor>
      <rect x={0} y={0} width={1080} height={1920} fill="#C98F5E" />
      {Array.from({length: 8}).map((_, i) => <line key={i} x1={0} y1={i * 260} x2={1080} y2={i * 260} stroke="#A9763F" strokeWidth={6} />)}
      <Paper x={540} y={900} s={1.5} rot={-3} title="MATH TEST" lines={['7 x 8 = ?', '12 ÷ 4 = ?']} />
      <g transform={`translate(860 400) rotate(${Math.sin(f / 2) * 4})`}>
        <circle r={110} fill="#fff" stroke={OL} strokeWidth={9} />
        <path d={`M 0 0 L 0 -70`} stroke={OL} strokeWidth={10} strokeLinecap="round" />
        <path d={`M 0 0 L ${Math.sin(f / 4) * 80} ${-Math.cos(f / 4) * 80}`} stroke="#E2352F" strokeWidth={7} strokeLinecap="round" />
      </g>
      {[0, 1].map((i) => <path key={i} d={`M ${200 + i * 60} ${1500 + ((f * 6 + i * 40) % 160)} q -16 26 0 40 q 16 -14 0 -40`} fill="#74C0FC" stroke={OL} strokeWidth={4} />)}
      <g transform="translate(200 1650) rotate(-40)"><rect x={-20} y={-180} width={40} height={300} rx={10} fill="#FFD43B" stroke={OL} strokeWidth={7} /><path d="M -20 120 L 0 170 L 20 120 Z" fill="#F4C28B" stroke={OL} strokeWidth={6} /></g>
    </Scene>
  ),
  13: (f, d) => (
    <Scene set="apartment" f={f} d={d} front={<FloorStuff f={f} />}>
      <Couch />
      <g>{Array.from({length: Math.min(9, 4 + Math.floor(f / 4))}).map((_, i) => <line key={i} x1={150 + (i % 5) * 30 + Math.floor(i / 5) * 190} y1={720} x2={150 + (i % 5) * 30 + Math.floor(i / 5) * 190 + (i % 5 === 4 ? -130 : 0)} y2={i % 5 === 4 ? 780 : 840} stroke={OL} strokeWidth={9} strokeLinecap="round" />)}</g>
      <T x={260} y={680} fontSize={56} fill="#E2352F">DAY 47</T>
      <g transform={`translate(560 ${1080}) rotate(-78)`}><Character {...you(12, {expr: 'bored'})} x={0} y={0} s={1.45} frame={f} still /></g>
      <path d="M 700 880 q 30 -40 0 -80 q -30 -40 0 -80" stroke="#868E96" strokeWidth={8} fill="none" opacity={0.6 + Math.sin(f / 5) * 0.3} />
    </Scene>
  ),
  14: (f, d) => (
    <Scene set="school_hallway" f={f} d={d}>
      <Character {...kidB('teen', {expr: 'excited', arms: 'raiseR'})} x={240} y={feet('teen', 1.65, 900)} s={1.65} frame={f} seed={8} />
      <Character {...kidC('teen', {expr: 'happy'})} x={860} y={feet('teen', 1.65, 900)} s={1.65} frame={f} seed={9} />
      <Character {...you(12, {expr: 'grin', arms: 'offerR'})} x={540} y={feet('teen', 1.85, 880)} s={1.85} frame={f} />
      {[0, 1, 2].map((i) => {
        const t0 = 3 + i * 5;
        if (f < t0) return null;
        const p = lerp(f, t0, t0 + 6, 0, 1), tx = [240, 860, 540][i], ty = [1100, 1100, 1250][i];
        return <g key={i} transform={`translate(${700 + (tx - 700) * p} ${1050 + (ty - 1050) * p - Math.sin(p * Math.PI) * 140}) rotate(${p * 360})`}><rect x={-70} y={-44} width={140} height={88} rx={8} fill="#FF8FB8" stroke={OL} strokeWidth={6} /><path d="M -70 -44 L 0 8 L 70 -44" fill="none" stroke={OL} strokeWidth={6} /></g>;
      })}
      <Pop f={f} delay={2} cx={540} cy={560}><Badge x={540} y={560} text="ROLLER RINK PARTY" color="#FF8FB8" s={0.85} /></Pop>
    </Scene>
  ),
  15: (f, d) => (
    <Scene set="classroom" f={f} d={d} front={<FloorStuff f={f} />}>
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 120 + i * 210;
        return (
          <g key={i}>
            <Character {...friend(i % 3, 'kid', {expr: 'excited', arms: 'raiseR'})} x={x} y={feet('kid', 1.15, 1010)} s={1.15} frame={f} seed={30 + i} />
            <Pop f={f} delay={2 + i * 3} cx={x} cy={680}><g transform={`translate(${x} 680)`}><circle r={56} fill="#40C057" stroke={OL} strokeWidth={7} /><path d="M -26 0 L -6 22 L 28 -22" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></Pop>
          </g>
        );
      })}
      <Pop f={f} delay={16} cx={540} cy={480}><Badge x={540} y={480} text="24 / 24" color="#69DB7C" /></Pop>
    </Scene>
  ),
  16: (f, d) => (
    <Scene set="snowy_hill" f={f} d={d} noFloor shakeAt={8} front={<Stamp x={540} y={1050} f={f} delay={8} />}>
      <g transform="translate(540 1250)">
        <path d="M -320 0 L 0 -420 L 320 0 Z" fill="#40C057" stroke={OL} strokeWidth={9} />
        <path d="M -70 0 L 0 -120 L 70 0 Z" fill="#1E8A47" stroke={OL} strokeWidth={7} />
        <path d="M -330 10 Q -160 -150 0 -440 Q 160 -150 330 10 Z" fill="#fff" stroke={OL} strokeWidth={8} opacity={lerp(f, 0, 10, 0.3, 0.95)} />
        <rect x={160} y={-200} width={220} height={90} rx={10} fill="#8A4B22" stroke={OL} strokeWidth={7} transform="rotate(8 270 -155)" />
        <T x={272} y={-138} fontSize={44} fill="#fff" transform="rotate(8 270 -155)">CAMP</T>
      </g>
      <Snow f={f} n={18} />
    </Scene>
  ),
  17: (f, d) => (
    <Scene set="snowy_hill" f={f} d={d} noFloor shakeAt={8} front={<Stamp x={540} y={1050} f={f} delay={8} />}>
      <g transform="translate(540 1260)">
        <path d="M 0 0 L 0 -520" stroke={OL} strokeWidth={22} /><path d="M 0 0 L 0 -520" stroke="#fff" strokeWidth={10} />
        <path d="M -330 -480 Q 0 -700 330 -480 Z" fill="#FF6B6B" stroke={OL} strokeWidth={8} />
        <path d="M -330 -480 Q -110 -560 -110 -480 Q 0 -560 110 -480 Q 110 -560 330 -480" fill="#FFD43B" stroke={OL} strokeWidth={6} />
        <rect x={-260} y={-150} width={300} height={40} rx={10} fill="#4DABF7" stroke={OL} strokeWidth={7} transform="rotate(-15 -110 -130)" />
        <path d="M -400 30 Q 0 -160 400 30 Z" fill="#fff" stroke={OL} strokeWidth={8} />
        {[-140, 120].map((x) => <path key={x} d={`M ${x} -360 l 30 50 l -60 0 Z`} fill="#A5D8FF" stroke={OL} strokeWidth={4} />)}
      </g>
      <Snow f={f} n={18} />
    </Scene>
  ),
  18: (f, d) => (
    <Scene set="roller_rink" f={f} d={d} front={<><Confetti x={540} y={700} frame={f} n={30} /><FloorStuff f={f} /></>}>
      {[0, 1, 2, 3].map((i) => {
        const x = ((f * 9 + i * 270) % 1400) - 160;
        const k = i === 1;
        return (
          <g key={i} transform={`rotate(${Math.sin(f / 4 + i) * 6} ${x} 1200)`}>
            <Character {...(k ? you(12, {expr: 'grin', arms: 'raiseR'}) : friend(i % 3, 'teen', {expr: 'excited', arms: 'raiseL'}))} x={x} y={feet('teen', 1.3, 950)} s={1.3} frame={f} seed={40 + i} />
          </g>
        );
      })}
    </Scene>
  ),
  19: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} camera="push">
      <Character {...you(17, {expr: 'grin', arms: 'raiseR', holdItem: (
        <g transform="rotate(-8)"><rect x={-120} y={-80} width={240} height={150} rx={16} fill="#E7F5FF" stroke={OL} strokeWidth={7} /><rect x={-100} y={-55} width={70} height={90} rx={8} fill={C.skinLight} stroke={OL} strokeWidth={4} /><T x={40} y={-30} fontSize={28} fill="#1C3D8C">LICENSE</T><line x1={-10} y1={10} x2={100} y2={10} stroke="#ADB5BD" strokeWidth={6} /><line x1={-10} y1={35} x2={80} y2={35} stroke="#ADB5BD" strokeWidth={6} /></g>
      )})} x={540} y={feet('teen', 2.2, 860)} s={2.2} frame={f} />
      <Sparkles x={760} y={560} frame={f} spread={140} n={5} />
    </Scene>
  ),
  20: (f, d) => (
    <Scene set="school_hallway" f={f} d={d}>
      {[[220, 0], [860, 2]].map(([x, k], i) => (
        <Character key={i} {...friend(k, 'teen', {expr: 'sad', arms: 'hold', holdItem: <g><rect x={-90} y={-60} width={180} height={110} rx={10} fill="#fff" stroke={OL} strokeWidth={6} /><T x={0} y={14} fontSize={34} fill="#E2352F">LEARNER</T></g>})} x={x} y={feet('teen', 1.6, 900)} s={1.6} frame={f} seed={50 + i} />
      ))}
      <Character {...you(17, {expr: 'smile', arms: 'thumbs'})} x={540} y={feet('teen', 1.9, 870)} s={1.9} frame={f} />
    </Scene>
  ),
  21: (f, d) => {
    const by = lerp(f, 6, 16, 900, 1080);
    return (
      <Scene set="voting" f={f} d={d} front={<><g transform="translate(760 1300)"><rect x={-170} y={-260} width={340} height={260} rx={14} fill="#fff" stroke={OL} strokeWidth={8} /><rect x={-90} y={-266} width={180} height={18} rx={9} fill={OL} /><T x={0} y={-110} fontSize={50} fill="#1C3D8C">BALLOTS</T></g><FloorStuff f={f} /></>}>
        <Character {...you(17, {expr: 'excited', arms: 'offerR'})} x={330} y={feet('teen', 1.9, 860)} s={1.9} frame={f} />
        {f < 16 && <g transform={`translate(760 ${by}) rotate(${-10 + f})`}><rect x={-60} y={-80} width={120} height={160} rx={8} fill="#FFF9DB" stroke={OL} strokeWidth={6} /><path d="M -30 -10 l 20 20 l 40 -40" stroke="#2F9E44" strokeWidth={10} fill="none" /></g>}
        <Pop f={f} delay={1} cx={330} cy={480}><Badge x={330} y={480} text="AGE 18" color="#FFD43B" /></Pop>
      </Scene>
    );
  },
  22: (f, d) => {
    const p = lerp(f, 4, d * 0.8, 0, 1);
    return (
      <Scene set="classroom" f={f} d={d} camera="push" noFloor>
        <rect x={0} y={0} width={1080} height={1920} fill="#C98F5E" />
        <Paper x={540} y={860} s={1.6} title="PERMISSION SLIP" lines={['FIELD TRIP']} />
        <path d={`M 360 1180 ${Array.from({length: 12}).map((_, i) => `q 15 ${i % 2 ? 30 : -30} 30 0`).join(' ')}`} stroke="#1C3D8C" strokeWidth={9} fill="none" strokeDasharray="900" strokeDashoffset={900 * (1 - p)} />
        <g transform={`translate(${360 + p * 360} ${1150}) rotate(-35)`}><rect x={-22} y={-260} width={44} height={260} rx={12} fill="#2F80ED" stroke={OL} strokeWidth={7} /><path d="M -22 0 L 0 40 L 22 0 Z" fill="#212529" /></g>
        <Pop f={f} delay={Math.round(d * 0.8)} cx={800} cy={480}><g transform="translate(800 480)"><circle r={80} fill="#40C057" stroke={OL} strokeWidth={8} /><path d="M -36 0 L -8 30 L 40 -30" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></Pop>
      </Scene>
    );
  },
  23: (f, d) => (
    <Scene set="school_hallway" f={f} d={d}>
      <Character {...kidC('teen', {expr: 'neutral', arms: 'hold', holdItem: <g><rect x={-80} y={-100} width={160} height={200} rx={10} fill="#fff" stroke={OL} strokeWidth={6} /></g>})} x={540} y={feet('teen', 2.1, 860)} s={2.1} frame={f} seed={51} />
      <Pop f={f} delay={2} cx={820} cy={520}><Badge x={820} y={520} text="BORN IN JULY" color="#FFE066" s={0.9} /></Pop>
      <circle cx={180} cy={520} r={70} fill="#FFD43B" stroke={OL} strokeWidth={7} />
    </Scene>
  ),
  24: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} shakeAt={5} front={<Stamp x={540} y={1500} f={f} delay={5} text="PARENT SIGNATURE" s={0.9} />}>
      <Character {...kidC('teen', {expr: 'sad', arms: 'hold', holdItem: <g><rect x={-80} y={-100} width={160} height={200} rx={10} fill="#fff" stroke={OL} strokeWidth={6} /></g>})} x={540} y={feet('teen', 2.1, 860)} s={2.1} frame={f} seed={51} />
      <path d={`M 700 640 q 40 ${-20 - Math.sin(f / 4) * 10} 80 0`} stroke="#ADB5BD" strokeWidth={10} fill="none" strokeLinecap="round" />
    </Scene>
  ),
  25: (f, d) => {
    const pin = lerp(f, 6, 18, 0, 1);
    return (
      <Scene set="dorm" f={f} d={d} front={<FloorStuff f={f} />}>
        <g transform="translate(540 700)">
          <rect x={-450} y={-110} width={900} height={220} rx={24} fill="#fff" stroke={OL} strokeWidth={8} />
          <path d="M -426 -86 Q -450 -110 -426 -110 L 426 -110 Q 450 -110 450 -86 L 450 -30 L -450 -30 Z" fill="#2F80ED" stroke={OL} strokeWidth={8} />
          <T x={0} y={-50} fontSize={44} fill="#fff">WINTER BREAK</T>
          <line x1={-380} y1={50} x2={380} y2={50} stroke={OL} strokeWidth={10} strokeLinecap="round" />
          <T x={-380} y={100} fontSize={30} fill={OL}>DEC 18</T><T x={380} y={100} fontSize={30} fill={OL}>JAN 20</T>
          <g transform={`translate(${-380 + 640 * pin} 50)`}><circle r={26} fill={C.hero} stroke={OL} strokeWidth={6} /><T x={0} y={-40} fontSize={30} fill={C.hero}>JAN 14</T></g>
        </g>
        <Character {...you(21, {expr: 'happy', arms: 'thumbs'})} x={540} y={feet('adult', 1.75, 1000)} s={1.75} frame={f} />
      </Scene>
    );
  },
  26: (f, d) => (
    <Scene set="dorm" f={f} d={d} camera="push" noFloor shakeAt={4} front={<Stamp x={540} y={900} f={f} delay={4} />}>
      <rect x={0} y={0} width={1080} height={1920} fill="#C98F5E" />
      <Paper x={540} y={900} s={1.6} rot={4} title="FINAL EXAM" lines={['Q1 ________', 'Q2 ________']} />
    </Scene>
  ),
  27: (f, d) => (
    <Scene set="dorm" f={f} d={d} camera="push" noFloor shakeAt={4} front={<Stamp x={540} y={900} f={f} delay={4} />}>
      <rect x={0} y={0} width={1080} height={1920} fill="#C98F5E" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${lerp(f, 0, d, 0, (i - 1) * 300)} ${lerp(f, 0, d, 0, -200 - i * 60)}) rotate(${f * (i - 1) * 2})`}><Paper x={540 + (i - 1) * 40} y={900 + i * 20} s={1.3} rot={(i - 1) * 8} title="ESSAY" lines={['2,000 words']} /></g>)}
    </Scene>
  ),
  28: (f, d) => (
    <Scene set="cabin" f={f} d={d} rug front={<FloorStuff f={f} />}>
      {[[180, 0], [920, 1], [380, 2]].map(([x, k], i) => (
        <Character key={i} {...friend(k, 'adult', {expr: i === 1 ? 'grin' : 'happy', arms: 'hold', holdItem: <Mug x={0} y={40} s={0.32} f={f} />})} x={x} y={feet('adult', 1.3, 960)} s={1.3} frame={f} seed={60 + i} />
      ))}
      <Character {...you(21, {expr: 'grin', arms: 'hold', holdItem: <Mug x={0} y={40} s={0.34} f={f} />})} x={640} y={feet('adult', 1.45, 940)} s={1.45} frame={f} />
      <Hearts x={540} y={700} frame={f} n={3} />
    </Scene>
  ),
  29: (f, d) => (
    <Scene set="dorm" blur f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      <Character {...you(21, {expr: 'excited'})} x={480} y={feet('adult', 2.5, 840)} s={2.5} frame={f} />
      <Pop f={f} delay={3} cx={860} cy={560}><g transform={`rotate(${f * 4} 860 560)`}><StarBadge x={860} y={560} s={1.4} /></g></Pop>
    </Scene>
  ),
  30: (f, d) => (
    <Scene set="soccer" f={f} d={d}>
      <g transform="translate(540 600)">
        <rect x={-470} y={-70} width={940} height={140} rx={20} fill="#fff" stroke={OL} strokeWidth={8} />
        {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map((m, i) => <T key={i} x={-410 + i * 74.5} y={22} fontSize={50} fill={i === 0 ? '#E2352F' : OL}>{m}</T>)}
        <Pop f={f} delay={6} cx={-410} cy={-120}><g><line x1={-410} y1={-70} x2={-410} y2={-230} stroke={OL} strokeWidth={8} /><path d="M -410 -230 L -250 -200 L -410 -170 Z" fill="#E2352F" stroke={OL} strokeWidth={6} /><T x={-300} y={-250} fontSize={40} fill="#E2352F">CUTOFF: JAN 1</T></g></Pop>
      </g>
      <g transform={`translate(${540 + Math.sin(f / 6) * 200} ${1150 - Math.abs(Math.sin(f / 5)) * 120}) rotate(${f * 12})`}>
        <circle r={70} fill="#fff" stroke={OL} strokeWidth={8} />
        <path d="M 0 -26 L 25 -8 L 15 22 L -15 22 L -25 -8 Z" fill={OL} />
      </g>
    </Scene>
  ),
  31: (f, d) => {
    const vals = [0.95, 0.62, 0.42, 0.25];
    return (
      <Scene set="infographic" f={f} d={d} hud={<FindingBox finding="BORN IN THE 3 MONTHS AFTER THE CUTOFF: 37–43% OF ACADEMY PICKS" citation="Relative age effect in football academies (PLOS One, 2025)" f={f} />}>
        <rect x={130} y={640} width={820} height={500} rx={24} fill="#fff" stroke={OL} strokeWidth={8} />
        <T x={540} y={1180} fontSize={30} fill="#4A4560">With a Jan 1 cutoff, months 1–3 = January–March</T>
        {vals.map((v, i) => {
          const h = v * 330 * lerp(f, i * 3, i * 3 + 10, 0, 1);
          return <g key={i}><rect x={200 + i * 190} y={1040 - h} width={130} height={h} rx={12} fill={i === 0 ? '#FFD43B' : '#74C0FC'} stroke={OL} strokeWidth={7} /><T x={265 + i * 190} y={1100} fontSize={34} fill={i === 0 ? '#E2352F' : OL}>{['MONTH 1–3', '4–6', '7–9', '10–12'][i]}</T></g>;
        })}
        <Pop f={f} delay={14} cx={265} cy={660}><g transform="translate(265 660)"><path d="M 0 -40 L 12 -12 L 42 -10 L 18 10 L 26 40 L 0 22 L -26 40 L -18 10 L -42 -10 L -12 -12 Z" fill="#FFD43B" stroke={OL} strokeWidth={5} /></g></Pop>
      </Scene>
    );
  },
  32: (f, d) => (
    <Scene set="soccer" f={f} d={d}>
      <g transform="translate(140 1290)"><rect x={-30} y={-760} width={60} height={760} fill="#FFD43B" stroke={OL} strokeWidth={7} />{Array.from({length: 15}).map((_, i) => <line key={i} x1={-30} y1={-i * 50} x2={i % 2 ? 0 : 10} y2={-i * 50} stroke={OL} strokeWidth={5} />)}</g>
      <Character {...you(9, {expr: 'grin', arms: 'thumbs'})} x={430} y={feet('kid', 1.75, 830)} s={1.75} frame={f} />
      <Character {...kidB('kid', {expr: 'surprised'})} x={800} y={feet('kid', 1.45, 900)} s={1.45} frame={f} seed={70} />
      <Pop f={f} delay={4} cx={430} cy={430}><Badge x={430} y={430} text="+11 MONTHS" color="#69DB7C" /></Pop>
    </Scene>
  ),
  33: (f, d) => {
    const run = (x0: number, sp: number) => (x0 + f * sp) % 1300 - 150;
    return (
      <Scene set="soccer" f={f} d={d} front={<FloorStuff f={f} />}>
        <g transform={`translate(${run(300, 14)} 0)`}>
          <Character {...you(9, {expr: 'excited', arms: 'raiseR', holdItem: <g><line x1={0} y1={0} x2={0} y2={-200} stroke={OL} strokeWidth={8} /><path d="M 0 -200 L 160 -170 L 0 -140 Z" fill="#FFD43B" stroke={OL} strokeWidth={6} /></g>})} x={0} y={feet('kid', 1.5, 900) + Math.abs(Math.sin(f / 2)) * -20} s={1.5} frame={f} />
        </g>
        {[0, 1].map((i) => <g key={i} transform={`translate(${run(0, 10) - 120 - i * 220} 0)`}><Character {...friend(i, 'kid', {expr: 'worried'})} x={0} y={feet('kid', 1.35, 940) + Math.abs(Math.sin(f / 2 + i)) * -16} s={1.35} frame={f} seed={80 + i} /></g>)}
        <Pop f={f} delay={2} cx={540} cy={460}><Badge x={540} y={460} text="HEAD START" color="#FFD43B" /></Pop>
      </Scene>
    );
  },
  34: (f, d) => (
    <Scene set="office_gray" f={f} d={d}>
      {[[200, 0], [880, 2]].map(([x, k], i) => (
        <g key={i}>
          <Character {...friend(k, 'adult', {expr: 'sad', top: '#868E96'})} x={x} y={feet('adult', 1.5, 920)} s={1.5} frame={f} seed={90 + i} />
          <g transform={`translate(${x} ${470 + Math.sin(f / 6 + i) * 8})`}>
            <path d="M -110 0 a 60 60 0 0 1 60 -60 a 70 70 0 0 1 120 10 a 50 50 0 0 1 40 50 Z" fill="#868E96" stroke={OL} strokeWidth={7} />
            {[0, 1, 2].map((j) => <line key={j} x1={-60 + j * 50} y1={20 + ((f * 6 + j * 30) % 80)} x2={-66 + j * 50} y2={44 + ((f * 6 + j * 30) % 80)} stroke="#4DABF7" strokeWidth={8} strokeLinecap="round" />)}
          </g>
        </g>
      ))}
      <Character {...you(26, {expr: 'smile'})} x={540} y={feet('adult', 1.7, 880)} s={1.7} frame={f} />
    </Scene>
  ),
  35: (f, d) => (
    <Scene set="office_gray" f={f} d={d} camera="push">
      <MonthGrid x={150} y={420} w={780} month={0} marks={false} gray={1} />
      {Array.from({length: 5}).map((_, i) => <path key={i} d={`M ${((f * 22 + i * 260) % 1400) - 200} ${1000 + i * 60} q 60 -20 120 0 t 120 0`} stroke="#ADB5BD" strokeWidth={8} fill="none" strokeLinecap="round" />)}
    </Scene>
  ),
  36: (f, d) => (
    <Scene set="apartment" blur f={f} d={d} camera="push" front={<FloorStuff f={f} />}>
      <Character {...you(26, {expr: 'wink', arms: 'thumbs'})} x={540} y={feet('adult', 2.5, 840)} s={2.5} frame={f} />
      <Sparkles x={540} y={700} frame={f} spread={300} n={6} />
    </Scene>
  ),
  37: (f, d) => (
    <Scene set="office_gray" f={f} d={d} camera="push">
      <MonthGrid x={150} y={420} w={780} month={0} marks={false} bday={BDAY} gray={1} glow={lerp(f, 4, d, 0, 8)} />
      <Sparkles x={540} y={760} frame={f} spread={260} n={6} />
    </Scene>
  ),
  38: (f, d) => Party(f, d, 'arrive'),
  39: (f, d) => Party(f, d, 'loop'),
};

export {popScale, Drop, Balloons};

// ------------------------------------------------------------------ merged shots (longer takes, closer to the reference's pacing)
// key = first shot id; the second shot's line plays inside the same take, starting at frame `split`.
export const MERGES: Record<number, number> = {11: 12, 16: 17, 19: 20, 23: 24, 26: 27, 34: 35};
type M = (f: number, d: number, split: number) => React.ReactNode;
export const MERGED: Record<number, M> = {
  11: (f, d, split) => (
    <Scene set="classroom" f={f} d={d} camera="push" shakeAt={split + 4} front={<><rect x={250} y={1300} width={580} height={40} rx={8} fill="#C98F5E" stroke={OL} strokeWidth={7} /><FloorStuff f={f} /></>}
      hud={null}>
      <Character {...kidA('kid', {expr: f < split ? 'neutral' : 'worried', arms: 'hold'})} x={540} y={feet('kid', 2.1, 880)} s={2.1} frame={f} seed={7} />
      <Pop f={f} delay={3} cx={820} cy={560}><Badge x={820} y={560} text="BORN IN MAY" color="#FFDEEB" s={0.85} /></Pop>
      {f >= split && [0, 1].map((i) => <path key={i} d={`M ${400 + i * 300} ${700 + ((f * 5 + i * 40) % 120)} q -14 24 0 36 q 14 -12 0 -36`} fill="#74C0FC" stroke={OL} strokeWidth={4} />)}
      <Pop f={f} delay={split} cx={300} cy={1000}><Paper x={300} y={980} s={0.75} rot={-6} title="MATH TEST" lines={['7 x 8 = ?']} /></Pop>
      <Pop f={f} delay={split + 3} cx={860} cy={1000}><g transform={`translate(860 1000) rotate(${Math.sin(f / 2) * 5})`}><circle r={95} fill="#fff" stroke={OL} strokeWidth={9} /><path d="M 0 0 L 0 -60" stroke={OL} strokeWidth={9} strokeLinecap="round" /><path d={`M 0 0 L ${Math.sin(f / 4) * 70} ${-Math.cos(f / 4) * 70}`} stroke="#E2352F" strokeWidth={6} strokeLinecap="round" /></g></Pop>
    </Scene>
  ),
  16: (f, d, split) => (
    <Scene set="snowy_hill" f={f} d={d} noFloor shakeAt={split + 8} front={<><Stamp x={300} y={1080} f={f} delay={8} s={0.7} /><Stamp x={790} y={1080} f={f} delay={split + 8} s={0.7} /></>}>
      <g transform="translate(300 1300) scale(0.7)">
        <path d="M -320 0 L 0 -420 L 320 0 Z" fill="#40C057" stroke={OL} strokeWidth={9} />
        <path d="M -70 0 L 0 -120 L 70 0 Z" fill="#1E8A47" stroke={OL} strokeWidth={7} />
        <path d="M -330 10 Q -160 -150 0 -440 Q 160 -150 330 10 Z" fill="#fff" stroke={OL} strokeWidth={8} opacity={0.9} />
        <rect x={-110} y={-640} width={220} height={90} rx={10} fill="#8A4B22" stroke={OL} strokeWidth={7} />
        <T x={0} y={-578} fontSize={50} fill="#fff">CAMP</T>
      </g>
      <Pop f={f} delay={split} cx={790} cy={1100}>
        <g transform="translate(790 1300) scale(0.7)">
          <path d="M 0 0 L 0 -520" stroke={OL} strokeWidth={22} /><path d="M 0 0 L 0 -520" stroke="#fff" strokeWidth={10} />
          <path d="M -330 -480 Q 0 -700 330 -480 Z" fill="#FF6B6B" stroke={OL} strokeWidth={8} />
          <path d="M -330 -480 Q -110 -560 -110 -480 Q 0 -560 110 -480 Q 110 -560 330 -480" fill="#FFD43B" stroke={OL} strokeWidth={6} />
          <path d="M -400 30 Q 0 -160 400 30 Z" fill="#fff" stroke={OL} strokeWidth={8} />
          <rect x={-110} y={-760} width={220} height={90} rx={10} fill="#4DABF7" stroke={OL} strokeWidth={7} />
          <T x={0} y={-698} fontSize={50} fill="#fff">BEACH</T>
        </g>
      </Pop>
      <Snow f={f} n={22} />
    </Scene>
  ),
  19: (f, d, split) => (
    <Scene set="school_hallway" f={f} d={d} camera="pull">
      {[[200, 0, -700], [880, 2, 700]].map(([x, k, from], i) => (
        <Slide key={i} f={f} from={from} delay={split} dur={8}>
          <Character {...friend(k, 'teen', {expr: 'sad', arms: 'hold', holdItem: <g><rect x={-90} y={-60} width={180} height={110} rx={10} fill="#fff" stroke={OL} strokeWidth={6} /><T x={0} y={14} fontSize={34} fill="#E2352F">LEARNER</T></g>})} x={x} y={feet('teen', 1.55, 920)} s={1.55} frame={f} seed={50 + i} />
        </Slide>
      ))}
      <Character {...you(17, {expr: 'grin', arms: 'raiseR', holdItem: (
        <g transform="rotate(-8)"><rect x={-120} y={-80} width={240} height={150} rx={16} fill="#E7F5FF" stroke={OL} strokeWidth={7} /><rect x={-100} y={-55} width={70} height={90} rx={8} fill={C.skinLight} stroke={OL} strokeWidth={4} /><T x={40} y={-30} fontSize={28} fill="#1C3D8C">LICENSE</T><line x1={-10} y1={10} x2={100} y2={10} stroke="#ADB5BD" strokeWidth={6} /><line x1={-10} y1={35} x2={80} y2={35} stroke="#ADB5BD" strokeWidth={6} /></g>
      )})} x={540} y={feet('teen', 2.0, 860)} s={2.0} frame={f} />
      <Sparkles x={760} y={560} frame={f} spread={140} n={5} />
    </Scene>
  ),
  23: (f, d, split) => (
    <Scene set="school_hallway" f={f} d={d} camera="push" shakeAt={split + 5} front={<Stamp x={540} y={1500} f={f} delay={split + 5} text="PARENT SIGNATURE" s={0.9} />}>
      <Character {...kidC('teen', {expr: f < split ? 'neutral' : 'sad', arms: 'hold', holdItem: <g><rect x={-80} y={-100} width={160} height={200} rx={10} fill="#fff" stroke={OL} strokeWidth={6} /></g>})} x={540} y={feet('teen', 2.1, 860)} s={2.1} frame={f} seed={51} />
      <Pop f={f} delay={2} cx={820} cy={520}><Badge x={820} y={520} text="BORN IN JULY" color="#FFE066" s={0.9} /></Pop>
      <circle cx={180} cy={520} r={70} fill="#FFD43B" stroke={OL} strokeWidth={7} />
    </Scene>
  ),
  26: (f, d, split) => (
    <Scene set="dorm" f={f} d={d} camera="push" noFloor shakeAt={4} front={<><Stamp x={300} y={880} f={f} delay={4} s={0.8} /><Stamp x={780} y={880} f={f} delay={split + 4} s={0.8} /></>}>
      <rect x={0} y={0} width={1080} height={1920} fill="#C98F5E" />
      {Array.from({length: 8}).map((_, i) => <line key={i} x1={0} y1={i * 260} x2={1080} y2={i * 260} stroke="#A9763F" strokeWidth={6} />)}
      <Paper x={300} y={880} s={1.05} rot={-5} title="FINAL EXAM" lines={['Q1 ____', 'Q2 ____']} />
      {[0, 1, 2].map((i) => {
        const fly = f > split + 6 ? (f - split - 6) : 0;
        return <g key={i} transform={`translate(${fly * (i - 1) * 9} ${-fly * (6 + i * 3)}) rotate(${fly * (i - 1) * 3} 780 900)`}><Paper x={780 + (i - 1) * 30} y={880 + i * 20} s={0.95} rot={(i - 1) * 8} title="ESSAY" lines={['2,000 words']} /></g>;
      })}
    </Scene>
  ),
  34: (f, d, split) => (
    <Scene set="office_gray" f={f} d={d}>
      {[[200, 0], [880, 2]].map(([x, k], i) => (
        <g key={i}>
          <Character {...friend(k, 'adult', {expr: 'sad', top: '#868E96'})} x={x} y={feet('adult', 1.5, 980)} s={1.5} frame={f} seed={90 + i} />
          <g transform={`translate(${x} ${560 + Math.sin(f / 6 + i) * 8})`}>
            <path d="M -110 0 a 60 60 0 0 1 60 -60 a 70 70 0 0 1 120 10 a 50 50 0 0 1 40 50 Z" fill="#868E96" stroke={OL} strokeWidth={7} />
            {[0, 1, 2].map((j) => <line key={j} x1={-60 + j * 50} y1={20 + ((f * 6 + j * 30) % 80)} x2={-66 + j * 50} y2={44 + ((f * 6 + j * 30) % 80)} stroke="#4DABF7" strokeWidth={8} strokeLinecap="round" />)}
          </g>
        </g>
      ))}
      <Character {...you(26, {expr: 'smile'})} x={540} y={feet('adult', 1.7, 960)} s={1.7} frame={f} />
      <Drop f={f} delay={split} from={-700}><MonthGrid x={290} y={330} w={500} month={0} marks={false} gray={1} /></Drop>
      {f > split && Array.from({length: 4}).map((_, i) => <path key={i} d={`M ${((f * 22 + i * 300) % 1400) - 200} ${880 + i * 50} q 60 -20 120 0 t 120 0`} stroke="#ADB5BD" strokeWidth={8} fill="none" strokeLinecap="round" />)}
    </Scene>
  ),
};
// first shot of each new age / section: soft fade like medreveal's age jumps
export const FADE_INTO = new Set([7, 13, 19, 21, 25, 30, 34, 38]);
