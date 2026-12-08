import React from 'react';
import {interpolate, Easing} from 'remotion';
import {Scene, Pop, Slide, Drop, Float, feet} from './Scene';
import {Character, Newborn, you, mom, dad, bestFriend, sibling, kidA, kidB, kidC, teacher, cousinB, CharProps} from '../../../shared/cast';
import {Sparkles, Hearts, Confetti, Phone, Balloons} from '../art/Props';
import {Window} from '../art/Sets';
import {popScale} from '../components/Overlays';
import {C} from '../theme';

type R = (f: number, d: number) => React.ReactNode;
type P = Omit<CharProps, 'x' | 'y'>;
const OL = C.outline;
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: Easing.inOut(Easing.quad)});
const T = (props: React.SVGProps<SVGTextElement> & {children: React.ReactNode}) => <text fontFamily="Nunito" fontWeight={900} textAnchor="middle" {...props} />;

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
const Thought: React.FC<{x: number; y: number; f: number; s?: number; children: React.ReactNode}> = ({x, y, f, s = 1, children}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 10) * 6}) scale(${s})`}>
    <circle cx={-170} cy={230} r={18} fill="#fff" stroke={OL} strokeWidth={6} /><circle cx={-130} cy={180} r={28} fill="#fff" stroke={OL} strokeWidth={6} />
    <rect x={-230} y={-170} width={460} height={330} rx={160} fill="#fff" stroke={OL} strokeWidth={8} />
    {children}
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
const Table: React.FC<{y?: number; color?: string}> = ({y = 1180, color = '#C98B52'}) => (
  <g><rect x={-60} y={y} width={1200} height={60} rx={14} fill={color} stroke={OL} strokeWidth={8} /><rect x={-60} y={y + 60} width={1200} height={900} fill="#A86F3D" stroke={OL} strokeWidth={8} /></g>
);
const Question: React.FC<{x: number; y: number; f: number; delay?: number}> = ({x, y, f, delay = 0}) => (
  <Pop f={f} delay={delay} cx={x} cy={y}><g transform={`rotate(${Math.sin(f / 8) * 8} ${x} ${y})`}><T x={x} y={y + 60} fontSize={180} fill="#7133F0" stroke={OL} strokeWidth={9} paintOrder="stroke">?</T></g></Pop>
);

// ------------------------------------------------------------------ props for 2008
const Board: React.FC<{title: string; sub?: string; color?: string}> = ({title, sub, color = '#FFE066'}) => (
  <g>
    <rect x={150} y={360} width={780} height={420} rx={14} fill="#1F5F46" stroke="#B5743A" strokeWidth={24} />
    <rect x={150} y={360} width={780} height={420} rx={14} fill="none" stroke={OL} strokeWidth={7} />
    <T x={540} y={sub ? 560 : 610} fontSize={96} fill="#fff">{title}</T>
    {sub && <T x={540} y={665} fontSize={58} fill={color}>{sub}</T>}
  </g>
);
const Poster: React.FC<{x: number; y: number; s?: number; year: string; rot?: number; wrinkled?: boolean; color?: string}> = ({x, y, s = 1, year, rot = -3, wrinkled, color = '#FFE066'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-230} y={-170} width={460} height={340} rx={10} fill={color} stroke={OL} strokeWidth={8} />
    <T x={0} y={-80} fontSize={54} fill="#E2352F">CLASS OF</T>
    <T x={0} y={40} fontSize={130} fill="#3B5BDB" stroke={OL} strokeWidth={5} paintOrder="stroke">{year}</T>
    {/* crayon handprint + stars */}
    <g transform="translate(150 110) rotate(15)" fill="#FF8FB8" stroke={OL} strokeWidth={3}><ellipse rx={26} ry={30} />{[-24, -10, 5, 19].map((hx, i) => <rect key={i} x={hx - 6} y={-62 + Math.abs(hx) * 0.4} width={12} height={36} rx={6} />)}<rect x={20} y={-10} width={30} height={11} rx={6} transform="rotate(-30 20 -10)" /></g>
    <path d="M -170 115 L -160 135 L -138 137 L -155 151 L -150 173 L -170 161 L -190 173 L -185 151 L -202 137 L -180 135 Z" fill="#69DB7C" stroke={OL} strokeWidth={3} />
    {wrinkled && <g stroke="#B08900" strokeWidth={3} opacity={0.55} fill="none"><path d="M -230 -40 L -80 -10 L 40 -60 L 230 -20" /><path d="M -120 -170 L -90 30 L -130 170" /><path d="M 90 -170 L 60 -30 L 110 170" /></g>}
  </g>
);
const Planet: React.FC<{x: number; y: number; r: number; c: string; ring?: boolean; label?: string}> = ({x, y, r, c, ring, label}) => (
  <g transform={`translate(${x} ${y})`}>
    {ring && <ellipse rx={r * 1.7} ry={r * 0.45} fill="none" stroke="#FFD43B" strokeWidth={14} transform="rotate(-15)" />}
    <circle r={r} fill={c} stroke={OL} strokeWidth={8} />
    <circle cx={-r * 0.3} cy={-r * 0.25} r={r * 0.2} fill="#fff" opacity={0.3} />
    {label && <T x={0} y={r * 0.22} fontSize={r * 0.6} fill="#fff" stroke={OL} strokeWidth={6} paintOrder="stroke">{label}</T>}
  </g>
);
const Rocket: React.FC<{x: number; y: number; f: number; rot?: number; s?: number}> = ({x, y, f, rot = 40, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M -22 70 Q 0 ${130 + Math.sin(f) * 20} 22 70 Z`} fill="#FFA94D" stroke={OL} strokeWidth={4} />
    <path d="M -36 70 L -60 100 L -30 40 Z M 36 70 L 60 100 L 30 40 Z" fill="#E2352F" stroke={OL} strokeWidth={5} />
    <path d="M 0 -90 Q 45 -40 36 70 L -36 70 Q -45 -40 0 -90 Z" fill="#fff" stroke={OL} strokeWidth={6} />
    <circle cy={-10} r={18} fill="#74C0FC" stroke={OL} strokeWidth={5} />
  </g>
);
const Spinner: React.FC<{x: number; y: number; f: number; c: string; s?: number; sp?: number}> = ({x, y, f, c, s = 1, sp = 25}) => (
  <g transform={`translate(${x} ${y}) rotate(${f * sp}) scale(${s})`}>
    <path d="M 0 -30 L 26 15 L -26 15 Z" fill={c} stroke={OL} strokeWidth={5} strokeLinejoin="round" />
    {[0, 120, 240].map((a) => <circle key={a} cx={Math.sin((a * Math.PI) / 180) * 30} cy={-Math.cos((a * Math.PI) / 180) * 30} r={17} fill={c} stroke={OL} strokeWidth={5} />)}
    <circle r={10} fill="#DEE2E6" stroke={OL} strokeWidth={4} />
  </g>
);
const Bands: React.FC<{n?: number; w?: number}> = ({n = 7, w = 70}) => (
  <g>{Array.from({length: n}).map((_, i) => <ellipse key={i} cx={0} cy={-i * 15} rx={w / 2} ry={11} fill="none" stroke={['#FF6B6B', '#FFA94D', '#FFD43B', '#69DB7C', '#4DABF7', '#9775FA', '#F783AC'][i % 7]} strokeWidth={9} />)}</g>
);
const Laptop: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-400} y={-280} width={800} height={520} rx={24} fill="#343A40" stroke={OL} strokeWidth={9} />
    <rect x={-370} y={-250} width={740} height={460} rx={8} fill="#141517" />
    {children}
    <path d="M -470 240 L 470 240 L 440 290 L -440 290 Z" fill="#ADB5BD" stroke={OL} strokeWidth={8} />
  </g>
);
const Tile: React.FC<{x: number; y: number; w: number; h: number; name: string; children?: React.ReactNode; hi?: boolean}> = ({x, y, w, h, name, children, hi}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={6} fill="#000" stroke={hi ? '#69DB7C' : '#343A40'} strokeWidth={hi ? 8 : 4} />
    {children}
    <text x={x + 12} y={y + h - 14} fontFamily="Nunito" fontWeight={900} fontSize={Math.min(30, w / 8)} fill="#fff">{name}</text>
  </g>
);
const Bubble: React.FC<{x: number; y: number; f: number; delay?: number; text: string; w?: number; fs?: number; tail?: 'l' | 'r'}> = ({x, y, f, delay = 0, text, w = 520, fs = 50, tail = 'l'}) => {
  const lines = text.split('\n');
  const h = 50 + lines.length * fs * 1.15;
  return (
    <Pop f={f} delay={delay} cx={x} cy={y}>
      <g transform={`translate(${x} ${y})`}>
        <path d={tail === 'l' ? `M ${-w / 4} ${h / 2 - 6} L ${-w / 4 - 40} ${h / 2 + 60} L ${-w / 4 + 50} ${h / 2 - 6} Z` : `M ${w / 4} ${h / 2 - 6} L ${w / 4 + 40} ${h / 2 + 60} L ${w / 4 - 50} ${h / 2 - 6} Z`} fill="#fff" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={36} fill="#fff" stroke={OL} strokeWidth={7} />
        <rect x={tail === 'l' ? -w / 4 - 6 : w / 4 - 44} y={h / 2 - 14} width={50} height={16} fill="#fff" />
        {lines.map((l, i) => <T key={i} x={0} y={-h / 2 + 25 + fs * 0.95 + i * fs * 1.15} fontSize={fs} fill={OL}>{l}</T>)}
      </g>
    </Pop>
  );
};
const GradCap: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -70 -6 L -70 30 Q 0 52 70 30 L 70 -6 Z" fill="#212529" stroke={OL} strokeWidth={6} />
    <path d="M 0 -50 L 130 -6 L 0 38 L -130 -6 Z" fill="#343A40" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 0 -6 Q 80 0 95 50" stroke="#FFD43B" strokeWidth={7} fill="none" /><circle cx={95} cy={58} r={11} fill="#FFD43B" stroke={OL} strokeWidth={4} />
  </g>
);
const Bill: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-60} y={-32} width={120} height={64} rx={8} fill="#8CE99A" stroke={OL} strokeWidth={5} /><circle r={18} fill="#B2F2BB" stroke="#2B8A3E" strokeWidth={4} /><T x={0} y={11} fontSize={28} fill="#2B8A3E">$</T></g>
);
const Typed: React.FC<{x: number; y: number; f: number; text: string; start?: number; cps?: number; fs?: number; anchor?: 'start' | 'middle'; fill?: string}> = ({x, y, f, text, start = 0, cps = 1.4, fs = 40, anchor = 'start', fill = OL}) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((f - start) * cps)));
  const caret = Math.floor(f / 8) % 2 === 0 ? '|' : '';
  return <text x={x} y={y} fontFamily="Nunito" fontWeight={900} fontSize={fs} fill={fill} textAnchor={anchor}>{text.slice(0, n)}{n < text.length ? caret : ''}</text>;
};
const Stripes: React.FC<{a: string; b: string}> = ({a, b}) => (
  <g><rect x={0} y={0} width={1080} height={1920} fill={a} />{Array.from({length: 20}).map((_, i) => <rect key={i} x={i * 60} y={0} width={30} height={1920} fill={b} />)}</g>
);
const Mailbox: React.FC<{x: number; y: number; f: number; open: number}> = ({x, y, f, open}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-16} y={0} width={32} height={420} fill="#8D6E4C" stroke={OL} strokeWidth={6} />
    <path d="M -130 0 L -130 -120 Q -130 -200 0 -200 Q 130 -200 130 -120 L 130 0 Z" fill="#3B5BDB" stroke={OL} strokeWidth={8} />
    <g transform={`translate(130 -100) rotate(${-90 * open}) translate(-130 100)`}><rect x={118} y={-180} width={16} height={180} fill="#2B44B0" stroke={OL} strokeWidth={5} /></g>
    <g transform={`translate(-150 -150) rotate(${-50 + 40 * open})`}><rect x={0} y={-8} width={14} height={100} fill="#E2352F" stroke={OL} strokeWidth={4} transform="rotate(180 7 0)" /></g>
    {open > 0.3 && <g transform={`translate(${60 + 140 * open} ${-100 - 30 * open}) rotate(-8)`}><rect x={-80} y={-60} width={160} height={120} rx={8} fill="#7133F0" stroke={OL} strokeWidth={6} /><T x={0} y={12} fontSize={30} fill="#FFD43B">YEARBOOK</T><T x={0} y={44} fontSize={22} fill="#fff">2019–20</T></g>}
  </g>
);
const Faces: React.FC<{f: number; q?: boolean}> = ({f, q}) => (
  <g>
    {[[180, 520, kidA], [540, 500, kidB], [900, 520, kidC], [180, 1000, kidB], [900, 1000, kidA], [360, 1420, kidC], [720, 1420, kidA]].map(([x, y, k], i) => (
      <Pop key={i} f={f} delay={i * 2} cx={x as number} cy={y as number}>
        <g>
          <circle cx={x as number} cy={y as number} r={150} fill="#fff" stroke={OL} strokeWidth={7} />
          <g transform={`translate(${x} ${y}) scale(0.62) translate(${-(x as number)} ${-(y as number)})`}>
            <Character {...(k as typeof kidA)('teen', {expr: 'neutral', seed: i})} x={x as number} y={feet('teen', 1, (y as number))} s={1} frame={f} seed={i} still />
          </g>
          {q && <T x={(x as number) + 105} y={(y as number) - 70} fontSize={80} fill="#7133F0" stroke={OL} strokeWidth={6} paintOrder="stroke">?</T>}
        </g>
      </Pop>
    ))}
  </g>
);

// ------------------------------------------------------------------ shots
// "you": our recurring hero (space buns, purple star hoodie), born in 2008
const ME = (age: number, extra: Partial<P> = {}) => you(age, extra);
const cut = (d: number, k: number) => Math.round(d * k);

export const SHOTS: Record<number, R> = {
  // HOOK: our newborn wailing in the nursery bassinet, "BORN 2008" tag slams in
  1: (f, d) => (
    <Scene set="hospital_room" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#DDF4F2" b="#CFEFEC" />
      <Window x={300} y={200} w={480} h={420} scene="day" frame={f} frameColor="#fff" />
      <path d="M 120 1000 L 960 1000 L 900 1560 L 180 1560 Z" fill="#E7F5FF" stroke={OL} strokeWidth={9} opacity={0.95} />
      <Newborn x={540} y={1060} s={2.55} f={f} cry />
      <path d="M 100 1240 L 980 1240 L 930 1640 L 150 1640 Z" fill="#E7F5FF" stroke={OL} strokeWidth={9} opacity={0.92} />
      {Array.from({length: 7}).map((_, i) => <line key={i} x1={210 + i * 110} y1={1250} x2={218 + i * 104} y2={1630} stroke="#A5D8FF" strokeWidth={10} />)}
      <rect x={60} y={1620} width={960} height={50} rx={18} fill="#fff" stroke={OL} strokeWidth={8} />
      {[160, 920].map((x) => <rect key={x} x={x - 14} y={1660} width={28} height={300} fill="#ADB5BD" stroke={OL} strokeWidth={6} />)}
      <Slide f={f} from={900} delay={8}>
        <g transform={`translate(600 1290) rotate(${-4 + Math.sin(f / 7) * 2})`}>
          <rect x={-270} y={-80} width={540} height={160} rx={20} fill="#FFF9DB" stroke={OL} strokeWidth={9} />
          <T x={0} y={36} fontSize={100} fill={OL}>BORN 2008</T>
        </g>
      </Slide>
    </Scene>
  ),
  // the App Store launches the same year: phone with apps popping in + LAUNCH banner, baby peeking
  2: (f, d) => (
    <Scene set="phone_screen" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#E5DBFF" b="#D9CCFF" />
      <Phone x={540} y={880} s={1.55}>
        <rect x={-170} y={-330} width={340} height={660} fill="#4DABF7" />
        {Array.from({length: 12}).map((_, i) => {
          const cx = -110 + (i % 3) * 110, cy = -200 + Math.floor(i / 3) * 120;
          const c = ['#FF6B6B', '#FFD43B', '#69DB7C', '#9775FA', '#FFA94D', '#F783AC'][i % 6];
          return <Pop key={i} f={f} delay={4 + i * 2} cx={cx} cy={cy}><rect x={cx - 40} y={cy - 40} width={80} height={80} rx={20} fill={c} stroke={OL} strokeWidth={4} /></Pop>;
        })}
      </Phone>
      <Drop f={f} delay={2}><g transform="translate(540 330) rotate(-4)"><rect x={-330} y={-80} width={660} height={160} rx={30} fill="#7133F0" stroke={OL} strokeWidth={8} /><T x={0} y={28} fontSize={66} fill="#fff">APP STORE · 2008</T></g></Drop>
      <Newborn x={880} y={1500} s={1.1} f={f} />
    </Scene>
  ),
  // swipe before you can talk: baby swiping a tablet, empty speech bubble
  3: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} punch={{at: cut(d, 0.5), z: 1.5, ox: 540, oy: 1000}}>
      <Newborn x={540} y={980} s={1.9} f={f} />
      <g transform="translate(540 1240) rotate(-6)">
        <rect x={-210} y={-140} width={420} height={280} rx={26} fill="#343A40" stroke={OL} strokeWidth={8} />
        <rect x={-185} y={-115} width={370} height={230} rx={10} fill="#8FD3FF" />
        {[0, 1, 2].map((i) => <rect key={i} x={-150 + i * 260 - ((f * 12) % 260)} y={-80} width={200} height={160} rx={14} fill={['#FFD43B', '#FF8FB8', '#69DB7C'][i]} stroke={OL} strokeWidth={4} />)}
        <circle cx={60 - ((f * 12) % 120)} cy={40} r={34} fill="#F2C9A0" stroke={OL} strokeWidth={5} />
      </g>
      <Bubble x={780} y={520} f={f} delay={8} text="...?" w={300} fs={80} />
    </Scene>
  ),
  // kindergarten: teacher puts up the CLASS OF 2026 poster
  4: (f, d) => (
    <Scene set="classroom" f={f} d={d} camera="push">
      <Board title="KINDERGARTEN" />
      <Drop f={f} delay={cut(d, 0.45)} from={-700}><Poster x={540} y={560} s={0.9} year="2026" /></Drop>
      <Character {...teacher({expr: 'happy', arms: 'raiseR'})} x={280} y={feet('adult', 1.25, 900)} s={1.25} frame={f} seed={3} />
      <Character {...ME(5, {expr: 'excited', arms: 'raiseR'})} x={760} y={feet('kid', 1.3, 1000)} s={1.3} frame={f} />
    </Scene>
  ),
  // "space movie... so far away": 2026 is a planet way out in space, little you on a tiny moon
  5: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="pull">
      <NightSky f={f} y={0} h={1920} />
      <rect x={-100} y={1500} width={1280} height={500} fill="#1E2A6B" />
      <Float f={f} amp={10}><Planet x={760} y={420} r={150} c="#9775FA" ring label="2026" /></Float>
      <Planet x={180} y={700} r={50} c="#FF8FB8" />
      <Rocket x={420 + f * 3} y={900 - f * 3} f={f} s={0.9} />
      <Character {...ME(5, {expr: f < d * 0.5 ? 'curious' : 'deadpan'})} x={360} y={feet('kid', 1.3, 1250)} s={1.3} frame={f} />
      <Pop f={f} delay={cut(d, 0.5)} cx={540} cy={1700}><g transform="translate(540 1700)"><rect x={-260} y={-55} width={520} height={110} rx={55} fill="#FFD43B" stroke={OL} strokeWidth={7} /><T x={0} y={20} fontSize={54} fill={OL}>13 YEARS AWAY</T></g></Pop>
    </Scene>
  ),
  // whole class belts out the ice-princess song: kids singing, notes + snowflakes
  6: (f, d) => (
    <Scene set="classroom" f={f} d={d} camera="push" front={<Sparkles x={540} y={500} frame={f} spread={420} n={8} color="#A5D8FF" />}>
      <Board title="MUSIC TIME" color="#A5D8FF" sub="♪ ♫ ♪" />
      <Character {...kidA('kid', {expr: 'excited', talk: true, arms: 'raiseL'})} x={200} y={feet('kid', 1.05, 980)} s={1.05} frame={f} seed={1} />
      <Character {...ME(5, {expr: 'excited', talk: true, arms: 'raiseR'})} x={540} y={feet('kid', 1.15, 960)} s={1.15} frame={f} />
      <Character {...kidB('kid', {expr: 'excited', talk: true, arms: 'raiseR'})} x={880} y={feet('kid', 1.05, 980)} s={1.05} frame={f} seed={2} />
      {Array.from({length: 6}).map((_, i) => <T key={i} x={150 + i * 160} y={760 - ((f * 4 + i * 60) % 260)} fontSize={70} fill={['#4DABF7', '#9775FA'][i % 2]} stroke={OL} strokeWidth={4} paintOrder="stroke">{i % 2 ? '♫' : '♪'}</T>)}
    </Scene>
  ),
  // nap time: arms stacked with rubber band bracelets up to the elbows
  7: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#D0EBFF" b="#C3E2FC" />
      <rect x={-20} y={1300} width={1120} height={700} fill="#74C0FC" stroke={OL} strokeWidth={8} />
      <T x={540} y={330} fontSize={90} fill="#fff" stroke={OL} strokeWidth={10} paintOrder="stroke">NAP TIME</T>
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${540 + k * 130} 1990) rotate(${k * 12 + Math.sin(f / 9 + k) * 3})`}>
          <rect x={-70} y={-1060} width={140} height={1100} rx={70} fill="#E8B48A" stroke={OL} strokeWidth={9} />
          <rect x={-90} y={-360} width={180} height={420} fill="#7133F0" stroke={OL} strokeWidth={9} />
          {[-48, -16, 16, 48].map((fx) => <rect key={fx} x={fx - 15} y={-1200} width={30} height={110} rx={15} fill="#E8B48A" stroke={OL} strokeWidth={7} />)}
          <circle cx={0} cy={-1060} r={88} fill="#E8B48A" stroke={OL} strokeWidth={9} />
          <rect x={k * 60 - 16} y={-1110} width={32} height={90} rx={16} fill="#E8B48A" stroke={OL} strokeWidth={7} transform={`rotate(${k * 40} ${k * 60} -1060)`} />
          {Array.from({length: Math.min(30, Math.floor(f / 1.2) + 4)}).map((_, i) => (
            <ellipse key={i} cx={0} cy={-930 + i * 19} rx={84} ry={14} fill="none" stroke={['#FF6B6B', '#FFA94D', '#FFD43B', '#69DB7C', '#4DABF7', '#9775FA', '#F783AC'][(i + (k > 0 ? 3 : 0)) % 7]} strokeWidth={12} />
          ))}
        </g>
      ))}
    </Scene>
  ),
  // so the school bans them: BANNED stamp on the board, angry teacher, sad you
  8: (f, d) => (
    <Scene set="classroom" f={f} d={d} camera="push">
      <rect x={150} y={360} width={780} height={420} rx={14} fill="#1F5F46" stroke="#B5743A" strokeWidth={24} />
      <g transform="translate(540 560) scale(2.2)"><Bands n={7} w={90} /></g>
      <Stamp x={540} y={560} f={f} delay={4} text="BANNED" s={1.2} />
      <Character {...teacher({expr: 'worried', arms: 'raiseR'})} x={260} y={feet('adult', 1.25, 900)} s={1.25} frame={f} seed={3} />
      <Character {...ME(5, {expr: 'sad'})} x={780} y={feet('kid', 1.3, 1000)} s={1.3} frame={f} />
    </Scene>
  ),
  // second grade picture day, half the class dabs
  9: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <rect x={0} y={0} width={1080} height={1920} fill="#5C7CFA" />
      <circle cx={540} cy={700} r={520} fill="#748FFC" />
      <rect x={0} y={1300} width={1080} height={620} fill="#4263EB" />
      <T x={540} y={300} fontSize={90} fill="#fff" stroke={OL} strokeWidth={10} paintOrder="stroke">PICTURE DAY</T>
      {[[150, kidA, true], [345, kidB, false], [540, kidC, true], [735, kidA, false], [930, kidB, true]].map(([x, k, dab], i) => (
        <Character key={i} {...(k as typeof kidA)('kid', {expr: dab ? 'grin' : 'smile', arms: dab ? 'raiseL' : 'down', top: ['#2F80ED', '#3CC85A', '#FF7A2F', '#F783AC', '#FFC21A'][i]})} x={x as number} y={feet('kid', 1.2, 1060)} s={1.2} frame={f} seed={i + 1} tilt={dab ? -22 : 0} />
      ))}
      {f > d * 0.75 && <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={interpolate(f, [d * 0.75, d * 0.75 + 6], [0.9, 0], clamp)} />}
    </Scene>
  ),
  // you're the one with your eyes closed: the printed photo
  10: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#FFF3BF" b="#FFEC99" />
      <g transform="translate(540 880) rotate(-4)">
        <rect x={-400} y={-480} width={800} height={960} fill="#fff" stroke={OL} strokeWidth={9} />
        <rect x={-360} y={-440} width={720} height={760} fill="#5C7CFA" />
        <clipPath id="photo10"><rect x={-360} y={-440} width={720} height={760} /></clipPath>
        <g clipPath="url(#photo10)"><Character {...ME(7, {expr: 'neutral'})} x={0} y={feet('kid', 1.9, -60)} s={1.9} frame={72} still /></g>
        <T x={0} y={410} fontSize={56} fill={OL}>2ND GRADE · 2015</T>
      </g>
      <Stamp x={700} y={420} f={f} delay={cut(d, 0.35)} text="RETAKE?" s={0.9} w={420} />
    </Scene>
  ),
  // third grade: teacher's drawer of confiscated... just spinners, ~40, all spinning
  11: (f, d) => (
    <Scene set="classroom" f={f} d={d} noFloor stage={false} camera="push">
      <Board title="3RD GRADE" />
      <rect x={-20} y={950} width={1120} height={1000} fill="#B5743A" stroke={OL} strokeWidth={9} />
      <g transform={`translate(0 ${lerp(f, 0, 10, 80, 0)})`}>
        <rect x={110} y={1050} width={860} height={560} rx={16} fill="#8D5A2B" stroke={OL} strokeWidth={9} />
        <rect x={140} y={1080} width={800} height={470} rx={8} fill="#5C3A1A" />
        {Array.from({length: 40}).map((_, i) => <Spinner key={i} x={190 + (i % 8) * 100 + (Math.floor(i / 8) % 2) * 30} y={1130 + Math.floor(i / 8) * 92} f={f + i * 3} sp={10 + (i % 5) * 6} s={0.95} c={['#FF6B6B', '#4DABF7', '#FFD43B', '#69DB7C', '#9775FA', '#FFA94D'][i % 6]} />)}
        <rect x={110} y={1600} width={860} height={100} rx={16} fill="#A06A35" stroke={OL} strokeWidth={9} />
        <rect x={470} y={1630} width={140} height={30} rx={15} fill="#DEE2E6" stroke={OL} strokeWidth={5} />
      </g>
      <Pop f={f} delay={cut(d, 0.6)} cx={860} cy={980}><g transform="translate(860 980) rotate(8)"><circle r={95} fill="#FFD43B" stroke={OL} strokeWidth={8} /><T x={0} y={26} fontSize={72} fill={OL}>x40</T></g></Pop>
    </Scene>
  ),
  // fourth grade: all the birthday money flies into the game store
  12: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} camera="push">
      <Character {...ME(9, {expr: 'excited', arms: 'offerR', holdItem: <g transform="rotate(-10)"><rect x={-40} y={-70} width={80} height={130} rx={12} fill="#343A40" stroke={OL} strokeWidth={5} /><rect x={-30} y={-58} width={60} height={100} rx={6} fill="#9775FA" /><T x={0} y={8} fontSize={40} fill="#fff">V</T></g>})} x={420} y={feet('kid', 1.6, 860)} s={1.6} frame={f} />
      {Array.from({length: 6}).map((_, i) => {
        const t = ((f + i * 7) % 28) / 28;
        return <Bill key={i} x={980 - t * 380} y={480 + i * 40 - Math.sin(t * Math.PI) * 120} rot={f * 9 + i * 50} />;
      })}
      <Pop f={f} delay={cut(d, 0.55)} cx={760} cy={330}><g transform="translate(760 330) rotate(5)"><rect x={-240} y={-62} width={480} height={124} rx={24} fill="#9775FA" stroke={OL} strokeWidth={8} /><T x={0} y={24} fontSize={62} fill="#fff">-$50 V-BUCKS</T></g></Pop>
    </Scene>
  ),
  // mom still brings it up (now: older you rolls eyes)
  13: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} camera="push">
      <Character {...mom({expr: 'sly', arms: 'raiseR', talk: f < d * 0.7})} x={300} y={feet('adult', 1.35, 800)} s={1.35} frame={f} seed={4} />
      <Character {...ME(17, {expr: 'bored'})} x={780} y={feet('teen', 1.35, 860)} s={1.35} frame={f} />
      <Bubble x={380} y={360} f={f} delay={2} text={'Remember those\nV-Bucks? 😏'} w={560} fs={50} />
      <Pop f={f} delay={cut(d, 0.55)} cx={850} cy={560}><g transform="translate(850 560)"><rect x={-120} y={-45} width={240} height={90} rx={20} fill="#FFD43B" stroke={OL} strokeWidth={6} /><T x={0} y={18} fontSize={46} fill={OL}>AGE 17</T></g></Pop>
    </Scene>
  ),
  // sixth grade: your own locker, finally a big kid
  14: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} camera="push" punch={{at: cut(d, 0.5), z: 1.45, ox: 540, oy: 820}}>
      <g transform="translate(240 520)"><rect x={-90} y={-36} width={180} height={72} rx={12} fill="#FFD43B" stroke={OL} strokeWidth={6} /><T x={0} y={14} fontSize={36} fill={OL}>MY LOCKER</T></g>
      <Character {...ME(11, {expr: 'excited', arms: 'thumbs'})} x={600} y={feet('kid', 1.6, 840)} s={1.6} frame={f} />
      <Sparkles x={600} y={700} frame={f} spread={260} n={5} />
    </Scene>
  ),
  // then in March, school just ends: MARCH 2020 calendar drops, lights go out
  15: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} camera="push">
      <Character {...ME(11, {expr: f < d * 0.4 ? 'happy' : 'surprised'})} x={540} y={feet('kid', 1.6, 860)} s={1.6} frame={f} />
      <rect x={-200} y={-200} width={1480} height={2400} fill="#0B0F2A" opacity={lerp(f, d * 0.45, d * 0.6, 0, 0.55)} />
      <Drop f={f} delay={2}><g transform="translate(540 380) rotate(-3)"><rect x={-230} y={-150} width={460} height={300} rx={20} fill="#fff" stroke={OL} strokeWidth={9} /><rect x={-230} y={-150} width={460} height={100} rx={20} fill="#E2352F" stroke={OL} strokeWidth={9} /><T x={0} y={-80} fontSize={60} fill="#fff">MARCH</T><T x={0} y={90} fontSize={130} fill={OL}>2020</T></g></Drop>
      <Stamp x={540} y={720} f={f} delay={cut(d, 0.55)} text="SCHOOL'S OUT" s={1} w={560} />
    </Scene>
  ),
  // the yearbook arrives in the mailbox
  16: (f, d) => (
    <Scene set="backyard_summer" f={f} d={d} camera="push">
      <Mailbox x={640} y={720} f={f} open={lerp(f, 4, 16, 0, 1)} />
      <Character {...ME(12, {expr: 'curious', arms: 'offerR'})} x={330} y={feet('teen', 1.4, 860)} s={1.4} frame={f} />
    </Scene>
  ),
  // nobody signs it, so you write in it yourself
  17: (f, d) => (
    <Scene set="kitchen_table_top" f={f} d={d} noFloor stage={false} camera="push">
      <g transform="translate(540 900) rotate(-2)">
        <rect x={-470} y={-560} width={940} height={1120} rx={20} fill="#7133F0" stroke={OL} strokeWidth={9} />
        <rect x={-440} y={-530} width={430} height={1060} rx={8} fill="#FFFDF5" stroke={OL} strokeWidth={6} />
        <rect x={10} y={-530} width={430} height={1060} rx={8} fill="#FFFDF5" stroke={OL} strokeWidth={6} />
        <T x={-225} y={-450} fontSize={40} fill="#ADB5BD">SIGNATURES</T>
        {Array.from({length: 10}).map((_, i) => <line key={i} x1={-410} y1={-380 + i * 90} x2={-40} y2={-380 + i * 90} stroke="#E9ECEF" strokeWidth={5} />)}
        <Typed x={50} y={-300} f={f} start={cut(d, 0.45)} text="Have an" fs={56} fill="#3B5BDB" cps={0.9} />
        <Typed x={50} y={-220} f={f} start={cut(d, 0.45) + 8} text="awesome" fs={56} fill="#3B5BDB" cps={0.9} />
        <Typed x={50} y={-140} f={f} start={cut(d, 0.45) + 16} text="summer! ♡" fs={56} fill="#3B5BDB" cps={0.9} />
        <Typed x={150} y={-40} f={f} start={cut(d, 0.45) + 26} text="– me" fs={50} fill="#E2352F" cps={0.8} />
      </g>
      <Pop f={f} delay={4} cx={300} cy={1560}><g transform="translate(300 1560)"><rect x={-200} y={-46} width={400} height={92} rx={46} fill="#fff" stroke={OL} strokeWidth={6} /><T x={0} y={17} fontSize={44} fill="#E2352F">SIGNED: 0</T></g></Pop>
    </Scene>
  ),
  // seventh grade: a wall of black boxes (online class)
  18: (f, d) => (
    <Scene set="bedroom_night" f={f} d={d} camera="push">
      <Laptop x={540} y={620} s={1.0}>
        {['Mr. Diaz', 'Ava', 'Jayden', 'iPad (2)', 'Sunny', 'Noah', 'Brianna', 'You', 'Ethan R.'].map((n, i) => (
          <Tile key={i} x={-360 + (i % 3) * 242} y={-240 + Math.floor(i / 3) * 150} w={236} h={144} name={n} hi={i === 0 && Math.floor(f / 10) % 2 === 0}>
            {i === 0 && <g transform="translate(-242 -170) scale(0.35)"><Character {...teacher({expr: "happy", talk: true})} x={0} y={feet('adult', 1, 0)} s={1} frame={f} seed={3} /></g>}
          </Tile>
        ))}
      </Laptop>
      <Character {...ME(12, {expr: 'bored', arms: 'hold'})} x={540} y={feet('teen', 1.2, 1110)} s={1.2} frame={f} />
    </Scene>
  ),
  // your new best friend is someone you've never met in person
  19: (f, d) => (
    <Scene set="bedroom_night" f={f} d={d} camera="push">
      <Laptop x={540} y={600} s={0.9}>
        <Tile x={-360} y={-240} w={720} h={450} name="SAM ⭐" hi>
          <T x={0} y={-20} fontSize={60} fill="#868E96">CAMERA OFF</T>
        </Tile>
        <g transform="translate(150 -150)"><rect x={-180} y={-40} width={360} height={80} rx={24} fill="#fff" /><text x={-160} y={12} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={OL}>ur my best friend fr</text></g>
      </Laptop>
      <Character {...ME(12, {expr: 'teary_happy', arms: 'hug'})} x={540} y={feet('teen', 1.2, 1110)} s={1.2} frame={f} />
      <Hearts x={540} y={900} frame={f} n={4} />
      <Pop f={f} delay={cut(d, 0.5)} cx={540} cy={1640}><g transform="translate(540 1640)"><rect x={-260} y={-50} width={520} height={100} rx={50} fill="#FFD43B" stroke={OL} strokeWidth={6} /><T x={0} y={18} fontSize={46} fill={OL}>MET IN PERSON: 0</T></g></Pop>
    </Scene>
  ),
  // eighth grade: everyone walks back in a foot taller
  20: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} punch={{at: cut(d, 0.5), z: 1.4, ox: 540, oy: 900}}>
      <Slide f={f} from={-600}><Character {...kidA('teen', {expr: 'smile'})} x={230} y={feet('teen', 1.75, 560)} s={1.75} frame={f} seed={1} /></Slide>
      <Slide f={f} from={600}><Character {...kidC('teen', {expr: 'grin'})} x={850} y={feet('teen', 1.75, 560)} s={1.75} frame={f} seed={3} flip /></Slide>
      <Character {...ME(13, {expr: 'surprised'})} x={540} y={feet('teen', 1.15, 900)} s={1.15} frame={f} />
    </Scene>
  ),
  // you have to relearn every single face
  21: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#E7ECF5" b="#DDE3EF" />
      <Faces f={f} q />
      <Character {...ME(13, {expr: 'confused'})} x={540} y={feet('teen', 1.0, 1000)} s={1.0} frame={f} />
    </Scene>
  ),
  // every line packed, every waitlist full
  22: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} camera="push">
      <g transform="translate(860 480)"><rect x={-150} y={-80} width={300} height={160} rx={16} fill="#E2352F" stroke={OL} strokeWidth={7} /><T x={0} y={-12} fontSize={44} fill="#fff">TRYOUTS</T><T x={0} y={44} fontSize={36} fill="#FFE066">WAITLIST</T></g>
      {Array.from({length: 7}).map((_, i) => {
        const k = [kidA, kidB, kidC][i % 3];
        return <Character key={i} {...(i === 6 ? ME(14, {expr: 'bored'}) : k('teen', {expr: 'neutral', top: ['#2F80ED', '#3CC85A', '#FF7A2F', '#F783AC', '#FFC21A', '#20C997'][i]}))} x={760 - i * 110} y={feet('teen', 0.85 - i * 0.02, 860 + i * 16)} s={0.85 - i * 0.02} frame={f} seed={i} />;
      })}
      <Stamp x={540} y={330} f={f} delay={cut(d, 0.55)} text="FULL" s={1.1} w={360} />
    </Scene>
  ),
  // so you google it
  23: (f, d) => (
    <Scene set="phone_screen" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#D3F9D8" b="#C3F0CA" />
      <Phone x={540} y={900} s={1.6}>
        <rect x={-170} y={-330} width={340} height={660} fill="#fff" />
        <T x={0} y={-200} fontSize={52} fill="#4DABF7">Search</T>
        <rect x={-150} y={-150} width={300} height={70} rx={35} fill="#fff" stroke="#ADB5BD" strokeWidth={4} />
        <Typed x={-130} y={-104} f={f} text="why so many 2008 kids" fs={21} cps={1.6} />
      </Phone>
      <Hands y={120} />
    </Scene>
  ),
  // 2007 biggest baby year in US history, 2008 right after (CDC births, millions)
  24: (f, d) => {
    const yrs: [number, number][] = [[2003, 4.09], [2004, 4.112], [2005, 4.138], [2006, 4.266], [2007, 4.316], [2008, 4.248], [2009, 4.131], [2010, 3.999]];
    return (
      <Scene set="infographic" f={f} d={d} noFloor stage={false} camera="push">
        <rect x={0} y={0} width={1080} height={1920} fill="#F3F0FF" />
        <rect x={70} y={380} width={940} height={1080} rx={40} fill="#fff" stroke={OL} strokeWidth={9} />
        <rect x={70} y={380} width={940} height={150} rx={40} fill="#7133F0" stroke={OL} strokeWidth={9} />
        <T x={540} y={478} fontSize={60} fill="#fff">US BIRTHS (CDC)</T>
        {yrs.map(([y, v], i) => {
          const h = (v - 3.85) * 1200 * lerp(f, 3 + i * 2, 13 + i * 2, 0, 1);
          const hi = y === 2007 || y === 2008;
          return (
            <g key={y}>
              <rect x={120 + i * 110} y={1300 - h} width={84} height={h} rx={8} fill={y === 2008 ? '#FFD43B' : y === 2007 ? '#FF8FB8' : '#D0BFFF'} stroke={OL} strokeWidth={hi ? 6 : 3} />
              <T x={162 + i * 110} y={1350} fontSize={30} fill={hi ? OL : '#868E96'}>{`'${String(y).slice(2)}`}</T>
            </g>
          );
        })}
        <line x1={100} y1={1302} x2={990} y2={1302} stroke={OL} strokeWidth={7} />
        <Pop f={f} delay={cut(d, 0.15)} cx={602} cy={660}><g transform="translate(602 680)"><path d="M -50 20 L -50 -30 L -25 0 L 0 -40 L 25 0 L 50 -30 L 50 20 Z" fill="#FFD43B" stroke={OL} strokeWidth={6} /><T x={0} y={-60} fontSize={44} fill="#E2352F">#1 EVER</T></g></Pop>
        <Pop f={f} delay={cut(d, 0.6)} cx={716} cy={770}><g transform="translate(716 772)"><rect x={-62} y={-36} width={124} height={72} rx={20} fill="#FFD43B" stroke={OL} strokeWidth={6} /><T x={0} y={14} fontSize={40} fill={OL}>YOU</T></g></Pop>
      </Scene>
    );
  },
  // over four million of you: babies multiplying + counter
  25: (f, d) => {
    const n = Math.min(24, Math.floor(f / 1.5) + 1);
    return (
      <Scene set="infographic" f={f} d={d} noFloor stage={false} camera="push">
        <Stripes a="#FFF3BF" b="#FFEC99" />
        {Array.from({length: n}).map((_, i) => <Newborn key={i} x={135 + (i % 5) * 202 + (Math.floor(i / 5) % 2) * 50} y={500 + Math.floor(i / 5) * 230} s={0.62} f={f + i * 5} />)}
        <g transform="translate(540 1680)"><rect x={-380} y={-80} width={760} height={160} rx={40} fill="#7133F0" stroke={OL} strokeWidth={8} /><T x={0} y={30} fontSize={84} fill="#fff">{Math.round(lerp(f, 0, d * 0.8, 0, 4247694)).toLocaleString('en-US')}</T></g>
      </Scene>
    );
  },
  // at 16 you quote a Vine
  26: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} camera="push">
      <Character {...ME(16, {expr: 'grin', arms: 'raiseR', talk: f < d * 0.8})} x={380} y={feet('teen', 1.55, 800)} s={1.55} frame={f} />
      <Bubble x={640} y={360} f={f} delay={4} text={'"What are\nthose?!"'} w={460} fs={60} tail="l" />
    </Scene>
  ),
  // the freshmen just blink, you're the old one now
  27: (f, d) => {
    const c = cut(d, 0.55);
    if (f < c) return (
      <Scene set="school_hallway" f={f} d={c} camera="push">
        <Character {...kidB('kid', {expr: 'neutral', top: '#20C997'})} x={360} y={feet('kid', 1.5, 820)} s={1.5} frame={f % 20 < 3 ? 72 : 0} seed={0} still />
        <Character {...kidA('kid', {expr: 'neutral', top: '#F783AC'})} x={720} y={feet('kid', 1.5, 820)} s={1.5} frame={f % 20 < 3 ? 72 : 0} seed={0} still />
        <Bubble x={540} y={380} f={f} delay={3} text="..." w={240} fs={80} />
      </Scene>
    );
    return (
      <Scene set="school_hallway" f={f - c} d={d - c} camera="push">
        <Character {...ME(16, {expr: 'awkward'})} x={540} y={feet('teen', 2.0, 760)} s={2.0} frame={f} />
        <path d="M 760 520 q 18 30 0 48 q -18 -18 0 -48" fill="#74C0FC" stroke={OL} strokeWidth={4} />
        <Stamp x={540} y={330} f={f - c} delay={2} text="THE OLD ONE" s={0.9} w={520} />
      </Scene>
    );
  },
  // June 2026: cap and gown, caps in the air
  28: (f, d) => (
    <Scene set="backyard_summer" f={f} d={d} camera="push" front={<Confetti x={540} y={200} frame={f} n={30} />}>
      <g transform="translate(540 330) rotate(-2)"><rect x={-330} y={-75} width={660} height={150} rx={26} fill="#E2352F" stroke={OL} strokeWidth={8} /><T x={0} y={26} fontSize={74} fill="#fff">JUNE 2026</T></g>
      <Character {...kidA('teen', {expr: 'grin', top: '#212529', arms: 'raiseL'})} x={200} y={feet('teen', 1.1, 900)} s={1.1} frame={f} seed={1} />
      <Character {...kidB('teen', {expr: 'grin', top: '#212529', arms: 'raiseR'})} x={880} y={feet('teen', 1.1, 900)} s={1.1} frame={f} seed={2} />
      <Character {...ME(18, {expr: 'excited', arms: 'raiseR', top: '#212529', hoodie: false})} x={540} y={feet('teen', 1.3, 860)} s={1.3} frame={f} />
      <GradCap x={540} y={725} s={1.05} rot={-6} />
      <GradCap x={200} y={790} s={0.85} rot={5} /><GradCap x={880} y={790} s={0.85} rot={-4} />
      {[0, 1, 2].map((i) => <GradCap key={i} x={240 + i * 300} y={620 - ((f * 9 + i * 90) % 500)} s={0.7} rot={f * 8 + i * 60} />)}
    </Scene>
  ),
  // mom digs something out of her purse
  29: (f, d) => (
    <Scene set="backyard_summer" f={f} d={d} camera="push" punch={{at: cut(d, 0.5), z: 1.5, ox: 600, oy: 1000}}>
      <Character {...mom({expr: 'sly', arms: 'hold'})} x={420} y={feet('adult', 1.45, 760)} s={1.45} frame={f} seed={4} />
      <g transform={`translate(640 1060) rotate(${Math.sin(f / 2) * 6})`}>
        <path d="M -60 -120 Q 0 -200 60 -120" stroke={OL} strokeWidth={12} fill="none" />
        <rect x={-150} y={-120} width={300} height={220} rx={30} fill="#C2255C" stroke={OL} strokeWidth={8} />
        <circle cx={0} cy={-40} r={12} fill="#FFD43B" stroke={OL} strokeWidth={4} />
      </g>
      <Sparkles x={640} y={900} frame={f} spread={160} n={4} />
    </Scene>
  ),
  // the kindergarten poster, class of 2026, a little wrinkled
  30: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#FFE3EC" b="#FFD6E3" />
      <Float f={f} amp={6}><Poster x={540} y={820} s={1.85} year="2026" wrinkled rot={-4} /></Float>
      <Hands skin="#E8B48A" sleeve="#FF6F91" y={-40} />
      <Sparkles x={540} y={820} frame={f} spread={420} n={6} />
    </Scene>
  ),
  // "they took away half of everything... you still made it": hug
  31: (f, d) => (
    <Scene set="backyard_summer" f={f} d={d} camera="push" punch={{at: cut(d, 0.55), z: 1.45, ox: 540, oy: 800}}>
      <Character {...mom({expr: 'teary_happy', arms: 'hug', talk: true})} x={400} y={feet('adult', 1.4, 760)} s={1.4} frame={f} seed={4} />
      <Character {...ME(18, {expr: 'teary_happy', arms: 'hug', top: '#212529', hoodie: false})} x={680} y={feet('teen', 1.4, 820)} s={1.4} frame={f} flip />
      <GradCap x={680} y={672} s={1.1} rot={6} />
      <Hearts x={540} y={620} frame={f} n={5} />
    </Scene>
  ),
  // your little cousin starts kindergarten
  32: (f, d) => (
    <Scene set="classroom" f={f} d={d} camera="push">
      <Board title="KINDERGARTEN" sub="FALL 2026" />
      <Character {...cousinB({expr: 'excited', arms: 'wave', sweater: false, top: '#FFC21A'})} x={420} y={feet('kid', 1.35, 1000)} s={1.35} frame={f} seed={9} />
      <Character {...ME(18, {expr: 'warm', arms: 'thumbs'})} x={820} y={feet('teen', 1.2, 880)} s={1.2} frame={f} />
    </Scene>
  ),
  // her poster says class of 2039
  33: (f, d) => (
    <Scene set="classroom" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#FCE9C8" b="#F7DFB4" />
      <Drop f={f} delay={2}><Poster x={540} y={840} s={1.85} year="2039" rot={3} color="#B2F2BB" /></Drop>
      <Sparkles x={540} y={840} frame={f} spread={420} n={6} />
    </Scene>
  ),
  // "that's so far away," she says. you laugh.
  34: (f, d) => (
    <Scene set="classroom" f={f} d={d} camera="push" punch={{at: cut(d, 0.55), z: 1.45, ox: 820, oy: 760}}>
      <Board title="KINDERGARTEN" sub="FALL 2026" />
      <Character {...cousinB({expr: 'surprised', talk: f < d * 0.5, sweater: false, top: '#FFC21A'})} x={360} y={feet('kid', 1.35, 1000)} s={1.35} frame={f} seed={9} />
      <Bubble x={360} y={560} f={f} delay={2} text={'So far\naway!'} w={380} fs={64} />
      <Character {...ME(18, {expr: f < d * 0.5 ? 'smile' : 'grin'})} x={820} y={feet('teen', 1.2, 880)} s={1.2} frame={f} />
      {f > d * 0.55 && [0, 1].map((i) => <T key={i} x={940 + i * 50} y={620 - i * 60} fontSize={56} fill="#FFD43B" stroke={OL} strokeWidth={6} paintOrder="stroke">HA</T>)}
    </Scene>
  ),
  // so far away? it really isn't: the two posters side by side
  35: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#E5DBFF" b="#D9CCFF" />
      <Poster x={300} y={620} s={0.95} year="2026" wrinkled rot={-6} />
      <Poster x={780} y={1060} s={0.95} year="2039" rot={5} color="#B2F2BB" />
      <path d={`M 420 820 Q 620 860 ${lerp(f, 2, 18, 430, 700)} ${lerp(f, 2, 18, 830, 900)}`} stroke={OL} strokeWidth={10} fill="none" strokeDasharray="22 16" />
      <Character {...ME(18, {expr: 'warm'})} x={280} y={feet('teen', 1.05, 1420)} s={1.05} frame={f} />
    </Scene>
  ),
  // CTA: born in 2008? drop your class year
  36: (f, d) => (
    <Scene set="backyard_summer" f={f} d={d} camera="push">
      <Character {...ME(18, {expr: f < d * 0.45 ? 'wink' : 'curious', arms: 'offerR', top: '#212529', hoodie: false})} x={540} y={feet('teen', 2.4, 760)} s={2.4} frame={f} />
      <GradCap x={540} y={470} s={2.0} rot={-6} />
      <Pop f={f} delay={2} cx={540} cy={1500}><g transform="translate(540 1500) rotate(-3)"><rect x={-330} y={-80} width={660} height={160} rx={30} fill="#7133F0" stroke={OL} strokeWidth={8} /><T x={0} y={30} fontSize={80} fill="#fff">BORN 2008?</T></g></Pop>
      <Question x={900} y={300} f={f} delay={cut(d, 0.4)} />
    </Scene>
  ),
};

type M = (f: number, d: number, split: number) => React.ReactNode;
export const MERGES: Record<number, number> = {};
export const MERGED: Record<number, M> = {};
// soft fades only where time jumps (new school chapter), everything else hard-cuts like the reference
export const FADE_INTO = new Set([9, 14, 18, 22, 26, 28, 32]);
