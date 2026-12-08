import React from 'react';
import {interpolate, Easing} from 'remotion';
import {Scene, Pop, Slide, Drop, Float, feet} from './Scene';
import {Character, Newborn, you, mom, dad, bestFriend, sibling, grandma, uncle, kidA, kidC, CharProps} from '../../../shared/cast';
import {Sparkles, Hearts, Confetti, Phone, Tumbleweed, Balloons} from '../art/Props';
import {Window} from '../art/Sets';
import {popScale} from '../components/Overlays';
import {C} from '../theme';

type R = (f: number, d: number) => React.ReactNode;
type P = Omit<CharProps, 'x' | 'y'>;
const OL = C.outline;
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: Easing.inOut(Easing.quad)});
const T = (props: React.SVGProps<SVGTextElement> & {children: React.ReactNode}) => <text fontFamily="Nunito" fontWeight={900} textAnchor="middle" {...props} />;

// ------------------------------------------------------------------ extra cast for this video
const nurse = (extra: Partial<P> = {}): P => ({age: 'adult', skin: C.skinBrown, hair: 'bun', hairColor: C.hairDark, top: '#38D9A9', bottom: '#20C997', ...extra});
const bouncer = (extra: Partial<P> = {}): P => uncle({top: '#25262B', bottom: '#25262B', hair: 'bald', beard: C.hairDark, ...extra});

// ------------------------------------------------------------------ props
const Stamp: React.FC<{x: number; y: number; f: number; delay?: number; text: string; color?: string; s?: number; w?: number}> = ({x, y, f, delay = 0, text, color = '#E2352F', s = 1, w = 460}) => {
  if (f < delay) return null;
  const k = interpolate(f - delay, [0, 4, 7], [2.2, 0.9, 1], clamp) * s;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(-12)`} opacity={interpolate(f - delay, [0, 2], [0, 1], clamp)}>
      <rect x={-w / 2} y={-60} width={w} height={120} rx={14} fill="#fff" fillOpacity={0.6} stroke={color} strokeWidth={12} />
      <T x={0} y={24} fontSize={64} fill={color}>{text}</T>
    </g>
  );
};
const Firework: React.FC<{x: number; y: number; f: number; delay?: number; color: string; r?: number}> = ({x, y, f, delay = 0, color, r = 90}) => {
  const t = ((f - delay) % 40 + 40) % 40;
  const k = interpolate(t, [0, 14], [0.1, 1], {...clamp, easing: Easing.out(Easing.quad)});
  const o = interpolate(t, [10, 34], [1, 0], clamp);
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * r * k * 0.35} y1={Math.sin(a) * r * k * 0.35} x2={Math.cos(a) * r * k} y2={Math.sin(a) * r * k} stroke={color} strokeWidth={9} strokeLinecap="round" />;
      })}
      <circle r={10 * k} fill="#fff" />
    </g>
  );
};
const NightSky: React.FC<{f: number; y?: number; h?: number}> = ({f, y = 0, h = 900}) => (
  <g>
    <rect x={-100} y={y - 100} width={1280} height={h + 100} fill="#1E2A6B" />
    {Array.from({length: 24}).map((_, i) => <circle key={i} cx={(i * 173) % 1080} cy={y + ((i * 97) % h)} r={3 + (i % 3)} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin((f + i * 9) / 12))} />)}
    {[[220, 220, '#FF6B9A', 0], [800, 180, '#FFD43B', 13], [520, 330, '#74C0FC', 26], [900, 420, '#B197FC', 8], [160, 480, '#69DB7C', 20]].map(([x, yy, c, dl], i) => (
      <Firework key={i} x={x as number} y={y + (yy as number)} f={f} delay={dl as number} color={c as string} />
    ))}
    {/* skyline */}
    {[[0, 160, 120], [120, 220, 140], [260, 140, 110], [370, 260, 150], [520, 180, 120], [640, 240, 160], [800, 150, 110], [910, 210, 170]].map(([x, hh, w], i) => (
      <g key={i}>
        <rect x={x} y={y + h - hh} width={w} height={hh} fill="#2B3A8C" stroke={OL} strokeWidth={5} />
        {Array.from({length: 4}).map((_, k) => <rect key={k} x={x + 18 + (k % 2) * (w / 2 - 6)} y={y + h - hh + 24 + Math.floor(k / 2) * 52} width={26} height={30} fill="#FFD43B" opacity={(i + k) % 3 ? 1 : 0.35} />)}
      </g>
    ))}
  </g>
);
const BigClock: React.FC<{x: number; y: number; r: number; min: number; f?: number}> = ({x, y, r, min, f = 0}) => {
  const ma = (min / 60) * 360, ha = (min / 60) * 30;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 16} fill="#7133F0" stroke={OL} strokeWidth={9} />
      <circle r={r} fill="#fff" stroke={OL} strokeWidth={7} />
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.sin(a) * r * 0.82} y1={-Math.cos(a) * r * 0.82} x2={Math.sin(a) * r * 0.93} y2={-Math.cos(a) * r * 0.93} stroke={OL} strokeWidth={i % 3 ? 6 : 12} strokeLinecap="round" />;
      })}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={OL} strokeWidth={16} strokeLinecap="round" transform={`rotate(${ha})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke={OL} strokeWidth={11} strokeLinecap="round" transform={`rotate(${ma})`} />
      <line x1={0} y1={r * 0.12} x2={0} y2={-r * 0.82} stroke="#E2352F" strokeWidth={5} strokeLinecap="round" transform={`rotate(${(f * 6) % 360})`} />
      <circle r={14} fill={OL} />
    </g>
  );
};
const PartyHorn: React.FC<{x: number; y: number; f: number; rot?: number; s?: number}> = ({x, y, f, rot = 0, s = 1}) => {
  const ext = 0.4 + 0.6 * Math.abs(Math.sin(f / 5));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M 0 -14 L 60 -24 L 60 24 L 0 14 Z" fill="#FFD43B" stroke={OL} strokeWidth={5} />
      <path d={`M 60 0 l ${120 * ext} 0`} stroke="#FF6B9A" strokeWidth={26} strokeLinecap="round" />
      <path d={`M 60 0 l ${120 * ext} 0`} stroke="#fff" strokeWidth={6} strokeDasharray="10 14" />
    </g>
  );
};
const TaxForm: React.FC<{x: number; y: number; s?: number; f: number; stampAt: number}> = ({x, y, s = 1, f, stampAt}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-280} y={-370} width={560} height={740} rx={18} fill="#fff" stroke={OL} strokeWidth={9} />
    <rect x={-280} y={-370} width={560} height={150} rx={18} fill="#2B8A3E" stroke={OL} strokeWidth={9} />
    <T x={0} y={-290} fontSize={58} fill="#fff">TAX RETURN</T>
    <T x={0} y={-240} fontSize={34} fill="#D3F9D8">LAST YEAR</T>
    <T x={0} y={-140} fontSize={36} fill={OL}>CHILD TAX CREDIT</T>
    <rect x={-210} y={-110} width={420} height={110} rx={14} fill="#EBFBEE" stroke={OL} strokeWidth={6} />
    <T x={0} y={-35} fontSize={80} fill="#2B8A3E">$$$</T>
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-210} y1={70 + i * 60} x2={210} y2={70 + i * 60} stroke="#CED4DA" strokeWidth={8} strokeLinecap="round" />)}
    <Stamp x={0} y={-50} f={f} delay={stampAt} text="TOO LATE" s={1.05} />
  </g>
);
const Storefront: React.FC<{x: number; w: number; name: string; color: string; f: number; delay: number}> = ({x, w, name, color, f, delay}) => (
  <g>
    <rect x={x} y={520} width={w} height={660} fill={color} stroke={OL} strokeWidth={8} />
    <rect x={x + 20} y={560} width={w - 40} height={90} rx={12} fill="#fff" stroke={OL} strokeWidth={6} />
    <T x={x + w / 2} y={622} fontSize={w > 330 ? 54 : 46} fill={OL}>{name}</T>
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${x + (i * w) / 6} 670 l ${w / 6} 0 l 0 60 q ${-w / 12} 34 ${-w / 6} 0 Z`} fill={i % 2 ? '#fff' : '#E2352F'} stroke={OL} strokeWidth={5} />)}
    <rect x={x + 30} y={790} width={w - 60} height={300} rx={10} fill="#4C5A7A" stroke={OL} strokeWidth={7} />
    <rect x={x + 30} y={1090} width={w - 60} height={90} fill="#343A40" stroke={OL} strokeWidth={6} />
    <Pop f={f} delay={delay} cx={x + w / 2} cy={900}>
      <g transform={`translate(${x + w / 2} 900) rotate(${-5 + Math.sin((f + x) / 10) * 3})`}>
        <line x1={-40} y1={-110} x2={0} y2={-150} stroke={OL} strokeWidth={5} /><line x1={40} y1={-110} x2={0} y2={-150} stroke={OL} strokeWidth={5} />
        <rect x={-120} y={-110} width={240} height={190} rx={12} fill="#E2352F" stroke={OL} strokeWidth={7} />
        <T x={0} y={-40} fontSize={52} fill="#fff">CLOSED</T>
        <T x={0} y={8} fontSize={26} fill="#fff">FOR</T>
        <T x={0} y={50} fontSize={30} fill="#fff">NEW YEAR&apos;S</T>
      </g>
    </Pop>
  </g>
);
const Muffin: React.FC<{x: number; y: number; s?: number; f: number; candles?: number}> = ({x, y, s = 1, f, candles = 7}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={130} ry={20} fill="#fff" stroke={OL} strokeWidth={6} />
    <path d="M -80 0 L -95 -110 L 95 -110 L 80 0 Z" fill="#74C0FC" stroke={OL} strokeWidth={6} />
    {[-60, -20, 20, 60].map((lx) => <line key={lx} x1={lx * 0.95} y1={-105} x2={lx * 0.85} y2={-5} stroke="#4DABF7" strokeWidth={5} />)}
    <path d="M -115 -110 Q -120 -200 0 -205 Q 120 -200 115 -110 Z" fill="#E8B07A" stroke={OL} strokeWidth={6} />
    {[[-60, -150], [-10, -175], [45, -145], [70, -125], [-80, -125], [15, -130]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={11} fill="#3B4CCA" stroke={OL} strokeWidth={3} />)}
    {Array.from({length: candles}).map((_, i) => {
      const cx = (i - (candles - 1) / 2) * 26;
      const cy = -200 + Math.abs(i - (candles - 1) / 2) * 6;
      return (
        <g key={i}>
          <rect x={cx - 6} y={cy - 60} width={12} height={60} rx={4} fill={['#FF8FB8', '#FFD43B', '#69DB7C', '#B197FC'][i % 4]} stroke={OL} strokeWidth={3} />
          <path d={`M ${cx} ${cy - 92} q 11 15 0 26 q -11 -11 0 -26`} fill="#FFA94D" stroke={OL} strokeWidth={3} transform={`rotate(${Math.sin(f / 3 + i) * 7} ${cx} ${cy - 66})`} />
        </g>
      );
    })}
  </g>
);
const Thought: React.FC<{x: number; y: number; f: number; s?: number; children: React.ReactNode}> = ({x, y, f, s = 1, children}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 10) * 6}) scale(${s})`}>
    <circle cx={-170} cy={230} r={18} fill="#fff" stroke={OL} strokeWidth={6} /><circle cx={-130} cy={180} r={28} fill="#fff" stroke={OL} strokeWidth={6} />
    <rect x={-230} y={-170} width={460} height={330} rx={160} fill="#fff" stroke={OL} strokeWidth={8} />
    {children}
  </g>
);
const BakeryCake: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={150} ry={22} fill="#fff" stroke={OL} strokeWidth={6} />
    <rect x={-120} y={-80} width={240} height={90} rx={14} fill="#FF8FB8" stroke={OL} strokeWidth={6} />
    <rect x={-90} y={-160} width={180} height={84} rx={14} fill="#FFC9DE" stroke={OL} strokeWidth={6} />
    <path d="M -120 -60 q 20 24 40 0 q 20 24 40 0 q 20 24 40 0 q 20 24 40 0 q 20 24 40 0 q 20 24 40 0" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
    <circle cx={0} cy={-180} r={22} fill="#E2352F" stroke={OL} strokeWidth={5} />
    <Sparkles x={0} y={-100} frame={f} spread={170} n={4} />
  </g>
);
type Msg = {text: string; me?: boolean; at: number; who?: string};
const Chat: React.FC<{f: number; title: string; msgs: Msg[]; color?: string}> = ({f, title, msgs, color = '#7133F0'}) => (
  <g fontFamily="Nunito" fontWeight={900}>
    <rect x={-170} y={-330} width={340} height={92} fill={color} />
    <text x={0} y={-272} fontSize={30} textAnchor="middle" fill="#fff">{title}</text>
    {msgs.map((m, i) => {
      if (f < m.at) return null;
      const lines = m.text.split('\n');
      const h = 30 + lines.length * 34;
      const y = -210 + msgs.slice(0, i).reduce((a, mm) => a + 30 + mm.text.split('\n').length * 34 + (mm.who ? 26 : 0) + 18, 0);
      const s = popScale(f, m.at, 6) || 1;
      const x = m.me ? 150 - 250 : -150;
      return (
        <g key={i} transform={`translate(${x + 125} ${y + h / 2}) scale(${s}) translate(${-x - 125} ${-y - h / 2})`}>
          {m.who && <text x={x + 6} y={y + 18} fontSize={20} fill="#868E96">{m.who}</text>}
          <rect x={x} y={y + (m.who ? 26 : 0)} width={250} height={h} rx={22} fill={m.me ? color : '#E9ECEF'} />
          {lines.map((l, k) => <text key={k} x={x + 18} y={y + (m.who ? 26 : 0) + 46 + k * 34} fontSize={26} fill={m.me ? '#fff' : OL}>{l}</text>)}
        </g>
      );
    })}
  </g>
);
const Hands: React.FC<{skin?: string; sleeve?: string; y?: number}> = ({skin = '#E8B48A', sleeve = '#7133F0', y = 0}) => (
  <g transform={`translate(0 ${y})`}>
    {[-1, 1].map((k) => (
      <g key={k}>
        <path d={`M ${540 + k * 330} 1950 Q ${540 + k * 300} 1500 ${540 + k * 250} 1320`} stroke={OL} strokeWidth={118} fill="none" strokeLinecap="round" />
        <path d={`M ${540 + k * 330} 1950 Q ${540 + k * 300} 1500 ${540 + k * 250} 1320`} stroke={sleeve} strokeWidth={100} fill="none" strokeLinecap="round" />
        <circle cx={540 + k * 245} cy={1290} r={62} fill={skin} stroke={OL} strokeWidth={8} />
      </g>
    ))}
  </g>
);
const TV: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-170} width={520} height={330} rx={22} fill="#25262B" stroke={OL} strokeWidth={8} />
    <clipPath id="tvclip"><rect x={-236} y={-148} width={472} height={286} rx={12} /></clipPath>
    <g clipPath="url(#tvclip)">
      <rect x={-236} y={-148} width={472} height={286} fill="#8FD3FF" />
      <rect x={-236} y={60} width={472} height={80} fill="#868E96" />
      <g transform={`translate(${((f * 4) % 700) - 350} 40)`}>
        <rect x={-110} y={-40} width={220} height={60} rx={14} fill="#FF6B9A" stroke={OL} strokeWidth={5} />
        <circle cx={-50} cy={-70} r={40} fill="#FFD43B" stroke={OL} strokeWidth={5} /><circle cx={30} cy={-80} r={50} fill="#69DB7C" stroke={OL} strokeWidth={5} />
        <circle cx={-70} cy={26} r={16} fill={OL} /><circle cx={70} cy={26} r={16} fill={OL} />
      </g>
      <rect x={-236} y={-148} width={110} height={40} fill="#E2352F" /><T x={-181} y={-118} fontSize={24} fill="#fff">REPLAY</T>
    </g>
    <rect x={-60} y={160} width={120} height={50} fill="#495057" stroke={OL} strokeWidth={6} />
  </g>
);
const IDCard: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-250} y={-150} width={500} height={300} rx={26} fill="#E7F5FF" stroke={OL} strokeWidth={8} />
    <rect x={-250} y={-150} width={500} height={70} rx={26} fill="#1C7ED6" stroke={OL} strokeWidth={8} />
    <T x={0} y={-100} fontSize={36} fill="#fff">DRIVER LICENSE</T>
    <rect x={-220} y={-56} width={150} height={180} rx={14} fill="#D0BFFF" stroke={OL} strokeWidth={5} />
    <circle cx={-145} cy={20} r={44} fill="#E8B48A" stroke={OL} strokeWidth={5} />
    <circle cx={-185} cy={-26} r={20} fill="#4A2A1A" /><circle cx={-105} cy={-26} r={20} fill="#4A2A1A" />
    <path d="M -205 124 q 60 -70 120 0" fill="#7133F0" stroke={OL} strokeWidth={5} />
    <text x={-40} y={-10} fontFamily="Nunito" fontWeight={900} fontSize={26} fill="#868E96">DOB</text>
    <text x={-40} y={46} fontFamily="Nunito" fontWeight={900} fontSize={60} fill="#E2352F">01/01</text>
    <line x1={-40} y1={90} x2={210} y2={90} stroke="#ADB5BD" strokeWidth={8} strokeLinecap="round" />
  </g>
);
const ClubDoor: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={1390} fill="#3B2667" />
    {Array.from({length: 14}).map((_, r) => Array.from({length: 8}).map((__, c) => <rect key={`${r}${c}`} x={c * 140 + (r % 2) * 70 - 70} y={r * 70} width={136} height={66} fill="#47307A" />))}
    <rect x={330} y={420} width={420} height={770} rx={20} fill="#25262B" stroke={OL} strokeWidth={9} />
    <rect x={250} y={230} width={580} height={130} rx={24} fill="#25262B" stroke={OL} strokeWidth={8} />
    <T x={540} y={322} fontSize={80} fill="#F783AC" opacity={0.75 + 0.25 * Math.abs(Math.sin(f / 4))} stroke="#FFDEEB" strokeWidth={2}>CLUB 01</T>
    <rect x={-200} y={1180} width={1480} height={800} fill="#2C2E33" />
    {[150, 930].map((x) => <g key={x}><rect x={x - 12} y={980} width={24} height={210} fill="#FAB005" stroke={OL} strokeWidth={5} /><circle cx={x} cy={975} r={22} fill="#FAB005" stroke={OL} strokeWidth={5} /></g>)}
    <path d="M 150 1010 Q 540 1110 930 1010" stroke="#C92A2A" strokeWidth={18} fill="none" />
  </g>
);
const SignUp: React.FC<{f: number}> = ({f}) => (
  <g fontFamily="Nunito" fontWeight={900}>
    <rect x={-170} y={-330} width={340} height={92} fill="#1C7ED6" />
    <text x={0} y={-272} fontSize={32} textAnchor="middle" fill="#fff">SIGN UP</text>
    <text x={-140} y={-190} fontSize={22} fill="#868E96">NAME</text>
    <rect x={-140} y={-176} width={280} height={54} rx={10} fill="#fff" stroke="#CED4DA" strokeWidth={3} />
    <text x={-124} y={-140} fontSize={26} fill={OL}>Me</text>
    <text x={-140} y={-90} fontSize={22} fill="#868E96">BIRTHDAY</text>
    <rect x={-140} y={-76} width={280} height={54} rx={10} fill="#fff" stroke="#E2352F" strokeWidth={4} />
    <text x={-124} y={-40} fontSize={28} fill={OL}>01 / 01</text>
    {f > 10 && (
      <g transform={`translate(0 90) scale(${popScale(f, 10, 6) || 1})`}>
        <rect x={-150} y={-70} width={300} height={170} rx={16} fill="#FFF5F5" stroke="#E2352F" strokeWidth={5} />
        <text x={0} y={-30} fontSize={24} textAnchor="middle" fill="#E2352F">⚠ BOT DETECTED?</text>
        <g transform={`translate(0 40) rotate(${Math.sin(f / 3) * 6})`}>
          <rect x={-46} y={-40} width={92} height={74} rx={14} fill="#ADB5BD" stroke={OL} strokeWidth={5} />
          <circle cx={-18} cy={-6} r={10} fill="#E2352F" /><circle cx={18} cy={-6} r={10} fill="#E2352F" />
          <rect x={-20} y={14} width={40} height={8} rx={4} fill={OL} />
          <line x1={0} y1={-40} x2={0} y2={-62} stroke={OL} strokeWidth={5} /><circle cx={0} cy={-66} r={7} fill="#FFD43B" stroke={OL} strokeWidth={3} />
        </g>
      </g>
    )}
  </g>
);
const RideApp: React.FC<{f: number}> = ({f}) => {
  const price = Math.round(lerp(f, 6, 30, 18, 54));
  return (
    <g fontFamily="Nunito" fontWeight={900}>
      <rect x={-170} y={-330} width={340} height={420} fill="#D3F9D8" />
      {[-250, -160, -70, 20].map((y) => <line key={y} x1={-170} y1={y} x2={170} y2={y - 60} stroke="#fff" strokeWidth={14} />)}
      <path d="M -100 -40 Q 0 -200 90 -230" stroke="#7133F0" strokeWidth={10} fill="none" strokeDasharray="20 12" />
      <circle cx={90} cy={-240} r={18} fill="#E2352F" stroke={OL} strokeWidth={4} />
      <rect x={-170} y={90} width={340} height={240} fill="#fff" />
      <text x={-140} y={150} fontSize={28} fill={OL}>RIDE HOME</text>
      <text x={-140} y={230} fontSize={70} fill="#E2352F">${price}</text>
      <g transform={`translate(95 190) scale(${popScale(f, 18, 6) || (f > 18 ? 1 : 0)})`}>
        <rect x={-60} y={-34} width={120} height={68} rx={20} fill="#FFD43B" stroke={OL} strokeWidth={5} />
        <text x={0} y={14} fontSize={38} textAnchor="middle" fill={OL}>3x</text>
      </g>
      <text x={-140} y={290} fontSize={22} fill="#868E96">HIGH DEMAND</text>
    </g>
  );
};
const Dizzy: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => {
      const a = f / 6 + (i * Math.PI * 2) / 3;
      return <path key={i} d="M 0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z" fill="#FFD43B" stroke={OL} strokeWidth={3} transform={`translate(${Math.cos(a) * 70} ${Math.sin(a) * 22})`} />;
    })}
  </g>
);
const Couch: React.FC<{color?: string}> = ({color = '#20C997'}) => (
  <g>
    <rect x={60} y={880} width={960} height={260} rx={60} fill={color} stroke={OL} strokeWidth={8} />
    <rect x={20} y={980} width={1040} height={200} rx={50} fill={color} stroke={OL} strokeWidth={8} />
    <rect x={0} y={960} width={130} height={260} rx={45} fill={color} stroke={OL} strokeWidth={8} />
    <rect x={950} y={960} width={130} height={260} rx={45} fill={color} stroke={OL} strokeWidth={8} />
  </g>
);
const YearBars: React.FC<{f: number}> = ({f}) => {
  // illustrative: one bar per week of births; the first bar (Jan 1) visibly short
  const n = 36;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const h = i === 0 ? 130 : 330 + Math.sin(i * 1.7) * 40 + Math.sin(i * 0.4) * 30;
        const grow = lerp(f, 4 + i * 0.6, 14 + i * 0.6, 0, 1);
        return <rect key={i} x={150 + i * 22} y={1150 - h * grow} width={16} height={h * grow} rx={4} fill={i === 0 ? '#FFD43B' : '#B197FC'} stroke={i === 0 ? OL : 'none'} strokeWidth={4} />;
      })}
      <line x1={130} y1={1152} x2={950} y2={1152} stroke={OL} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};
const Profile: React.FC<{x: number; y: number; f: number; real?: boolean; delay: number; c: string}> = ({x, y, f, real, delay, c}) => (
  <Pop f={f} delay={delay} cx={x} cy={y}>
    <g transform={`translate(${x} ${y})`}>
      <rect x={-110} y={-130} width={220} height={260} rx={22} fill="#fff" stroke={real ? '#FFC21A' : OL} strokeWidth={real ? 12 : 6} />
      <circle cx={0} cy={-50} r={50} fill={real ? '#E8B48A' : '#DEE2E6'} stroke={OL} strokeWidth={5} />
      {real ? <g><circle cx={-42} cy={-92} r={22} fill="#4A2A1A" /><circle cx={42} cy={-92} r={22} fill="#4A2A1A" /><path d="M -70 40 q 70 -60 140 0" fill="#7133F0" stroke={OL} strokeWidth={5} /></g>
        : <g><T x={0} y={-30} fontSize={60} fill="#ADB5BD">?</T><path d="M -70 40 q 70 -60 140 0" fill={c} stroke={OL} strokeWidth={5} /></g>}
      <T x={0} y={100} fontSize={40} fill={real ? '#7133F0' : '#868E96'}>01/01</T>
    </g>
  </Pop>
);
const Bulb: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: 8}).map((_, i) => {
      const a = (i / 8) * Math.PI * 2, l = 30 + 12 * Math.abs(Math.sin(f / 4));
      return <line key={i} x1={Math.cos(a) * 95} y1={Math.sin(a) * 95 - 20} x2={Math.cos(a) * (95 + l)} y2={Math.sin(a) * (95 + l) - 20} stroke="#FFD43B" strokeWidth={12} strokeLinecap="round" />;
    })}
    <circle cx={0} cy={-20} r={70} fill="#FFE066" stroke={OL} strokeWidth={8} />
    <rect x={-32} y={44} width={64} height={46} rx={8} fill="#ADB5BD" stroke={OL} strokeWidth={6} />
    <path d="M -20 -10 q 20 -30 40 0" stroke="#F59F00" strokeWidth={8} fill="none" />
  </g>
);
const Pancakes: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 60} -150 q ${Math.sin(f / 6 + i) * 16} -30 0 -60 q ${-Math.sin(f / 6 + i) * 16} -30 0 -60`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />)}
    <ellipse cx={0} cy={10} rx={190} ry={36} fill="#fff" stroke={OL} strokeWidth={7} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-140} y={-24 - i * 38} width={280} height={44} rx={22} fill="#E8A55A" stroke={OL} strokeWidth={6} />)}
    <path d="M -110 -140 q 40 -20 80 -4 q 40 16 80 -6 l 10 40 q -40 20 -170 0 Z" fill="#B3541E" stroke={OL} strokeWidth={5} />
    <rect x={-26} y={-180} width={52} height={36} rx={8} fill="#FFF3BF" stroke={OL} strokeWidth={5} />
  </g>
);
const Coffee: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1].map((i) => <path key={i} d={`M ${-25 + i * 50} -130 q ${Math.sin(f / 5 + i) * 14} -25 0 -50 q ${-Math.sin(f / 5 + i) * 14} -25 0 -50`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />)}
    <path d="M 70 -90 q 60 0 60 45 q 0 45 -60 45" stroke={OL} strokeWidth={26} fill="none" /><path d="M 70 -90 q 60 0 60 45 q 0 45 -60 45" stroke="#7133F0" strokeWidth={14} fill="none" />
    <rect x={-80} y={-120} width={160} height={130} rx={22} fill="#7133F0" stroke={OL} strokeWidth={7} />
    <ellipse cx={0} cy={-118} rx={74} ry={16} fill="#6B3E1F" stroke={OL} strokeWidth={5} />
    <path d="M 0 -78 L 9 -58 L 30 -56 L 14 -42 L 19 -20 L 0 -31 L -19 -20 L -14 -42 L -30 -56 L -9 -58 Z" fill="#FFC21A" stroke={OL} strokeWidth={4} />
  </g>
);
const Table: React.FC<{y?: number; color?: string}> = ({y = 1180, color = '#C98B52'}) => (
  <g><rect x={-60} y={y} width={1200} height={60} rx={14} fill={color} stroke={OL} strokeWidth={8} /><rect x={-60} y={y + 60} width={1200} height={900} fill="#A86F3D" stroke={OL} strokeWidth={8} /></g>
);
const Question: React.FC<{x: number; y: number; f: number; delay?: number}> = ({x, y, f, delay = 0}) => (
  <Pop f={f} delay={delay} cx={x} cy={y}><g transform={`rotate(${Math.sin(f / 8) * 8} ${x} ${y})`}><T x={x} y={y + 60} fontSize={180} fill="#7133F0" stroke={OL} strokeWidth={9} paintOrder="stroke">?</T></g></Pop>
);

// ------------------------------------------------------------------ shots
// "you" in this video: born Jan 1 — our recurring main character (space buns, purple star hoodie)
const ME = (age: number, extra: Partial<P> = {}) => you(age, extra);

export const SHOTS: Record<number, R> = {
  // HOOK: our newborn wailing in the nursery bassinet, fireworks outside, JAN 1 card slams in (ref: crying baby + date tag)
  1: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} noFloor stage={false} camera="push">
      <NightSky f={f} y={0} h={900} />
      <rect x={-40} y={880} width={1160} height={60} fill="#fff" stroke={OL} strokeWidth={8} />
      <rect x={-40} y={940} width={1160} height={1000} fill="#DDF4F2" />
      <path d="M 120 1000 L 960 1000 L 900 1560 L 180 1560 Z" fill="#E7F5FF" stroke={OL} strokeWidth={9} opacity={0.95} />
      <Newborn x={540} y={1060} s={2.55} f={f} cry />
      <path d="M 100 1240 L 980 1240 L 930 1640 L 150 1640 Z" fill="#E7F5FF" stroke={OL} strokeWidth={9} opacity={0.92} />
      {Array.from({length: 7}).map((_, i) => <line key={i} x1={210 + i * 110} y1={1250} x2={218 + i * 104} y2={1630} stroke="#A5D8FF" strokeWidth={10} />)}
      <rect x={60} y={1620} width={960} height={50} rx={18} fill="#fff" stroke={OL} strokeWidth={8} />
      {[160, 920].map((x) => <rect key={x} x={x - 14} y={1660} width={28} height={300} fill="#ADB5BD" stroke={OL} strokeWidth={6} />)}
      <Slide f={f} from={900} delay={8}>
        <g transform={`translate(600 1290) rotate(${-4 + Math.sin(f / 7) * 2})`}>
          <rect x={-250} y={-80} width={500} height={160} rx={20} fill="#FFF9DB" stroke={OL} strokeWidth={9} />
          <T x={0} y={36} fontSize={110} fill={OL}>JAN 1</T>
          <path d="M 190 -60 L 199 -40 L 221 -38 L 205 -23 L 210 -1 L 190 -12 L 170 -1 L 175 -23 L 159 -38 L 181 -40 Z" fill="#FFC21A" stroke={OL} strokeWidth={4} />
        </g>
      </Slide>
    </Scene>
  ),
  // born just after midnight: mom in bed with baby, wall clock + calendar flip Dec 31 -> Jan 1
  2: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} punch={{at: Math.round(d * 0.55), z: 1.6, ox: 540, oy: 860}}>
      <rect x={560} y={330} width={420} height={420} fill="#1E2A6B" />
      <Firework x={680} y={460} f={f} color="#FFD43B" r={70} /><Firework x={860} y={560} f={f} delay={15} color="#FF6B9A" r={60} />
      <Window x={600} y={380} w={360} h={360} scene="night" frame={f} frameColor="#E9F7F6" />
      <BigClock x={240} y={640} r={95} min={1} f={f} />
      <g transform="translate(540 1040)">
        <rect x={-330} y={0} width={660} height={190} rx={30} fill="#fff" stroke={OL} strokeWidth={8} />
        <rect x={-360} y={-80} width={60} height={290} rx={20} fill="#ADB5BD" stroke={OL} strokeWidth={7} />
      </g>
      <Character {...mom({expr: 'teary_happy', arms: 'hug'})} x={540} y={feet('adult', 1.7, 820)} s={1.7} frame={f} seed={4} />
      <Newborn x={540} y={1000} s={0.85} f={f} />
      <rect x={180} y={1110} width={720} height={150} rx={26} fill="#A5D8FF" stroke={OL} strokeWidth={8} />
      <Hearts x={540} y={640} frame={f} n={4} />
    </Scene>
  ),
  // nurses party in the hallway with horns + hats
  3: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} camera="pan" panPx={-60} front={<Confetti x={540} y={300} frame={f} n={30} />}>
      <rect x={-200} y={-200} width={1480} height={1390} fill="#DDF4F2" />
      {[100, 640].map((x) => <g key={x}><rect x={x} y={560} width={300} height={620} rx={10} fill="#C5F6FA" stroke={OL} strokeWidth={8} /><circle cx={x + 260} cy={880} r={14} fill="#FAB005" stroke={OL} strokeWidth={4} /></g>)}
      <rect x={340} y={360} width={400} height={110} rx={16} fill="#fff" stroke={OL} strokeWidth={7} /><T x={540} y={435} fontSize={56} fill="#2B8A3E">MATERNITY</T>
      <Character {...nurse({expr: 'grin', hat: 'party', arms: 'raiseR'})} x={300} y={feet('adult', 1.55, 820)} s={1.55} frame={f} seed={12} />
      <Character {...nurse({expr: 'excited', hat: 'party', skin: C.skinLight, hair: 'ponytail', hairColor: C.hairBlonde, top: '#74C0FC', bottom: '#4DABF7'})} x={780} y={feet('adult', 1.55, 830)} s={1.55} frame={f} seed={13} flip />
      <PartyHorn x={330} y={905} f={f} rot={-35} s={0.9} />
      <PartyHorn x={750} y={915} f={f + 4} rot={215} s={0.9} />
    </Scene>
  ),
  // dad checks the clock and sighs (clock close-up -> dad)
  4: (f, d) => {
    const cut = Math.round(d * 0.42);
    if (f < cut) return (
      <Scene set="plain_wall" f={f} d={cut} noFloor stage={false} camera="push">
        <rect x={0} y={0} width={1080} height={1920} fill="#DDF4F2" />
        {Array.from({length: 20}).map((_, i) => <rect key={i} x={i * 60} y={0} width={30} height={1920} fill="#CFEFEC" />)}
        <BigClock x={540} y={900} r={330} min={4} f={f} />
      </Scene>
    );
    return (
      <Scene set="hospital_room" f={f - cut} d={d - cut} camera="push">
        <BigClock x={260} y={560} r={90} min={4} f={f} />
        <Character {...dad({expr: f - cut > 10 ? 'deadpan' : 'worried', arms: 'down'})} x={600} y={feet('adult', 1.9, 800)} s={1.9} frame={f} seed={31} />
        {f - cut > 8 && <g opacity={lerp(f - cut, 8, 14, 0, 1)}><path d={`M 820 ${720 - (f - cut - 8) * 2} q 40 -20 70 0 q -30 20 0 40`} stroke="#ADB5BD" strokeWidth={10} fill="none" strokeLinecap="round" /></g>}
      </Scene>
    );
  },
  // four minutes too late: big 12:04 digital + dad facepalm
  5: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} camera="push">
      <Character {...dad({expr: 'sad', arms: 'raiseR'})} x={540} y={feet('adult', 2.3, 760)} s={2.3} frame={f} seed={31} />
      <Pop f={f} delay={2} cx={540} cy={330}>
        <g transform="translate(540 330)">
          <rect x={-250} y={-90} width={500} height={180} rx={24} fill="#212529" stroke={OL} strokeWidth={9} />
          <T x={0} y={50} fontSize={140} fill="#FF6B6B">12:04</T>
          <T x={0} y={130} fontSize={40} fill="#fff" stroke={OL} strokeWidth={6} paintOrder="stroke">AM · JAN 1</T>
        </g>
      </Pop>
    </Scene>
  ),
  // goodbye, last year's tax credit: form + TOO LATE stamp (ours) — dad's hands holding it
  6: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} noFloor stage={false} camera="push">
      <rect x={0} y={0} width={1080} height={1920} fill="#DDF4F2" />
      {Array.from({length: 20}).map((_, i) => <rect key={i} x={i * 60} y={0} width={30} height={1920} fill="#CFEFEC" />)}
      <Float f={f} amp={4}><TaxForm x={540} y={820} s={1.15} f={f} stampAt={Math.round(d * 0.45)} /></Float>
      <Hands skin="#D9A074" sleeve="#2F80ED" y={-160} />
      {f > d * 0.45 && Array.from({length: 4}).map((_, i) => <g key={i} transform={`translate(${300 + i * 160} ${1000 - (f - d * 0.45) * (10 + i * 3)}) rotate(${(f + i * 30) * 4})`}><rect x={-50} y={-26} width={100} height={52} rx={8} fill="#8CE99A" stroke={OL} strokeWidth={5} /><T x={0} y={14} fontSize={34} fill="#2B8A3E">$</T></g>)}
    </Scene>
  ),
  // at 7: you run in, dreaming of a bakery cake
  7: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} punch={{at: Math.round(d * 0.5), z: 1.55, ox: 540, oy: 700}}>
      <Slide f={f} from={-700} dur={10}>
        <Character {...ME(7, {expr: 'excited', arms: 'raiseR', hat: 'party'})} x={540} y={feet('kid', 1.9, 920)} s={1.9} frame={f} />
      </Slide>
      <Pop f={f} delay={8} cx={540} cy={400}><Thought x={560} y={380} f={f} s={0.95}><BakeryCake x={0} y={70} s={0.95} f={f} /></Thought></Pop>
    </Scene>
  ),
  // every bakery, cafe and toy store closed
  8: (f, d) => (
    <Scene set="city_street" f={f} d={d} stage={false} camera="push" punch={{at: Math.round(d * 0.62), z: 1.6, ox: 540, oy: 1150}}>
      <Storefront x={0} w={360} name="BAKERY" color="#FFC9DE" f={f} delay={6} />
      <Storefront x={360} w={360} name="CAFE" color="#FFE8CC" f={f} delay={16} />
      <Storefront x={720} w={360} name="TOYS" color="#D0EBFF" f={f} delay={26} />
      <Character {...ME(7, {expr: 'sad', hat: 'party'})} x={540} y={1890} s={2.2} frame={f} />
    </Scene>
  ),
  // mom pushes seven candles into a blueberry muffin
  9: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} noFloor stage={false} punch={{at: Math.round(d * 0.5), z: 1.5, ox: 540, oy: 1100}}>
      <Character {...mom({expr: 'awkward', arms: 'offerR'})} x={300} y={feet('adult', 1.75, 620)} s={1.75} frame={f} seed={4} />
      <Character {...ME(7, {expr: 'deadpan', hat: 'party'})} x={790} y={feet('kid', 1.75, 780)} s={1.75} frame={f} />
      <Table y={1180} />
      <Muffin x={540} y={1190} s={1.35} f={f} candles={Math.min(7, Math.floor(f / 4) + 1)} />
    </Scene>
  ),
  // at 14: you plan a party at home — balloons, snacks, group chat sent
  10: (f, d) => (
    <Scene set="party_room" f={f} d={d} camera="push">
      <Balloons x={200} y={620} s={1.1} frame={f} />
      <Balloons x={880} y={640} s={1.1} frame={f + 10} colors={['#B197FC', '#FFD43B', '#69DB7C']} />
      <Character {...ME(14, {expr: 'excited', arms: 'raiseR', hat: 'party'})} x={540} y={feet('teen', 1.75, 860)} s={1.75} frame={f} />
      <Pop f={f} delay={6} cx={540} cy={360}><g transform="translate(540 360) rotate(-3)"><rect x={-280} y={-70} width={560} height={140} rx={30} fill="#7133F0" stroke={OL} strokeWidth={8} /><T x={0} y={22} fontSize={58} fill="#fff">PARTY @ NOON!</T></g></Pop>
    </Scene>
  ),
  // at noon, nobody shows: empty room, clock 12:00, tumbleweed
  11: (f, d) => (
    <Scene set="party_room" f={f} d={d}>
      <BigClock x={540} y={420} r={110} min={0} f={f} />
      <Balloons x={200} y={640} s={1.1} frame={f} />
      <Character {...ME(14, {expr: 'bored', hat: 'party'})} x={780} y={feet('teen', 1.55, 900)} s={1.55} frame={f} />
      <Tumbleweed x={-80 + f * 14} y={1120} frame={f} />
    </Scene>
  ),
  // 3 p.m. text from best friend
  12: (f, d) => (
    <Scene set="phone_screen" f={f} d={d} noFloor stage={false} camera="push">
      <rect x={0} y={0} width={1080} height={1920} fill="#FFE8CC" />
      {Array.from({length: 20}).map((_, i) => <rect key={i} x={i * 60} y={0} width={30} height={1920} fill="#FFDDB8" />)}
      <BigClock x={540} y={250} r={110} min={180} f={f} />
      <Phone x={540} y={980} s={1.55}>
        <Chat f={f} title="MAYA ⭐" color="#FF8A1F" msgs={[
          {text: 'where r u??', me: true, at: 0},
          {text: 'just got up 😴', at: Math.round(d * 0.25)},
          {text: 'partied till\n4am', at: Math.round(d * 0.45)},
          {text: 'my bad 😬', at: Math.round(d * 0.75)},
        ]} />
      </Phone>
      <Hands y={140} />
    </Scene>
  ),
  // birthday alone on the couch watching parade replays
  13: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} punch={{at: Math.round(d * 0.55), z: 1.6, ox: 540, oy: 820}}>
      <TV x={540} y={440} s={0.95} f={f} />
      <Character {...ME(14, {expr: 'bored', hat: 'party', arms: 'hold'})} x={540} y={feet('teen', 1.5, 900)} s={1.5} frame={f} />
      <g transform="translate(700 1150)"><rect x={-60} y={-70} width={120} height={90} rx={10} fill="#E2352F" stroke={OL} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-40 + i * 26} cy={-80} r={18} fill="#FFF3BF" stroke={OL} strokeWidth={3} />)}</g>
    </Scene>
  ),
  // at 22: you hand the bouncer your license
  14: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage camera="push">
      <ClubDoor f={f} />
      <Character {...bouncer({expr: 'deadpan', arms: 'hold'})} x={700} y={feet('adult', 1.6, 780)} s={1.6} frame={f} seed={21} />
      <Character {...ME(22, {expr: 'hopeful', arms: 'offerR'})} x={320} y={feet('adult', 1.45, 860)} s={1.45} frame={f} />
      <Pop f={f} delay={10} cx={500} cy={1000}><IDCard x={510} y={1000} s={0.32} rot={-8} /></Pop>
    </Scene>
  ),
  // he reads Jan 1 and snorts: ID close-up -> bouncer smirk
  15: (f, d) => {
    const cut = Math.round(d * 0.5);
    if (f < cut) return (
      <Scene set="plain_wall" f={f} d={cut} noFloor stage={false} camera="push">
        <ClubDoor f={f} />
        <rect x={0} y={0} width={1080} height={1920} fill="#000" opacity={0.35} />
        <IDCard x={540} y={900} s={1.75} rot={-3} />
        <Pop f={f} delay={8} cx={700} cy={850}><ellipse cx={680} cy={880} rx={170} ry={90} fill="none" stroke="#FFD43B" strokeWidth={12} /></Pop>
      </Scene>
    );
    return (
      <Scene set="plain_wall" f={f - cut} d={d - cut} noFloor stage camera="push">
        <ClubDoor f={f} />
        <Character {...bouncer({expr: 'sly', arms: 'hold'})} x={540} y={feet('adult', 2.6, 700)} s={2.6} frame={f} seed={21} />
      </Scene>
    );
  },
  // "good one, pal" — bouncer laughing, you deadpan
  16: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage punch={{at: Math.round(d * 0.5), z: 1.55, ox: 330, oy: 900}}>
      <ClubDoor f={f} />
      <Character {...bouncer({expr: 'grin', arms: 'thumbs', talk: f < d * 0.8})} x={720} y={feet('adult', 1.6, 780)} s={1.6} frame={f} seed={21} />
      <Character {...ME(22, {expr: 'deadpan'})} x={320} y={feet('adult', 1.45, 860)} s={1.45} frame={f} />
      {[0, 1, 2].map((i) => <Pop key={i} f={f} delay={4 + i * 5} cx={880} cy={520 - i * 60}><T x={880 + i * 40} y={520 - i * 70} fontSize={60} fill="#FFD43B" stroke={OL} strokeWidth={6} paintOrder="stroke">HA</T></Pop>)}
    </Scene>
  ),
  // websites think your birthday belongs to a bot
  17: (f, d) => (
    <Scene set="phone_screen" f={f} d={d} noFloor stage={false} camera="push">
      <rect x={0} y={0} width={1080} height={1920} fill="#E5DBFF" />
      {Array.from({length: 20}).map((_, i) => <rect key={i} x={i * 60} y={0} width={30} height={1920} fill="#D9CCFF" />)}
      <Phone x={540} y={860} s={1.6}><SignUp f={f} /></Phone>
      <Hands y={60} />
    </Scene>
  ),
  // at 28, rides cost triple
  18: (f, d) => (
    <Scene set="city_street" f={f} d={d} camera="push">
      <rect x={-200} y={-200} width={1480} height={1390} fill="#1E2A6B" opacity={0.55} />
      <Character {...ME(28, {expr: 'surprised', arms: 'offerR'})} x={360} y={feet('adult', 1.8, 900)} s={1.8} frame={f} />
      <Pop f={f} delay={0} cx={780} cy={700}><Phone x={780} y={700} s={0.72}><RideApp f={f} /></Phone></Pop>
    </Scene>
  ),
  // half your friends hungover on the couch
  19: (f, d) => (
    <Scene set="apartment" f={f} d={d} camera="push" front={<Confetti x={540} y={1100} frame={f + 200} n={14} />}>
      <Couch color="#FF8FB8" />
      <Character {...bestFriend(28, {expr: 'bored', hat: 'party'})} x={300} y={feet('adult', 1.25, 890)} s={1.25} frame={f} seed={5} tilt={-8} />
      <Character {...sibling(28, {expr: 'deadpan'})} x={540} y={feet('adult', 1.25, 900)} s={1.25} frame={f} seed={6} />
      <Character {...kidC('adult', {expr: 'worried', hat: 'party'})} x={780} y={feet('adult', 1.25, 890)} s={1.25} frame={f} seed={7} tilt={8} />
      {[300, 540, 780].map((x, i) => <Dizzy key={x} x={x} y={640} f={f + i * 7} />)}
    </Scene>
  ),
  // every message: happy new year... oh, and HBD
  20: (f, d) => (
    <Scene set="phone_screen" f={f} d={d} noFloor stage={false} camera="push">
      <rect x={0} y={0} width={1080} height={1920} fill="#D3F9D8" />
      {Array.from({length: 20}).map((_, i) => <rect key={i} x={i * 60} y={0} width={30} height={1920} fill="#C3F0CA" />)}
      <Phone x={540} y={900} s={1.6}>
        <Chat f={f} title="MESSAGES" msgs={[
          {text: 'HAPPY NEW YEAR!! 🎉', who: 'Aunt Rita', at: 0},
          {text: 'Happy New Year 🥂', who: 'Coach', at: Math.round(d * 0.15)},
          {text: 'HNY!!!', who: 'Maya', at: Math.round(d * 0.3)},
          {text: 'oh and hbd', who: 'Maya', at: Math.round(d * 0.7)},
        ]} />
      </Phone>
      <Hands y={110} />
    </Scene>
  ),
  // birth data: Jan 1 one of the least common real birthdays (illustrative chart, no fake numbers)
  21: (f, d) => (
    <Scene set="infographic" f={f} d={d} noFloor stage={false} camera="push">
      <rect x={0} y={0} width={1080} height={1920} fill="#F3F0FF" />
      <g transform={`translate(540 960) rotate(-2) translate(-540 -960)`}>
        <rect x={90} y={440} width={900} height={900} rx={40} fill="#fff" stroke={OL} strokeWidth={9} />
        <rect x={90} y={440} width={900} height={150} rx={40} fill="#7133F0" stroke={OL} strokeWidth={9} />
        <T x={540} y={540} fontSize={62} fill="#fff">US BIRTHS BY DAY</T>
        <YearBars f={f} />
        <Pop f={f} delay={Math.round(d * 0.4)} cx={250} cy={720}>
          <g><path d="M 158 1010 L 190 760" stroke={OL} strokeWidth={8} /><rect x={140} y={670} width={250} height={90} rx={20} fill="#FFD43B" stroke={OL} strokeWidth={7} /><T x={265} y={732} fontSize={46} fill={OL}>JAN 1</T></g>
        </Pop>
        <T x={540} y={1260} fontSize={40} fill="#868E96">JAN → DEC</T>
      </g>
    </Scene>
  ),
  // millions fake it online; you're one of the few real ones
  22: (f, d) => {
    const cols = ['#FFA8A8', '#A5D8FF', '#B2F2BB', '#FFEC99', '#D0BFFF', '#FFC9DE', '#99E9F2', '#FFD8A8'];
    const pos = [[200, 520], [540, 520], [880, 520], [200, 860], [880, 860], [200, 1200], [540, 1200], [880, 1200]];
    const stampAt = Math.round(d * 0.35), realAt = Math.round(d * 0.6);
    return (
      <Scene set="infographic" f={f} d={d} noFloor stage={false} camera="push">
        <rect x={0} y={0} width={1080} height={1920} fill="#F3F0FF" />
        {pos.map(([x, y], i) => <g key={i}><Profile x={x} y={y} f={f} delay={i * 2} c={cols[i]} />{f >= stampAt + i && <Stamp x={x} y={y + 10} f={f} delay={stampAt + i} text="FAKE" s={0.5} w={300} />}</g>)}
        <Profile x={540} y={860} f={f} delay={realAt} real c="#fff" />
        {f >= realAt && <Sparkles x={540} y={860} frame={f} spread={200} n={6} />}
        {f >= realAt + 4 && <Stamp x={540} y={1010} f={f} delay={realAt + 4} text="REAL" color="#2B8A3E" s={0.55} w={300} />}
      </Scene>
    );
  },
  // at 35: you finally figure it out
  23: (f, d) => (
    <Scene set="apartment" f={f} d={d} camera="push">
      <Character {...ME(35, {expr: f > 8 ? 'grin' : 'curious', arms: 'raiseR'})} x={540} y={feet('adult', 2.0, 860)} s={2.0} frame={f} />
      <Pop f={f} delay={8} cx={540} cy={380}><Bulb x={540} y={400} f={f} s={1.2} /></Pop>
    </Scene>
  ),
  // no midnight madness — lazy brunch: pancakes + coffee, sunny window
  24: (f, d) => {
    const cut = Math.round(d * 0.3);
    if (f < cut) return (
      <Scene set="plain_wall" f={f} d={cut} noFloor stage={false} camera="push">
        <NightSky f={f} y={0} h={1920} />
        <g opacity={lerp(f, 2, 8, 0, 1)}><Stamp x={540} y={900} f={f} delay={3} text="NO THANKS" s={1.4} w={560} /></g>
      </Scene>
    );
    return (
      <Scene set="kitchen_table" f={f - cut} d={d - cut} noFloor stage={false} camera="push">
        <rect x={0} y={0} width={1080} height={1200} fill="#FFF3BF" />
        <Window x={260} y={240} w={560} h={480} scene="day" frame={f} />
        <Table y={1050} />
        <Pancakes x={420} y={1150} s={1.5} f={f} />
        <Coffee x={830} y={1160} s={1.4} f={f} />
      </Scene>
    );
  },
  // the few people who get up early just for you
  25: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} noFloor stage={false} camera="push" front={<Hearts x={540} y={520} frame={f} n={6} />}>
      <rect x={0} y={0} width={1080} height={1200} fill="#FFF3BF" />
      <Window x={330} y={220} w={420} h={360} scene="day" frame={f} />
      <Character {...grandma({expr: 'warm'})} x={140} y={feet('adult', 1.15, 760)} s={1.15} frame={f} seed={8} />
      <Character {...mom({expr: 'warm', arms: 'wave'})} x={330} y={feet('adult', 1.15, 740)} s={1.15} frame={f} seed={4} />
      <Character {...ME(35, {expr: 'teary_happy', arms: 'hug'})} x={540} y={feet('adult', 1.2, 760)} s={1.2} frame={f} />
      <Character {...dad({expr: 'smile'})} x={750} y={feet('adult', 1.15, 740)} s={1.15} frame={f} seed={31} />
      <Character {...bestFriend(35, {expr: 'grin', arms: 'raiseR'})} x={940} y={feet('adult', 1.15, 760)} s={1.15} frame={f} seed={5} />
      <Table y={1180} />
      <Pancakes x={360} y={1290} s={0.9} f={f} />
      <Coffee x={700} y={1290} s={0.8} f={f} />
    </Scene>
  ),
  // CTA: close-up wink + question mark
  26: (f, d) => (
    <Scene set="apartment" f={f} d={d} camera="push">
      <Character {...ME(35, {expr: f < d * 0.45 ? 'wink' : 'curious', arms: 'offerR'})} x={540} y={feet('adult', 2.9, 760)} s={2.9} frame={f} />
      <Question x={880} y={320} f={f} delay={Math.round(d * 0.4)} />
    </Scene>
  ),
};

type M = (f: number, d: number, split: number) => React.ReactNode;
export const MERGES: Record<number, number> = {};
export const MERGED: Record<number, M> = {};
// soft fades only where time jumps (new age chapter), everything else hard-cuts like the reference
export const FADE_INTO = new Set([7, 10, 14, 18, 21, 23]);
