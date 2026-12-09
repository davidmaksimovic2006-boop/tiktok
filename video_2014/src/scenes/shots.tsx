import React from 'react';
import {interpolate, Easing} from 'remotion';
import {Scene, Pop, Slide, Drop, Float, feet} from './Scene';
import {Character, Newborn, you, mom, dad, sibling, kidA, kidB, kidC, teacher, CharProps} from '../../../shared/cast';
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
const GradCap: React.FC<{x: number; y: number; s?: number; rot?: number; c?: string}> = ({x, y, s = 1, rot = 0, c = '#343A40'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -70 -6 L -70 30 Q 0 52 70 30 L 70 -6 Z" fill={c === '#343A40' ? '#212529' : c} stroke={OL} strokeWidth={6} />
    <path d="M 0 -50 L 130 -6 L 0 38 L -130 -6 Z" fill={c} stroke={OL} strokeWidth={6} strokeLinejoin="round" />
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

// ------------------------------------------------------------------ props for 2014
const Boots: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {[-45, 45].map((bx) => (
      <g key={bx} transform={`translate(${bx} 0)`}>
        <path d="M -32 -120 L 26 -120 L 26 -20 L 62 -10 Q 74 0 64 30 L -32 30 Z" fill="#FFD43B" stroke={OL} strokeWidth={6} strokeLinejoin="round" />
        <rect x={-36} y={-130} width={66} height={20} rx={8} fill="#FAB005" stroke={OL} strokeWidth={5} />
        <rect x={-32} y={20} width={96} height={12} rx={5} fill="#E67700" stroke={OL} strokeWidth={4} />
      </g>
    ))}
  </g>
);
const Tooth: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -30 -30 Q -32 -52 -10 -50 Q 0 -44 10 -50 Q 32 -52 30 -30 Q 28 0 20 30 Q 14 42 8 24 Q 0 8 -8 24 Q -14 42 -20 30 Q -28 0 -30 -30 Z" fill="#fff" stroke={OL} strokeWidth={5} /></g>
);
const KeepBox: React.FC<{x: number; y: number; s?: number; open?: number; f?: number; items?: number}> = ({x, y, s = 1, open = 1, f = 0, items = 3}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {items >= 3 && <Boots x={60} y={-90 + (1 - open) * 120} s={0.8} rot={8} />}
    {items >= 2 && <Tooth x={-30} y={-80 + (1 - open) * 120} s={0.9} />}
    {items >= 1 && <GradCap x={-110} y={-100 + (1 - open) * 120} s={0.8} rot={-14} c="#9775FA" />}
    <path d="M -230 -60 L 230 -60 L 210 170 L -210 170 Z" fill="#D9A066" stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <path d={`M -230 -60 L ${-260 - 40 * open} ${-60 - 70 * open} L -60 ${-60 - 70 * open} L -20 -60 Z`} fill="#C88A50" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M 230 -60 L ${260 + 40 * open} ${-60 - 70 * open} L 60 ${-60 - 70 * open} L 20 -60 Z`} fill="#C88A50" stroke={OL} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-100} y={20} width={200} height={84} rx={12} fill="#fff" stroke={OL} strokeWidth={6} transform="rotate(-3)" />
    <T x={0} y={80} fontSize={56} fill="#E2352F" transform="rotate(-3)">KEEP!</T>
  </g>
);
const Cubbies: React.FC<{f: number; boots?: boolean; dark?: number}> = ({f, boots = true, dark = 0}) => {
  const names = ['MIA', 'LEO', 'ZOE', 'SAM', 'ME', 'AVA'];
  return (
    <g>
      <rect x={120} y={380} width={840} height={660} rx={14} fill="#B5743A" stroke={OL} strokeWidth={9} />
      {names.map((n, i) => {
        const cx = 150 + (i % 3) * 265, cy = 410 + Math.floor(i / 3) * 310;
        return (
          <g key={n}>
            <rect x={cx} y={cy} width={245} height={290} rx={8} fill="#7A4A1E" stroke={OL} strokeWidth={6} />
            <rect x={cx + 50} y={cy + 12} width={145} height={44} rx={8} fill={n === 'ME' ? '#FFD43B' : '#fff'} stroke={OL} strokeWidth={4} />
            <T x={cx + 122} y={cy + 46} fontSize={30} fill={OL}>{n}</T>
            {n !== 'ME' && <rect x={cx + 70} y={cy + 110} width={105} height={130} rx={20} fill={['#4DABF7', '#69DB7C', '#F783AC', '#FFA94D', '', '#9775FA'][i]} stroke={OL} strokeWidth={5} opacity={1 - dark} />}
            {n === 'ME' && boots && <Boots x={cx + 122} y={cy + 255} s={0.85} />}
          </g>
        );
      })}
    </g>
  );
};
const Car: React.FC<{x: number; y: number; s?: number; c: string; f: number; balloons?: boolean; flip?: boolean}> = ({x, y, s = 1, c, f, balloons, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {balloons && [[-60, '#FF6B6B'], [0, '#FFD43B'], [60, '#4DABF7']].map(([bx, bc], i) => <g key={i}><line x1={bx as number} y1={-170} x2={-10} y2={-100} stroke={OL} strokeWidth={3} /><ellipse cx={bx as number} cy={-210 + Math.sin(f / 6 + i) * 6} rx={34} ry={42} fill={bc as string} stroke={OL} strokeWidth={5} /></g>)}
    <path d="M -200 0 L -200 -60 Q -190 -80 -150 -84 L -100 -150 L 90 -150 L 150 -84 Q 200 -80 205 -40 L 205 0 Z" fill={c} stroke={OL} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -80 -136 L 0 -136 L 0 -88 L -120 -88 Z M 20 -136 L 82 -136 L 120 -88 L 20 -88 Z" fill="#A5D8FF" stroke={OL} strokeWidth={5} />
    {[-120, 120].map((wx) => <g key={wx}><circle cx={wx} cy={4} r={42} fill="#343A40" stroke={OL} strokeWidth={6} /><circle cx={wx} cy={4} r={16} fill="#ADB5BD" /></g>)}
  </g>
);
const Mask: React.FC<{x: number; headY: number; age: 'kid' | 'teen' | 'adult'; s: number; c?: string}> = ({x, headY, age, s, c = '#A5D8FF'}) => {
  const R = age === 'kid' ? 100 : age === 'teen' ? 104 : 108;
  return <g transform={`translate(${x} ${headY + 0.36 * R * s}) scale(${s})`}><path d={`M ${-0.62 * R} -26 Q 0 -44 ${0.62 * R} -26 L ${0.55 * R} 30 Q 0 58 ${-0.55 * R} 30 Z`} fill={c} stroke={OL} strokeWidth={5} /><line x1={-0.5 * R} y1={0} x2={0.5 * R} y2={0} stroke="#74C0FC" strokeWidth={4} /></g>;
};
const Pill: React.FC<{x: number; y: number; f: number; delay?: number; text: string; w?: number; c?: string; fs?: number}> = ({x, y, f, delay = 0, text, w = 420, c = '#FFD43B', fs = 48}) => (
  <Pop f={f} delay={delay} cx={x} cy={y}><g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-50} width={w} height={100} rx={50} fill={c} stroke={OL} strokeWidth={7} /><T x={0} y={fs * 0.36} fontSize={fs} fill={OL}>{text}</T></g></Pop>
);
const Rack: React.FC<{x: number; label: string; big?: boolean; c: string[]}> = ({x, label, big, c}) => (
  <g>
    <rect x={x - 190} y={520} width={380} height={14} fill="#868E96" stroke={OL} strokeWidth={5} />
    <rect x={x - 194} y={520} width={14} height={640} fill="#868E96" stroke={OL} strokeWidth={5} /><rect x={x + 180} y={520} width={14} height={640} fill="#868E96" stroke={OL} strokeWidth={5} />
    <g transform={`translate(${x} 440)`}><rect x={-130} y={-44} width={260} height={88} rx={14} fill="#fff" stroke={OL} strokeWidth={6} /><T x={0} y={16} fontSize={46} fill={OL}>{label}</T></g>
    {c.map((col, i) => <g key={i} transform={`translate(${x - 120 + i * 80} 534)`}><path d={big ? 'M -34 0 L 34 0 L 50 40 L 40 300 L -40 300 L -50 40 Z' : 'M -26 0 L 26 0 L 38 30 L 30 140 L -30 140 L -38 30 Z'} fill={col} stroke={OL} strokeWidth={5} /></g>)}
  </g>
);

// ------------------------------------------------------------------ shots
// "you": our recurring hero (space buns, purple star hoodie), born in 2014
const ME = (age: number, extra: Partial<P> = {}) => you(age, extra);
const cut = (d: number, k: number) => Math.round(d * k);
const DAUGHTER = (extra: Partial<P> = {}) => you(5, {top: '#FF8FB8', hoodie: false, bottom: '#FFC21A', ...extra});
const SISTER = (extra: Partial<P> = {}) => sibling(30, {hair: 'long', ...extra});

export const SHOTS: Record<number, R> = {
  // HOOK: the KEEP box (boots, tooth, paper hat) + BORN 2014 tag slams in
  1: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#FFF1D2" b="#FBE6BC" />
      <rect x={0} y={1250} width={1080} height={700} fill="#C98B52" stroke={OL} strokeWidth={8} />
      <Character {...ME(5, {expr: 'excited', arms: 'raiseR'})} x={540} y={feet('kid', 1.7, 760)} s={1.7} frame={f} />
      <KeepBox x={540} y={1250} s={1.7} open={lerp(f, 0, 8, 0.3, 1)} f={f} />
      <Slide f={f} from={900} delay={3} dur={7}>
        <g transform={`translate(560 420) rotate(${-4 + Math.sin(f / 7) * 2})`}>
          <rect x={-290} y={-85} width={580} height={170} rx={22} fill="#FFF9DB" stroke={OL} strokeWidth={9} />
          <T x={0} y={36} fontSize={104} fill={OL}>BORN 2014</T>
        </g>
      </Slide>
    </Scene>
  ),
  // that's the last time you ever see that cubby: lights go out, boots left behind
  6: (f, d) => (
    <Scene set="classroom" f={f} d={d} noFloor stage={false} camera="pull">
      <Stripes a="#FCE9C8" b="#F7DFB4" />
      <rect x={0} y={1080} width={1080} height={900} fill="#C98B52" stroke={OL} strokeWidth={8} />
      <Cubbies f={f} dark={lerp(f, d * 0.2, d * 0.6, 0, 0.6)} />
      <rect x={-100} y={-100} width={1280} height={2200} fill="#0B0F2A" opacity={lerp(f, d * 0.2, d * 0.6, 0, 0.7)} />
      <ellipse cx={537} cy={865} rx={170} ry={190} fill="#FFF3BF" opacity={lerp(f, d * 0.3, d * 0.6, 0, 0.25)} />
      <Pill x={540} y={1500} f={f} delay={cut(d, 0.55)} text="SCHOOL CLOSED" w={500} c="#FF8787" />
      {f > d * 0.35 && <g stroke="#E2352F" strokeWidth={30} strokeLinecap="round"><line x1={430} y1={735} x2={430 + lerp(f, d * 0.35, d * 0.47, 0, 215)} y2={735 + lerp(f, d * 0.35, d * 0.47, 0, 260)} />{f > d * 0.47 && <line x1={645} y1={735} x2={645 - lerp(f, d * 0.47, d * 0.59, 0, 215)} y2={735 + lerp(f, d * 0.47, d * 0.59, 0, 260)} />}</g>}
    </Scene>
  ),
  // first grade is a screen
  11: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} camera="push">
      <Laptop x={540} y={600} s={0.8}>
        {['Ms. Rivera', 'Leo', 'Zoe', 'Sam', 'Mia', 'Ava'].map((n, i) => <Tile key={i} x={-360 + (i % 3) * 242} y={-240 + Math.floor(i / 3) * 228} w={236} h={222} name={n} hi={i === 0} />)}
      </Laptop>
      <Character {...ME(7, {expr: 'bored', arms: 'hold'})} x={540} y={feet('kid', 1.25, 1010)} s={1.25} frame={f} />
      <Pill x={540} y={1640} f={f} delay={cut(d, 0.4)} text="1ST GRADE · 2020" w={560} />
    </Scene>
  ),
  // tooth falls out mid-lesson, show the camera — you're muted
  12: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#E7ECF5" b="#DDE3EF" />
      <Laptop x={540} y={860} s={1.2}>
        <Tile x={-360} y={-240} w={740} h={450} name="Me" hi>
          <clipPath id="t12"><rect x={-360} y={-240} width={740} height={450} /></clipPath>
          <g clipPath="url(#t12)"><rect x={-360} y={-240} width={740} height={450} fill="#FFE8CC" /><Character {...ME(7, {expr: 'grin', arms: 'raiseR', holdItem: <Tooth x={0} y={-10} s={1.1} />})} x={0} y={feet('kid', 1.3, -40)} s={1.3} frame={f} /></g>
        </Tile>
        {f > d * 0.6 && <g transform={`translate(270 140) scale(${popScale(f, Math.round(d * 0.6), 6) || 1})`}><circle r={52} fill="#E2352F" stroke={OL} strokeWidth={6} /><rect x={-14} y={-34} width={28} height={48} rx={14} fill="#fff" /><line x1={-34} y1={-34} x2={34} y2={34} stroke="#fff" strokeWidth={9} /></g>}
      </Laptop>
      <Pill x={540} y={1460} f={f} delay={cut(d, 0.65)} text="YOU'RE ON MUTE" w={520} c="#FF8787" />
    </Scene>
  ),
  // second grade, every face behind a mask
  13: (f, d) => (
    <Scene set="classroom" f={f} d={d} camera="push">
      <Board title="2ND GRADE" />
      {[[220, kidA, '#A5D8FF'], [540, null, '#B197FC'], [860, kidB, '#FFC9DE']].map(([x, k, mc], i) => {
        const s = i === 1 ? 1.2 : 1.05, hy = i === 1 ? 960 : 980;
        return (
          <g key={i}>
            <Character {...(k ? (k as typeof kidA)('kid', {expr: 'neutral'}) : ME(8, {expr: 'neutral'}))} x={x as number} y={feet('kid', s, hy)} s={s} frame={f} seed={i} still />
            <Mask x={x as number} headY={hy} age="kid" s={s} c={mc as string} />
          </g>
        );
      })}
    </Scene>
  ),
  // masks come off: your front teeth have grown back
  14: (f, d) => (
    <Scene set="classroom" f={f} d={d} camera="push" punch={{at: cut(d, 0.45), z: 1.5, ox: 540, oy: 760}}>
      <Board title="2ND GRADE" />
      <Character {...ME(8, {expr: f < d * 0.3 ? 'neutral' : 'grin'})} x={540} y={feet('kid', 1.5, 900)} s={1.5} frame={f} />
      {f < d * 0.3 && <Mask x={540} headY={900} age="kid" s={1.5} c="#B197FC" />}
      {f >= d * 0.3 && <g transform={`translate(${540 + lerp(f, d * 0.3, d * 0.45, 0, 380)} ${1000 + lerp(f, d * 0.3, d * 0.45, 0, 500)}) rotate(${f * 10})`}><Mask x={0} headY={0} age="kid" s={1.5} c="#B197FC" /></g>}
      {f >= d * 0.45 && <Sparkles x={540} y={980} frame={f} spread={180} n={5} />}
    </Scene>
  ),
  // no one at school ever saw the gap
  15: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#FFF3BF" b="#FFEC99" />
      <g transform="translate(540 860) rotate(-4)">
        <rect x={-380} y={-460} width={760} height={900} fill="#fff" stroke={OL} strokeWidth={9} />
        <rect x={-340} y={-420} width={680} height={700} fill="#FFE8CC" />
        <clipPath id="photo15"><rect x={-340} y={-420} width={680} height={700} /></clipPath>
        <g clipPath="url(#photo15)">
          <Character {...ME(7, {expr: 'grin'})} x={0} y={feet('kid', 1.9, -90)} s={1.9} frame={f} still />
        </g>
        <T x={0} y={380} fontSize={50} fill={OL}>GAP TOOTH · 2020</T>
      </g>
      <Pill x={540} y={1550} f={f} delay={cut(d, 0.35)} text="SEEN AT SCHOOL: 0" w={560} c="#FF8787" />
    </Scene>
  ),
  // "oh, you wouldn't remember. you were too little."
  16: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} camera="push">
      <Character {...mom({expr: 'pitying', arms: 'wave', talk: f < d * 0.8})} x={320} y={feet('adult', 1.35, 800)} s={1.35} frame={f} seed={4} />
      <Character {...ME(9, {expr: f < d * 0.5 ? 'hopeful' : 'deadpan'})} x={790} y={feet('kid', 1.4, 960)} s={1.4} frame={f} />
      <Bubble x={380} y={380} f={f} delay={cut(d, 0.15)} text={"Oh, you wouldn't\nremember!"} w={560} fs={52} />
    </Scene>
  ),
  // at 9, skincare on the Santa list
  17: (f, d) => (
    <Scene set="living_room_tree" f={f} d={d} camera="push">
      <Character {...ME(9, {expr: 'excited', arms: 'hold', hat: 'santa'})} x={300} y={feet('kid', 1.35, 900)} s={1.35} frame={f} />
      <g transform="translate(730 760) rotate(4)">
        <rect x={-220} y={-330} width={440} height={660} rx={10} fill="#FFFDF5" stroke={OL} strokeWidth={8} />
        <T x={0} y={-250} fontSize={50} fill="#E2352F">DEAR SANTA</T>
        <Typed x={-190} y={-150} f={f} text="1. glow serum" fs={40} cps={1.2} />
        <Typed x={-190} y={-70} f={f} start={12} text="2. face mask" fs={40} cps={1.2} />
        <Typed x={-190} y={10} f={f} start={24} text="3. moisturizer" fs={40} cps={1.2} />
        <Typed x={-190} y={90} f={f} start={36} text="4. lip oil" fs={40} cps={1.2} />
      </g>
    </Scene>
  ),
  // no wrinkles, barely pores: mirror + magnifier
  18: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#FFDEEB" b="#FCC2D7" />
      <ellipse cx={540} cy={780} rx={400} ry={500} fill="#E7F5FF" stroke="#C2A878" strokeWidth={28} />
      <ellipse cx={540} cy={780} rx={400} ry={500} fill="none" stroke={OL} strokeWidth={7} />
      <Character {...ME(9, {expr: 'focused'})} x={540} y={feet('kid', 2.2, 720)} s={2.2} frame={f} />
      <g transform={`translate(${lerp(f, 0, d, 380, 700)} ${760 + Math.sin(f / 5) * 20})`}>
        <line x1={70} y1={70} x2={170} y2={170} stroke="#8D5A2B" strokeWidth={30} strokeLinecap="round" />
        <circle r={110} fill="#fff" fillOpacity={0.35} stroke={OL} strokeWidth={14} />
      </g>
      <rect x={0} y={1400} width={1080} height={520} fill="#F783AC" stroke={OL} strokeWidth={8} />
      {['#74C0FC', '#FFD43B', '#B197FC', '#69DB7C'].map((c, i) => <g key={i} transform={`translate(${260 + i * 190} 1380)`}><rect x={-38} y={-130} width={76} height={130} rx={14} fill={c} stroke={OL} strokeWidth={6} /><rect x={-20} y={-165} width={40} height={36} rx={6} fill="#fff" stroke={OL} strokeWidth={5} /></g>)}
    </Scene>
  ),
  // sixth grade: teacher outlaws two numbers
  19: (f, d) => (
    <Scene set="classroom" f={f} d={d} camera="push">
      <rect x={150} y={360} width={780} height={420} rx={14} fill="#1F5F46" stroke="#B5743A" strokeWidth={24} />
      <T x={540} y={630} fontSize={230} fill="#fff">6 7</T>
      {f > d * 0.35 && <g stroke="#E2352F" strokeWidth={26} strokeLinecap="round" opacity={0.9}><line x1={260} y1={420} x2={260 + lerp(f, d * 0.35, d * 0.45, 0, 560)} y2={420 + lerp(f, d * 0.35, d * 0.45, 0, 300)} />{f > d * 0.45 && <line x1={820} y1={420} x2={820 - lerp(f, d * 0.45, d * 0.55, 0, 560)} y2={420 + lerp(f, d * 0.45, d * 0.55, 0, 300)} />}</g>}
      <Character {...teacher({expr: 'worried', arms: 'raiseR'})} x={260} y={feet('adult', 1.25, 900)} s={1.25} frame={f} seed={3} />
      <Character {...ME(11, {expr: 'sly'})} x={780} y={feet('kid', 1.35, 990)} s={1.35} frame={f} />
    </Scene>
  ),
  // so you google it
  20: (f, d) => (
    <Scene set="phone_screen" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#D3F9D8" b="#C3F0CA" />
      <Phone x={540} y={900} s={1.6}>
        <rect x={-170} y={-330} width={340} height={660} fill="#fff" />
        <T x={0} y={-200} fontSize={52} fill="#4DABF7">Search</T>
        <rect x={-150} y={-150} width={300} height={70} rx={35} fill="#fff" stroke="#ADB5BD" strokeWidth={4} />
        <Typed x={-130} y={-104} f={f} text="what does 6 7 mean" fs={24} cps={1.8} />
      </Phone>
      <Hands y={120} />
    </Scene>
  ),
  // a dictionary named it word of the year, then admitted it means nothing
  21: (f, d) => (
    <Scene set="infographic" f={f} d={d} noFloor stage={false} camera="push">
      <rect x={0} y={0} width={1080} height={1920} fill="#1E2A6B" />
      <g transform="translate(540 620) rotate(-2)">
        <rect x={-400} y={-260} width={800} height={520} rx={30} fill="#fff" stroke={OL} strokeWidth={9} />
        <rect x={-400} y={-260} width={800} height={120} rx={30} fill="#E2352F" stroke={OL} strokeWidth={9} />
        <T x={0} y={-180} fontSize={50} fill="#fff">WORD OF THE YEAR · 2025</T>
        <T x={0} y={20} fontSize={170} fill={OL}>6-7</T>
        {f > d * 0.5 && <g opacity={lerp(f, d * 0.5, d * 0.5 + 5, 0, 1)}><T x={0} y={180} fontSize={56} fill="#868E96">meaning: ???</T></g>}
      </g>
      <Character {...ME(11, {expr: f < d * 0.5 ? 'curious' : 'confused', arms: 'hold'})} x={540} y={feet('kid', 1.4, 1280)} s={1.4} frame={f} />
      {f > d * 0.55 && <Question x={860} y={1080} f={f} delay={cut(d, 0.55)} />}
    </Scene>
  ),
  // finish sixth, move up to seventh
  22: (f, d) => (
    <Scene set="backyard_summer" f={f} d={d} camera="push">
      <Character {...ME(12, {expr: 'happy', arms: 'thumbs'})} x={540} y={feet('teen', 1.45, 840)} s={1.45} frame={f} />
      <g transform="translate(540 1230) rotate(-3)"><rect x={-200} y={-70} width={400} height={140} rx={12} fill="#2B3A2F" stroke="#B5743A" strokeWidth={12} /><T x={0} y={-10} fontSize={34} fill="#fff">FIRST DAY OF</T><T x={0} y={45} fontSize={52} fill="#FFE066">7th GRADE</T></g>
    </Scene>
  ),
  // dad saved that joke all summer
  23: (f, d) => {
    const up = Math.floor(f / 5) % 2 === 0;
    return (
      <Scene set="backyard_summer" f={f} d={d} camera="push">
        <Character {...dad({expr: 'grin', arms: up ? 'raiseR' : 'raiseL', talk: true})} x={360} y={feet('adult', 1.4, 760)} s={1.4} frame={f} seed={31} />
        <Character {...ME(12, {expr: 'deadpan'})} x={810} y={feet('teen', 1.3, 880)} s={1.3} frame={f} />
        <Bubble x={420} y={330} f={f} delay={3} text="SIX... SEVEN!" w={520} fs={64} />
      </Scene>
    );
  },
  // at 12 the theme park charges you as an adult
  24: (f, d) => (
    <Scene set="city_street" f={f} d={d} camera="push">
      <rect x={-200} y={-200} width={1480} height={1390} fill="#A5D8FF" />
      <g transform={`translate(830 520) rotate(${f * 1.5})`}>
        <circle r={260} fill="none" stroke="#F783AC" strokeWidth={14} />
        {Array.from({length: 8}).map((_, i) => { const a = (i / 8) * Math.PI * 2; return <g key={i}><line x1={0} y1={0} x2={Math.cos(a) * 260} y2={Math.sin(a) * 260} stroke="#F783AC" strokeWidth={8} /><circle cx={Math.cos(a) * 260} cy={Math.sin(a) * 260} r={34} fill={['#FFD43B', '#69DB7C', '#4DABF7', '#9775FA'][i % 4]} stroke={OL} strokeWidth={5} /></g>; })}
      </g>
      <Character {...ME(12, {expr: 'surprised'})} x={360} y={feet('teen', 1.5, 820)} s={1.5} frame={f} />
      <Pop f={f} delay={cut(d, 0.35)} cx={540} cy={1250}><g transform="translate(540 1250) rotate(-5)"><rect x={-260} y={-90} width={520} height={180} rx={18} fill="#FFD43B" stroke={OL} strokeWidth={8} strokeDasharray="0" /><T x={0} y={-12} fontSize={44} fill={OL}>ADMIT ONE</T><T x={0} y={52} fontSize={64} fill="#E2352F">ADULT</T></g></Pop>
    </Scene>
  ),
  // instagram says you're a kid
  25: (f, d) => (
    <Scene set="phone_screen" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#FFE3EC" b="#FFD6E3" />
      <Phone x={540} y={880} s={1.6}>
        <rect x={-170} y={-330} width={340} height={660} fill="#fff" />
        <rect x={-170} y={-330} width={340} height={110} fill="#E64980" />
        <T x={0} y={-260} fontSize={36} fill="#fff">SIGN UP</T>
        <text x={-140} y={-170} fontFamily="Nunito" fontWeight={900} fontSize={24} fill="#868E96">BIRTHDAY</text>
        <rect x={-140} y={-155} width={280} height={60} rx={10} fill="#fff" stroke="#E2352F" strokeWidth={4} />
        <text x={-124} y={-114} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={OL}>2014</text>
        {f > 6 && <g transform={`translate(0 40) scale(${popScale(f, 6, 6) || 1})`}><rect x={-150} y={-80} width={300} height={170} rx={16} fill="#FFF5F5" stroke="#E2352F" strokeWidth={5} /><T x={0} y={-20} fontSize={30} fill="#E2352F">TOO YOUNG</T><T x={0} y={40} fontSize={52} fill={OL}>13+ ONLY</T></g>}
      </Phone>
      <Hands y={120} />
    </Scene>
  ),
  // the front seat says: not yet
  26: (f, d) => (
    <Scene set="city_street" f={f} d={d} camera="push">
      <Car x={540} y={1060} s={2.2} c="#4DABF7" f={f} />
      <g transform="translate(540 1060) scale(2.2)"><clipPath id="win26"><path d="M -80 -136 L 0 -136 L 0 -88 L -120 -88 Z" /></clipPath><g clipPath="url(#win26)"><circle cx={-50} cy={-100} r={30} fill="#E8B48A" stroke={OL} strokeWidth={3} /><circle cx={-74} cy={-130} r={12} fill="#4A2A1A" /><circle cx={-26} cy={-130} r={12} fill="#4A2A1A" /></g></g>
      <Stamp x={700} y={560} f={f} delay={cut(d, 0.35)} text="NOT YET" s={1} w={420} />
      <Pill x={700} y={400} f={f} delay={2} text="FRONT SEAT: 13+" w={460} c="#fff" fs={40} />
    </Scene>
  ),
  // too big for the kids' rack, too small for the next one
  27: (f, d) => (
    <Scene set="office_gray" f={f} d={d} camera="push">
      <rect x={-200} y={-200} width={1480} height={1390} fill="#E7F5FF" />
      <Rack x={250} label="KIDS" c={['#FF8FB8', '#FFD43B', '#69DB7C', '#4DABF7']} />
      <Rack x={830} label="TEENS" big c={['#5C7CFA', '#343A40', '#7048E8', '#495057']} />
      <Character {...ME(12, {expr: f < d * 0.5 ? 'awkward' : 'sad', arms: 'offerR', holdItem: <path d="M -26 0 L 26 0 L 38 30 L 30 120 L -30 120 L -38 30 Z" fill="#FF8FB8" stroke={OL} strokeWidth={5} />})} x={540} y={feet('teen', 1.2, 900)} s={1.2} frame={f} />
    </Scene>
  ),
  // so you stand in the aisle between them
  28: (f, d) => (
    <Scene set="office_gray" f={f} d={d} camera="pull">
      <rect x={-200} y={-200} width={1480} height={1390} fill="#DEE2E6" />
      <Rack x={140} label="KIDS" c={['#FF8FB8', '#FFD43B', '#69DB7C', '#4DABF7']} />
      <Rack x={940} label="TEENS" big c={['#5C7CFA', '#343A40', '#7048E8', '#495057']} />
      <path d="M 400 0 L 680 0 L 820 1200 L 260 1200 Z" fill="#FFF9DB" opacity={0.5} />
      <Character {...ME(12, {expr: 'bored'})} x={540} y={feet('teen', 0.95, 960)} s={0.95} frame={f} />
    </Scene>
  ),
  // in mom's closet you find a box
  29: (f, d) => (
    <Scene set="bedroom_night" f={f} d={d} camera="push">
      <rect x={-200} y={-200} width={1480} height={1390} fill="#5F3DC4" />
      <rect x={60} y={380} width={960} height={20} fill="#ADB5BD" stroke={OL} strokeWidth={5} />
      {['#4DABF7', '#20C997', '#F783AC', '#FFD43B', '#FF8787'].map((c, i) => <path key={i} d={`M ${140 + i * 180} 400 l -60 40 l 0 260 l 120 0 l 0 -260 Z`} fill={c} stroke={OL} strokeWidth={5} />)}
      <Character {...ME(12, {expr: 'curious', arms: 'offerR'})} x={330} y={feet('teen', 1.3, 860)} s={1.3} frame={f} />
      <KeepBox x={760} y={1060} s={0.85} open={0} items={0} />
      <Pop f={f} delay={cut(d, 0.4)} cx={760} cy={900}><Sparkles x={760} y={960} frame={f} spread={180} n={5} /></Pop>
    </Scene>
  ),
  // the paper hat. the tooth. your rain boots.
  30: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#E5DBFF" b="#D9CCFF" />
      <rect x={0} y={1250} width={1080} height={700} fill="#C98B52" stroke={OL} strokeWidth={8} />
      <KeepBox x={540} y={1260} s={1.6} open={1} items={0} />
      <Drop f={f} delay={0}><GradCap x={240} y={560} s={1.6} rot={-12} c="#9775FA" /></Drop>
      <Drop f={f} delay={cut(d, 0.3)}><Tooth x={540} y={520} s={2.2} /></Drop>
      <Drop f={f} delay={cut(d, 0.6)}><Boots x={830} y={720} s={1.5} rot={6} /></Drop>
    </Scene>
  ),
  // she went back to get them (flashback: empty school, mom with the boots)
  31: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} camera="push">
      <rect x={-200} y={-200} width={1480} height={2400} fill="#3B2667" opacity={0.35} />
      <Character {...mom({expr: 'warm', arms: 'hold', holdItem: <Boots x={0} y={30} s={0.55} />})} x={540} y={feet('adult', 1.5, 760)} s={1.5} frame={f} seed={4} />
      <Pill x={540} y={330} f={f} delay={1} text="SPRING 2020" w={420} c="#FFD43B" />
    </Scene>
  ),
  // "I thought I was too little." mom shakes her head
  32: (f, d) => (
    <Scene set="bedroom_night" f={f} d={d} camera="push" punch={{at: cut(d, 0.5), z: 1.3, ox: 540, oy: 760}}>
      <rect x={-200} y={-200} width={1480} height={1390} fill="#5F3DC4" />
      <Character {...mom({expr: 'warm'})} x={330} y={feet('adult', 1.35, 760)} s={1.35} frame={f} seed={4} tilt={f > d * 0.4 ? Math.sin(f / 2.2) * 7 : 0} />
      <Character {...ME(12, {expr: 'teary_happy'})} x={780} y={feet('teen', 1.3, 860)} s={1.3} frame={f} />
    </Scene>
  ),
  // "I always left before you were up"
  33: (f, d) => (
    <Scene set="bedroom_night" f={f} d={d} camera="push">
      <rect x={-200} y={-200} width={1480} height={1390} fill="#1E2A6B" />
      <Window x={110} y={380} w={300} h={300} scene="night" frame={f} />
      <Pill x={260} y={300} f={f} delay={0} text="5:45 AM" w={300} c="#fff" fs={46} />
      <g transform="translate(330 1020)"><rect x={-260} y={-60} width={520} height={160} rx={24} fill="#74C0FC" stroke={OL} strokeWidth={7} /><rect x={-260} y={-150} width={40} height={250} rx={12} fill="#8D5A2B" stroke={OL} strokeWidth={6} /><circle cx={-150} cy={-80} r={70} fill="#E8B48A" stroke={OL} strokeWidth={6} /><circle cx={-200} cy={-140} r={30} fill="#4A2A1A" /><circle cx={-100} cy={-140} r={30} fill="#4A2A1A" /><path d="M -180 -80 q 12 8 24 0 M -140 -80 q 12 8 24 0" stroke={OL} strokeWidth={5} fill="none" /><rect x={-90} y={-70} width={330} height={120} rx={30} fill="#B197FC" stroke={OL} strokeWidth={6} /></g>
      {[0, 1, 2].map((i) => <T key={i} x={200 + i * 40} y={880 - i * 40 - ((f * 2) % 30)} fontSize={44 + i * 8} fill="#fff" opacity={0.8}>z</T>)}
      <Slide f={f} from={0}><Character {...mom({expr: 'sad', top: '#38D9A9', bottom: '#20C997', hair: 'bun'})} x={lerp(f, 0, d, 780, 900)} y={feet('adult', 1.25, 760)} s={1.25} frame={f} seed={4} /></Slide>
      <rect x={960} y={420} width={120} height={780} fill="#8D5A2B" stroke={OL} strokeWidth={6} />
    </Scene>
  ),
  // "that year, I saw the tooth. your first book. everything."
  34: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} camera="push" front={<Hearts x={540} y={560} frame={f} n={5} />}>
      <Character {...mom({expr: 'teary_happy', arms: 'hug'})} x={330} y={feet('adult', 1.35, 760)} s={1.35} frame={f} seed={4} />
      <Character {...ME(7, {expr: 'grin', arms: 'raiseR', holdItem: f < d * 0.45 ? <Tooth x={0} y={-10} s={1.0} /> : <g><rect x={-70} y={-50} width={140} height={100} rx={8} fill="#fff" stroke={OL} strokeWidth={5} /><line x1={0} y1={-50} x2={0} y2={50} stroke={OL} strokeWidth={4} /><T x={-35} y={8} fontSize={24} fill="#E2352F">ABC</T></g>})} x={760} y={feet('kid', 1.4, 960)} s={1.4} frame={f} />
      <Pill x={540} y={330} f={f} delay={0} text="2020" w={240} c="#fff" />
    </Scene>
  ),
  // "you weren't too little. you were the perfect size. you still fit on my lap."
  35: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} camera="push" punch={{at: cut(d, 0.55), z: 1.4, ox: 540, oy: 820}} front={<Hearts x={540} y={600} frame={f} n={6} />}>
      <Character {...mom({expr: 'teary_happy', arms: 'hug'})} x={420} y={feet('adult', 1.35, 760)} s={1.35} frame={f} seed={4} />
      <Character {...ME(12, {expr: 'teary_happy', arms: 'hug'})} x={680} y={feet('teen', 1.2, 900)} s={1.2} frame={f} flip />
    </Scene>
  ),
  // at 30, your daughter digs up the box
  36: (f, d) => (
    <Scene set="bedroom_night" f={f} d={d} camera="push">
      <rect x={-200} y={-200} width={1480} height={1390} fill="#E5DBFF" />
      <Pill x={540} y={330} f={f} delay={0} text="2044" w={260} c="#fff" />
      <Character {...DAUGHTER({expr: 'excited', arms: 'raiseR'})} x={330} y={feet('kid', 1.4, 960)} s={1.4} frame={f} seed={7} />
      <KeepBox x={760} y={1080} s={0.9} open={lerp(f, cut(d, 0.3), cut(d, 0.5), 0, 1)} />
    </Scene>
  ),
  // the boots fit her
  37: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#E5DBFF" b="#D9CCFF" />
      <rect x={0} y={1350} width={1080} height={600} fill="#C98B52" stroke={OL} strokeWidth={8} />
      {[-110, 110].map((lx) => <rect key={lx} x={540 + lx - 60} y={-50} width={120} height={1200} fill="#FFC21A" stroke={OL} strokeWidth={8} />)}
      <Boots x={540} y={1360} s={2.6} />
      <Sparkles x={540} y={1150} frame={f} spread={300} n={5} />
    </Scene>
  ),
  // your sister laughs: "she won't remember this. she's too little."
  38: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} camera="push">
      <Character {...SISTER({expr: 'grin', talk: f < d * 0.85, arms: 'wave'})} x={260} y={feet('adult', 1.2, 800)} s={1.2} frame={f} seed={6} />
      <Character {...ME(30, {expr: 'smile'})} x={640} y={feet('adult', 1.2, 800)} s={1.2} frame={f} />
      <Character {...DAUGHTER({expr: 'happy'})} x={880} y={feet('kid', 0.95, 1050)} s={0.95} frame={f} seed={7} />
      <Bubble x={330} y={380} f={f} delay={cut(d, 0.15)} text={"She won't\nremember this!"} w={480} fs={52} />
    </Scene>
  ),
  // you pull her onto your lap: "perfect size."
  39: (f, d) => (
    <Scene set="living_room_couch" f={f} d={d} camera="push" punch={{at: cut(d, 0.55), z: 1.4, ox: 540, oy: 860}} front={<Hearts x={540} y={620} frame={f} n={6} />}>
      <Character {...ME(30, {expr: 'warm', arms: 'hug'})} x={480} y={feet('adult', 1.3, 780)} s={1.3} frame={f} />
      <Character {...DAUGHTER({expr: 'grin', arms: 'hug'})} x={650} y={feet('kid', 1.0, 1000)} s={1.0} frame={f} seed={7} flip />
    </Scene>
  ),
  // CTA
  40: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} noFloor stage={false} camera="push">
      <Stripes a="#FFF1D2" b="#FBE6BC" />
      <rect x={0} y={1350} width={1080} height={600} fill="#C98B52" stroke={OL} strokeWidth={8} />
      <Character {...ME(30, {expr: f < d * 0.45 ? 'wink' : 'curious', arms: 'offerR'})} x={540} y={feet('adult', 2.0, 640)} s={2.0} frame={f} />
      <KeepBox x={540} y={1440} s={1.1} open={1} />
      <Pop f={f} delay={2} cx={540} cy={290}><g transform="translate(540 290) rotate(-3)"><rect x={-330} y={-80} width={660} height={160} rx={30} fill="#7133F0" stroke={OL} strokeWidth={8} /><T x={0} y={30} fontSize={80} fill="#fff">BORN 2014?</T></g></Pop>
      <Question x={900} y={520} f={f} delay={cut(d, 0.4)} />
    </Scene>
  ),
};

type M = (f: number, d: number, split: number) => React.ReactNode;
export const MERGES: Record<number, number> = {2: 3, 7: 8, 9: 10, 4: 5};
export const MERGED: Record<number, M> = {
  // four months old -> every adult pours ice water over their own head
  2: (f, d, sp) => (
    <Scene set="backyard_summer" f={f} d={d} camera="push">
      <Character {...dad({expr: f < sp + 6 ? 'grin' : 'surprised', arms: 'raiseR'})} x={330} y={feet('adult', 1.4, 760)} s={1.4} frame={f} seed={31} />
      <g transform={`translate(330 ${360}) rotate(${f > sp ? Math.min(150, (f - sp) * 25) : 0})`}><path d="M -70 -60 L 70 -60 L 55 60 L -55 60 Z" fill="#FF6B6B" stroke={OL} strokeWidth={7} /></g>
      {f > sp + 3 && Array.from({length: 10}).map((_, i) => <rect key={i} x={250 + (i % 5) * 36} y={380 + ((f - sp) * 30 + i * 40) % 520} width={34} height={34} rx={6} fill="#D0EBFF" stroke="#4DABF7" strokeWidth={4} transform={`rotate(${i * 30 + f * 5} ${267 + (i % 5) * 36} ${400 + ((f - sp) * 30 + i * 40) % 520})`} />)}
      <Newborn x={800} y={1000} s={1.25} f={f} />
      <Pill x={780} y={700} f={f} delay={0} text="4 MONTHS" w={340} c="#fff" fs={46} />
    </Scene>
  ),
  // kindergarten, a regular Friday in March -> your rain boots stay behind in your cubby
  4: (f, d, sp) => (
    <Scene set="classroom" f={f} d={d} noFloor stage={false} camera="push" punch={{at: sp, z: 1.45, ox: 805, oy: 1000}}>
      <Stripes a="#FCE9C8" b="#F7DFB4" />
      <rect x={0} y={1080} width={1080} height={900} fill="#C98B52" stroke={OL} strokeWidth={8} />
      <Cubbies f={f} />
      <Pill x={540} y={280} f={f} delay={0} text="FRI · MARCH 13, 2020" w={680} c="#fff" fs={46} />
      <Slide f={f} from={-500}><Character {...ME(5, {expr: 'happy', arms: 'wave'})} x={280} y={feet('kid', 1.25, 1200)} s={1.25} frame={f} /></Slide>
    </Scene>
  ),
  // you turn six -> the birthday party rolls past at 10 mph
  7: (f, d, sp) => (
    <Scene set="backyard_summer" f={f} d={d} camera="push">
      <g transform="translate(540 330)"><rect x={-250} y={-70} width={500} height={140} rx={30} fill="#FF8FB8" stroke={OL} strokeWidth={8} /><T x={0} y={28} fontSize={80} fill="#fff">HAPPY 6TH!</T></g>
      <Character {...ME(6, {expr: f < sp ? 'excited' : 'awkward', arms: 'wave', hat: 'party'})} x={540} y={feet('kid', 1.3, 880)} s={1.3} frame={f} />
      {f >= sp && <>
        <Car x={-300 + (f - sp) * 16} y={1200} s={1.0} c="#69DB7C" f={f} balloons />
        <Car x={-800 + (f - sp) * 16} y={1200} s={1.0} c="#FFA94D" f={f} balloons />
        <Pill x={860} y={560} f={f} delay={sp + 4} text="10 MPH" w={260} c="#fff" />
      </>}
    </Scene>
  ),
  // graduate kindergarten -> on your driveway, in a paper hat
  9: (f, d, sp) => (
    <Scene set="backyard_summer" f={f} d={d} camera="push" punch={{at: sp, z: 1.4, ox: 540, oy: 820}} front={<Confetti x={540} y={250} frame={f} n={20} />}>
      <rect x={-200} y={1060} width={1480} height={900} fill="#ADB5BD" />
      {Array.from({length: 6}).map((_, i) => <line key={i} x1={-100 + i * 260} y1={1060} x2={-160 + i * 260} y2={1920} stroke="#868E96" strokeWidth={6} />)}
      <g transform="translate(540 330)"><rect x={-300} y={-70} width={600} height={140} rx={24} fill="#7133F0" stroke={OL} strokeWidth={8} /><T x={0} y={26} fontSize={66} fill="#fff">CLASS OF 2032</T></g>
      <Character {...mom({expr: 'teary_happy', arms: 'raiseR'})} x={190} y={feet('adult', 1.1, 760)} s={1.1} frame={f} seed={4} />
      <Character {...ME(6, {expr: 'excited', arms: 'offerR', holdItem: <g transform="rotate(-10)"><rect x={-50} y={-30} width={100} height={60} rx={6} fill="#fff" stroke={OL} strokeWidth={4} /><rect x={-6} y={-30} width={12} height={60} fill="#E2352F" /></g>})} x={560} y={feet('kid', 1.35, 900)} s={1.35} frame={f} />
      <GradCap x={560} y={760} s={1.1} rot={-6} c="#9775FA" />
      <Character {...dad({expr: 'grin', arms: 'thumbs'})} x={900} y={feet('adult', 1.1, 760)} s={1.1} frame={f} seed={31} />
    </Scene>
  ),
};
// soft fades only where time jumps (new chapter), everything else hard-cuts like the reference
export const FADE_INTO = new Set([4, 11, 17, 19, 24, 29, 36]);
