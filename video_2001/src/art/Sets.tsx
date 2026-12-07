import React from 'react';
import {C, W, H} from '../theme';

const OL = C.outline;
const st = {stroke: OL, strokeWidth: 7, strokeLinejoin: 'round' as const};
/** Horizon: characters stand behind this line; the floor (front layer) is drawn over their legs. */
export const FLOOR_Y = 1290;

// ------------------------------------------------------------------ building blocks
export const Stripes: React.FC<{base: string; stripe: string; to?: number; w?: number}> = ({base, stripe, to = FLOOR_Y, w = 54}) => (
  <g>
    <rect x={0} y={0} width={W} height={to} fill={base} />
    {Array.from({length: Math.ceil(W / (w * 2)) + 1}).map((_, i) => <rect key={i} x={i * w * 2} y={0} width={w} height={to} fill={stripe} />)}
  </g>
);

export type FloorKind = 'wood' | 'tile' | 'hall' | 'lavender' | 'blue' | 'grass' | 'snow' | 'navy';
const FLOORS: Record<FloorKind, [string, string]> = {
  wood: ['#C99A6B', '#9E6B3E'],
  tile: ['#E8C98F', '#C9A464'],
  hall: ['#AEB8C8', '#8C98AC'],
  lavender: ['#C3AEEB', '#A68CDD'],
  blue: ['#A9DBF6', '#7FC2EA'],
  grass: ['#5CC45A', '#3E9E40'],
  snow: ['#F4F8FF', '#C9DAF0'],
  navy: ['#2B2550', '#3A3368'],
};

export const Floor: React.FC<{kind: FloorKind; y?: number; rug?: boolean}> = ({kind, y = FLOOR_Y, rug}) => {
  const [base, line] = FLOORS[kind];
  const rows = Math.ceil((H - y) / 120);
  return (
    <g>
      <rect x={0} y={y} width={W} height={H - y} fill={base} />
      {kind === 'wood' && Array.from({length: rows}).map((_, r) => (
        <g key={r}>
          <line x1={0} y1={y + r * 120} x2={W} y2={y + r * 120} stroke={line} strokeWidth={5} />
          {[0, 1, 2].map((k) => {
            const jx = ((r * 397 + k * 360) % 1080) + 40;
            return <line key={k} x1={jx} y1={y + r * 120} x2={jx} y2={y + r * 120 + 120} stroke={line} strokeWidth={5} />;
          })}
          <path d={`M ${(r * 173) % 900 + 60} ${y + r * 120 + 60} q 60 -10 130 0`} stroke="#B9875A" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {(kind === 'tile' || kind === 'hall' || kind === 'lavender' || kind === 'blue' || kind === 'snow') && (
        <g>
          {Array.from({length: rows + 1}).map((_, r) => <line key={'r' + r} x1={0} y1={y + r * 110} x2={W} y2={y + r * 110} stroke={line} strokeWidth={4} />)}
          {Array.from({length: 11}).map((_, c) => <line key={'c' + c} x1={c * 110 - 10} y1={y} x2={c * 110 - 10} y2={H} stroke={line} strokeWidth={4} />)}
        </g>
      )}
      {kind === 'grass' && Array.from({length: 40}).map((_, i) => {
        const gx = (i * 137) % W, gy = y + 40 + ((i * 89) % (H - y - 60));
        return i % 5 === 0
          ? <g key={i}><circle cx={gx} cy={gy} r={13} fill={['#FFD43B', '#FF6B9A', '#FFFFFF'][i % 3]} stroke={OL} strokeWidth={4} /><circle cx={gx} cy={gy} r={5} fill="#FF922B" /></g>
          : <path key={i} d={`M ${gx} ${gy} l -8 -26 M ${gx} ${gy} l 2 -32 M ${gx} ${gy} l 10 -24`} stroke={line} strokeWidth={6} strokeLinecap="round" />;
      })}
      {kind === 'navy' && Array.from({length: 26}).map((_, i) => <circle key={i} cx={(i * 211) % W} cy={y + ((i * 97) % (H - y))} r={3} fill="#fff" opacity={0.5} />)}
      {rug && (
        <g>
          <ellipse cx={540} cy={y + 330} rx={430} ry={150} fill="#D9343C" stroke={OL} strokeWidth={8} />
          <ellipse cx={540} cy={y + 330} rx={360} ry={112} fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="26 18" />
          <ellipse cx={540} cy={y + 330} rx={290} ry={80} fill="#1F9D4E" stroke={OL} strokeWidth={6} />
          <ellipse cx={540} cy={y + 330} rx={220} ry={52} fill="none" stroke="#FFD43B" strokeWidth={8} />
        </g>
      )}
      <rect x={-10} y={y - 14} width={W + 20} height={22} fill="#FFFFFF" opacity={0.55} />
      <rect x={-10} y={y + 8} width={W + 20} height={10} fill="#000" opacity={0.06} />
    </g>
  );
};

type WinScene = 'snow' | 'day' | 'night' | 'summer';
export const Window: React.FC<{x: number; y: number; w: number; h: number; scene?: WinScene; frame?: number; frameColor?: string}> = ({x, y, w, h, scene = 'snow', frame = 0, frameColor = '#FFFFFF'}) => {
  const sky = scene === 'night' ? '#26306B' : scene === 'snow' ? '#4E78C4' : C.sky;
  const id = `win${x}${y}${w}`;
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={sky} />
        {scene === 'night' && <circle cx={x + w * 0.72} cy={y + h * 0.28} r={Math.min(w, h) * 0.12} fill="#FFF3B0" />}
        {(scene === 'day' || scene === 'summer') && <circle cx={x + w * 0.75} cy={y + h * 0.25} r={Math.min(w, h) * 0.12} fill="#FFD43B" stroke={OL} strokeWidth={4} />}
        {(scene === 'snow' || scene === 'night') && (
          <g>
            {Array.from({length: 16}).map((_, i) => {
              const sx = x + ((i * 97) % w) + Math.sin((frame + i * 11) / 12) * 8;
              const sy = y + (((i * 61) + frame * (2.2 + (i % 3) * 0.8)) % (h + 20)) - 10;
              return <circle key={i} cx={sx} cy={sy} r={5 + (i % 3) * 2} fill="#fff" />;
            })}
            <ellipse cx={x + w / 2} cy={y + h + 10} rx={w * 0.7} ry={h * 0.2} fill="#fff" />
          </g>
        )}
      </g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={frameColor} strokeWidth={16} />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={frameColor} strokeWidth={12} />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={frameColor} strokeWidth={12} />
      <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} fill="none" stroke={OL} strokeWidth={8} />
      <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} fill="none" stroke={OL} strokeWidth={4} />
    </g>
  );
};

export const Clock: React.FC<{x: number; y: number; r?: number; frame?: number}> = ({x, y, r = 40, frame = 0}) => {
  const a = (frame * 6 * Math.PI) / 180;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fff" {...st} />
      {[0, 90, 180, 270].map((d) => <circle key={d} cx={x + Math.sin((d * Math.PI) / 180) * r * 0.75} cy={y - Math.cos((d * Math.PI) / 180) * r * 0.75} r={3.5} fill={OL} />)}
      <path d={`M ${x} ${y} L ${x} ${y - r * 0.55}`} stroke={OL} strokeWidth={6} strokeLinecap="round" />
      <path d={`M ${x} ${y} L ${x + Math.sin(a) * r * 0.75} ${y - Math.cos(a) * r * 0.75}`} stroke="#E2352F" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

export const Frame: React.FC<{x: number; y: number; w: number; h: number; fill?: string; children?: React.ReactNode}> = ({x, y, w, h, fill = '#FFE8A3', children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={6} fill="#B5743A" {...st} />
    <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} fill={fill} stroke={OL} strokeWidth={4} />
    {children}
  </g>
);

export const Garland: React.FC<{y?: number; frame?: number}> = ({y = 230, frame = 0}) => {
  const path = `M -20 ${y - 30} Q 270 ${y + 50} 540 ${y - 20} Q 810 ${y + 50} 1100 ${y - 30}`;
  return (
    <g>
      <path d={path} fill="none" stroke={OL} strokeWidth={30} strokeLinecap="round" />
      <path d={path} fill="none" stroke="#2E9E55" strokeWidth={20} strokeLinecap="round" />
      {Array.from({length: 14}).map((_, i) => {
        const t = i / 13;
        const half = t < 0.5 ? t * 2 : (t - 0.5) * 2;
        const xx = -20 + t * 1120;
        const yy = y - 30 + (1 - (2 * half - 1) ** 2) * 36 + (t < 0.5 ? 0 : 5);
        const on = Math.floor(frame / 8 + i) % 3 !== 0;
        const col = ['#FF4D4D', '#FFD43B', '#4DABF7', '#FF7AC8', '#69DB7C'][i % 5];
        return (
          <g key={i}>
            {on && <circle cx={xx} cy={yy + 18} r={20} fill={col} opacity={0.35} />}
            <ellipse cx={xx} cy={yy + 18} rx={11} ry={14} fill={on ? col : '#9AA0A6'} stroke={OL} strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};

export const Bunting: React.FC<{y?: number; colors?: string[]; frame?: number}> = ({y = 250, colors = ['#FF4D8D', '#FFC21A', '#2F9BFF', '#3CC85A', '#9B5CFF'], frame = 0}) => (
  <g>
    <path d={`M -10 ${y} Q 540 ${y + 70} 1090 ${y}`} fill="none" stroke={OL} strokeWidth={6} />
    {Array.from({length: 12}).map((_, i) => {
      const xx = 20 + i * 90, t = xx / 1080, yy = y + 70 * 4 * t * (1 - t) * 0.5;
      const sw = Math.sin(frame / 9 + i) * 4;
      return <path key={i} d={`M ${xx} ${yy} L ${xx + 70} ${yy + 2} L ${xx + 35 + sw} ${yy + 76} Z`} fill={colors[i % colors.length]} stroke={OL} strokeWidth={5} strokeLinejoin="round" />;
    })}
  </g>
);

export const ChristmasTree: React.FC<{x: number; y: number; s?: number; frame?: number}> = ({x, y, s = 1, frame = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-70} width={60} height={70} fill="#8A4B22" {...st} />
    <path d="M -240 -70 L 0 -350 L 240 -70 Z" fill="#1E8A47" {...st} />
    <path d="M -195 -240 L 0 -480 L 195 -240 Z" fill="#23A055" {...st} />
    <path d="M -145 -390 L 0 -590 L 145 -390 Z" fill="#2BB563" {...st} />
    {[[-120, -140, '#FF4D4D'], [100, -110, '#4DABF7'], [-60, -280, '#FFD43B'], [80, -270, '#FF4D4D'], [-35, -420, '#4DABF7'], [45, -470, '#FFD43B'], [140, -200, '#FF7AC8'], [-160, -100, '#FFD43B'], [0, -170, '#9B5CFF']].map(([cx, cy, c], i) => {
      const on = Math.floor(frame / 10 + i) % 4 !== 0;
      return <circle key={i} cx={cx as number} cy={cy as number} r={20} fill={on ? (c as string) : '#C9C9C9'} stroke={OL} strokeWidth={5} />;
    })}
    <g transform={`rotate(${Math.sin(frame / 12) * 6} 0 -630)`}>
      <path d="M 0 -690 L 17 -652 L 58 -649 L 27 -623 L 37 -582 L 0 -604 L -37 -582 L -27 -623 L -58 -649 L -17 -652 Z" fill="#FFD43B" {...st} />
    </g>
  </g>
);

// ------------------------------------------------------------------ calendars with real dates (December 2026 starts on a Tuesday)
export const BIRTHDAY = 19; // "you": December 19
const MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];

export const MonthGrid: React.FC<{x: number; y: number; w: number; month?: number; year?: number; marks?: boolean; circle?: number; xOut?: number; grandma?: boolean; title?: boolean; bday?: number; band?: [number, number]; gray?: number; glow?: number}> = ({x, y, w, month = 11, year = 2026, marks = true, circle, xOut, grandma, title = true, bday: bdayDay, band, gray = 0, glow = 0}) => {
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cw = w / 7, ch = cw * 0.82;
  const head = title ? cw * 1.15 : 0;
  const rows = Math.ceil((first + days) / 7);
  const isDec = month === 11;
  return (
    <g>
      <rect x={x} y={y} width={w} height={head + cw * 0.55 + rows * ch + cw * 0.2} rx={cw * 0.25} fill="#fff" stroke={OL} strokeWidth={8} />
      {title && (
        <g>
          <path d={`M ${x} ${y + cw * 0.25} Q ${x} ${y} ${x + cw * 0.25} ${y} L ${x + w - cw * 0.25} ${y} Q ${x + w} ${y} ${x + w} ${y + cw * 0.25} L ${x + w} ${y + head} L ${x} ${y + head} Z`} fill="#E2352F" stroke={OL} strokeWidth={8} />
          <text x={x + w / 2} y={y + head * 0.7} fontSize={cw * 0.58} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">{MONTHS[month]} {year}</text>
          <circle cx={x + w * 0.2} cy={y} r={cw * 0.13} fill="#ADB5BD" stroke={OL} strokeWidth={5} />
          <circle cx={x + w * 0.8} cy={y} r={cw * 0.13} fill="#ADB5BD" stroke={OL} strokeWidth={5} />
        </g>
      )}
      {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
        <text key={i} x={x + cw * (i + 0.5)} y={y + head + cw * 0.42} fontSize={cw * 0.3} fontWeight={900} textAnchor="middle" fill="#868E96" fontFamily="Nunito">{d}</text>
      ))}
      {Array.from({length: days}).map((_, i) => {
        const d = i + 1, slot = first + i;
        const cx = x + cw * ((slot % 7) + 0.5), cy = y + head + cw * 0.55 + Math.floor(slot / 7) * ch + ch * 0.5;
        const xmas = isDec && marks && d === 25, bday = (isDec && marks && d === BIRTHDAY) || d === bdayDay, gma = isDec && grandma && d === 22;
        const inBand = band && d >= band[0] && d <= band[1];
        const g = gray > 0 && d !== bdayDay ? Math.max(0, gray - Math.max(0, glow - Math.abs(d - (bdayDay ?? 0)) * 0.12)) : 0;
        return (
          <g key={d}>
            {inBand && <rect x={cx - cw * 0.5} y={cy - ch * 0.46} width={cw} height={ch * 0.92} fill="#B2F2BB" stroke="#2B8A3E" strokeWidth={3} />}
            {g > 0 && <rect x={cx - cw * 0.46} y={cy - ch * 0.44} width={cw * 0.92} height={ch * 0.88} rx={cw * 0.1} fill="#ADB5BD" opacity={g * 0.7} />}
            {bday && glow > 0 && <circle cx={cx} cy={cy} r={cw * (0.55 + Math.min(glow, 4) * 0.12)} fill="#FFD43B" opacity={0.45} />}
            {xmas && <rect x={cx - cw * 0.44} y={cy - ch * 0.44} width={cw * 0.88} height={ch * 0.88} rx={cw * 0.12} fill="#FFE3E3" stroke="#E2352F" strokeWidth={5} />}
            {bday && <rect x={cx - cw * 0.44} y={cy - ch * 0.44} width={cw * 0.88} height={ch * 0.88} rx={cw * 0.12} fill="#EDE3FF" stroke={C.hero} strokeWidth={5} />}
            {gma && <rect x={cx - cw * 0.44} y={cy - ch * 0.44} width={cw * 0.88} height={ch * 0.88} rx={cw * 0.12} fill="#FFF0F6" stroke="#F472B6" strokeWidth={5} />}
            <text x={cx} y={cy + cw * 0.12} fontSize={cw * 0.36} fontWeight={900} textAnchor="middle" fill={xmas ? '#E2352F' : bday ? C.hero : g > 0.5 ? '#6C757D' : '#343A40'} fontFamily="Nunito">{d}</text>
            {xmas && <path d={`M ${cx + cw * 0.18} ${cy - ch * 0.1} l ${cw * 0.12} ${-cw * 0.24} l ${cw * 0.12} ${cw * 0.24} Z`} fill={C.green} stroke={OL} strokeWidth={2} transform={`translate(${-cw * 0.06} ${-ch * 0.12})`} />}
            {bday && <g transform={`translate(${cx + cw * 0.27} ${cy - ch * 0.22})`}><rect x={-9} y={-6} width={18} height={12} rx={3} fill="#FF8FB8" stroke={OL} strokeWidth={2} /><rect x={-1.5} y={-14} width={3} height={8} fill="#4DABF7" /></g>}
            {circle === d && <ellipse cx={cx} cy={cy} rx={cw * 0.55} ry={ch * 0.62} fill="none" stroke="#E2352F" strokeWidth={7} transform={`rotate(-8 ${cx} ${cy})`} />}
            {xOut === d && <path d={`M ${cx - cw * 0.4} ${cy - ch * 0.4} L ${cx + cw * 0.4} ${cy + ch * 0.4} M ${cx + cw * 0.4} ${cy - ch * 0.4} L ${cx - cw * 0.4} ${cy + ch * 0.4}`} stroke="#E2352F" strokeWidth={9} strokeLinecap="round" />}
          </g>
        );
      })}
    </g>
  );
};

/** Tear-off wall calendar. With `day` it shows a single date page; without, a real month grid. */
export const WallCalendar: React.FC<{x: number; y: number; s?: number; month: string; day?: string; icons?: boolean; holly?: boolean}> = ({x, y, s = 1, month, day, holly}) => {
  const mi = Math.max(0, MONTHS.indexOf(month));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {day ? (
        <g>
          <rect x={-110} y={-10} width={220} height={250} rx={14} fill="#fff" {...st} />
          <path d="M -110 4 Q -110 -10 -96 -10 L 96 -10 Q 110 -10 110 4 L 110 52 L -110 52 Z" fill="#E2352F" {...st} />
          <circle cx={-60} cy={-10} r={10} fill="#ADB5BD" stroke={OL} strokeWidth={4} />
          <circle cx={60} cy={-10} r={10} fill="#ADB5BD" stroke={OL} strokeWidth={4} />
          <text x={0} y={34} fontSize={month.length > 9 ? 24 : 30} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">{month}</text>
          <text x={0} y={190} fontSize={130} fontWeight={900} textAnchor="middle" fill={day === '25' ? '#E2352F' : '#212529'} fontFamily="Nunito">{day}</text>
        </g>
      ) : (
        <MonthGrid x={-115} y={-10} w={230} month={mi} />
      )}
      {holly && (
        <g transform="translate(78 212)">
          <ellipse cx={-16} cy={0} rx={24} ry={12} fill={C.green} transform="rotate(-25 -16 0)" stroke={OL} strokeWidth={4} />
          <ellipse cx={16} cy={0} rx={24} ry={12} fill={C.green} transform="rotate(25 16 0)" stroke={OL} strokeWidth={4} />
          <circle cx={0} cy={-6} r={9} fill="#E2352F" stroke={OL} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

const Plant: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <path d={`M ${x - 10} ${y - 60} q -40 -50 -10 -100 M ${x} ${y - 60} q 0 -70 30 -110 M ${x + 10} ${y - 60} q 50 -30 60 -80`} stroke={OL} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d={`M ${x - 10} ${y - 60} q -40 -50 -10 -100 M ${x} ${y - 60} q 0 -70 30 -110 M ${x + 10} ${y - 60} q 50 -30 60 -80`} stroke="#2FB35A" strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d={`M ${x - 44} ${y - 74} L ${x + 44} ${y - 74} L ${x + 32} ${y} L ${x - 32} ${y} Z`} fill="#FF7A45" {...st} />
  </g>
);

const Door: React.FC<{x: number; y: number; open?: boolean; frame?: number}> = ({x, y, open, frame = 0}) => (
  <g>
    <rect x={x - 22} y={y - 22} width={304} height={FLOOR_Y - y + 22} fill="#FFFFFF" {...st} />
    {open ? (
      <g>
        <rect x={x} y={y} width={260} height={FLOOR_Y - y} fill="#4E78C4" />
        {Array.from({length: 14}).map((_, i) => <circle key={i} cx={x + 15 + ((i * 53) % 240)} cy={y + ((i * 89 + frame * 3) % (FLOOR_Y - y))} r={7} fill="#fff" />)}
        <rect x={x} y={FLOOR_Y - 90} width={260} height={90} fill="#fff" />
        <path d={`M ${x} ${y} L ${x - 100} ${y + 40} L ${x - 100} ${FLOOR_Y + 20} L ${x} ${FLOOR_Y}`} fill="#E8333C" {...st} />
        <circle cx={x - 80} cy={y + 520} r={12} fill="#FFD43B" stroke={OL} strokeWidth={4} />
      </g>
    ) : (
      <g>
        <rect x={x} y={y} width={260} height={FLOOR_Y - y} fill="#E8333C" {...st} />
        <rect x={x + 30} y={y + 40} width={200} height={190} rx={8} fill="none" stroke={OL} strokeWidth={6} />
        <rect x={x + 30} y={y + 280} width={200} height={190} rx={8} fill="none" stroke={OL} strokeWidth={6} />
        <circle cx={x + 225} cy={y + 270} r={13} fill="#FFD43B" stroke={OL} strokeWidth={4} />
      </g>
    )}
  </g>
);

const Fridge: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <rect x={x} y={y} width={230} height={FLOOR_Y - y} rx={18} fill="#E9F1F7" {...st} />
    <line x1={x} y1={y + 250} x2={x + 230} y2={y + 250} stroke={OL} strokeWidth={6} />
    <rect x={x + 22} y={y + 60} width={16} height={120} rx={8} fill="#ADB5BD" stroke={OL} strokeWidth={4} />
    <rect x={x + 22} y={y + 300} width={16} height={160} rx={8} fill="#ADB5BD" stroke={OL} strokeWidth={4} />
    <circle cx={x + 150} cy={y + 110} r={18} fill="#FF4D4D" stroke={OL} strokeWidth={4} />
    <rect x={x + 120} y={y + 150} width={70} height={56} fill="#FFF3BF" stroke={OL} strokeWidth={4} transform={`rotate(6 ${x + 155} ${y + 178})`} />
  </g>
);

// ------------------------------------------------------------------ sets
export type SetName =
  | 'living_room_tree' | 'living_room_doorway' | 'party_room' | 'classroom' | 'kitchen_table' | 'kitchen_table_top'
  | 'backyard_summer' | 'living_room_couch' | 'phone_screen' | 'plain_wall' | 'school_hallway' | 'bedroom_night'
  | 'infographic' | 'hospital_exterior' | 'grandma_living_room' | 'endcard_navy'
  | 'apartment' | 'hospital_room' | 'city_street' | 'snowy_hill' | 'roller_rink' | 'office_gray' | 'cabin' | 'voting' | 'dorm' | 'soccer';

export const FLOOR_OF: Record<SetName, FloorKind | null> = {
  living_room_tree: 'wood', living_room_doorway: 'wood', party_room: 'wood', classroom: 'wood', kitchen_table: 'tile',
  kitchen_table_top: null, backyard_summer: 'grass', living_room_couch: 'wood', phone_screen: 'blue', plain_wall: 'wood',
  school_hallway: 'hall', bedroom_night: 'navy', infographic: 'lavender', hospital_exterior: 'snow', grandma_living_room: 'wood', endcard_navy: 'navy',
  apartment: 'wood', hospital_room: 'tile', city_street: 'snow', snowy_hill: 'snow', roller_rink: 'wood', office_gray: 'hall', cabin: 'wood', voting: 'tile', dorm: 'wood', soccer: 'grass',
};

/** Back layer: everything behind the characters. */
export const SetBack: React.FC<{name: SetName; frame?: number; calendar?: 'december' | 'july' | null; tree?: boolean}> = ({name, frame = 0, tree = true}) => {
  const f = frame;
  let body: React.ReactNode = null;
  switch (name) {
    case 'living_room_tree':
      body = (
        <g>
          <Stripes base={C.wallCream} stripe={C.wallStripe} />
          <Window x={70} y={430} w={300} h={330} frame={f} />
          <Frame x={420} y={470} w={150} h={180} fill="#FFE8A3"><path d="M 455 620 l 40 -60 l 30 40 l 20 -20 l 25 40 Z" fill="#3CC85A" stroke={OL} strokeWidth={3} /></Frame>
          <Garland frame={f} />
          {tree && <ChristmasTree x={850} y={FLOOR_Y + 6} s={0.95} frame={f} />}
        </g>
      );
      break;
    case 'living_room_doorway':
      body = (
        <g>
          <Stripes base={C.wallCream} stripe={C.wallStripe} />
          <Door x={100} y={480} open frame={f} />
          <Frame x={640} y={470} w={190} h={230} fill="#C5F6FA"><circle cx={735} cy={570} r={45} fill={C.skinLight} stroke={OL} strokeWidth={4} /></Frame>
          <Clock x={920} y={430} frame={f} />
          <Garland frame={f} />
        </g>
      );
      break;
    case 'party_room':
      body = (
        <g>
          <Stripes base="#FAD3E4" stripe="#F6C2D8" />
          <Bunting y={330} frame={f} />
          <g transform={`translate(540 520) rotate(${Math.sin(f / 15) * 1.2})`}>
            <rect x={-330} y={-56} width={660} height={112} rx={18} fill="#fff" {...st} />
            <text x={0} y={22} fontSize={66} fontWeight={900} textAnchor="middle" fill="#E2352F" fontFamily="Nunito">HAPPY BIRTHDAY</text>
          </g>
          <Window x={760} y={650} w={240} h={280} frame={f} />
        </g>
      );
      break;
    case 'classroom':
      body = (
        <g>
          <Stripes base="#FCE9C8" stripe="#F7DFB4" />
          <rect x={150} y={360} width={780} height={420} rx={14} fill="#1F5F46" stroke="#B5743A" strokeWidth={24} />
          <rect x={150} y={360} width={780} height={420} rx={14} fill="none" stroke={OL} strokeWidth={7} />
          <text x={540} y={560} fontSize={92} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">FEBRUARY</text>
          <text x={540} y={660} fontSize={56} fontWeight={900} textAnchor="middle" fill="#FFE066" fontFamily="Nunito">VALENTINE'S WEEK</text>
          <Clock x={990} y={300} frame={f} />
        </g>
      );
      break;
    case 'kitchen_table':
      body = (
        <g>
          <Stripes base="#FFF1D2" stripe="#FBE6BC" />
          <Window x={90} y={360} w={360} h={300} scene="snow" frame={f} frameColor="#7FE0C7" />
          <Fridge x={790} y={520} />
          <Clock x={600} y={380} frame={f} />
        </g>
      );
      break;
    case 'kitchen_table_top':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={H} fill="#C99A6B" />
          {Array.from({length: 10}).map((_, i) => <line key={i} x1={0} y1={i * 210} x2={W} y2={i * 210} stroke="#9E6B3E" strokeWidth={6} />)}
          {Array.from({length: 18}).map((_, i) => <path key={'g' + i} d={`M ${(i * 173) % W} ${(i * 311) % H} q 70 12 140 0`} stroke="#B9875A" strokeWidth={5} fill="none" strokeLinecap="round" />)}
        </g>
      );
      break;
    case 'backyard_summer':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="#7CCBFF" />
          <circle cx={880} cy={430} r={95} fill="#FFD43B" stroke={OL} strokeWidth={7} />
          {Array.from({length: 8}).map((_, i) => {
            const a = (i / 8) * Math.PI * 2 + f / 40;
            return <line key={i} x1={880 + Math.cos(a) * 120} y1={430 + Math.sin(a) * 120} x2={880 + Math.cos(a) * 160} y2={430 + Math.sin(a) * 160} stroke="#FFB703" strokeWidth={10} strokeLinecap="round" />;
          })}
          {[[200 + ((f * 0.6) % 200), 400], [560 - ((f * 0.4) % 150), 330]].map(([cx, cy], i) => (
            <g key={i} fill="#fff" stroke={OL} strokeWidth={5}><ellipse cx={cx} cy={cy} rx={110} ry={42} /><ellipse cx={cx + 40} cy={cy - 26} rx={60} ry={40} /></g>
          ))}
          <Bunting y={560} frame={f} />
          {Array.from({length: 13}).map((_, i) => <rect key={i} x={i * 85} y={930} width={62} height={370} rx={14} fill="#fff" {...st} />)}
          <rect x={0} y={1010} width={W} height={30} fill="#fff" {...st} />
          <circle cx={120} cy={790} r={135} fill="#3CC85A" {...st} />
          <rect x={102} y={880} width={36} height={420} fill="#8A4B22" {...st} />
        </g>
      );
      break;
    case 'living_room_couch':
      body = (
        <g>
          <Stripes base={C.wallCream} stripe={C.wallStripe} />
          <Window x={640} y={400} w={300} h={330} frame={f} />
          <Frame x={130} y={450} w={220} h={170} fill="#C5F6FA"><circle cx={240} cy={535} r={40} fill="#FFD43B" stroke={OL} strokeWidth={4} /></Frame>
          <Garland frame={f} />
          <rect x={40} y={900} width={1000} height={300} rx={60} fill="#3D5AFE" {...st} />
          <rect x={10} y={1000} width={130} height={290} rx={45} fill="#3049D8" {...st} />
          <rect x={940} y={1000} width={130} height={290} rx={45} fill="#3049D8" {...st} />
        </g>
      );
      break;
    case 'phone_screen':
      body = <Stripes base="#DDEFFF" stripe="#CFE7FF" />;
      break;
    case 'plain_wall':
      body = (
        <g>
          <Stripes base={C.wallCream} stripe={C.wallStripe} />
          <Garland frame={f} />
        </g>
      );
      break;
    case 'school_hallway':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="#E7ECF5" />
          {Array.from({length: 8}).map((_, i) => (
            <g key={i}>
              <rect x={-60 + i * 150} y={330} width={146} height={FLOOR_Y - 330} fill="#3A78D8" {...st} />
              {[0, 1, 2, 3].map((k) => <rect key={k} x={-30 + i * 150} y={370 + k * 22} width={86} height={9} rx={4} fill="#1F4FA0" />)}
              <rect x={56 + i * 150} y={720} width={14} height={60} rx={6} fill="#E7ECF5" stroke={OL} strokeWidth={4} />
            </g>
          ))}
        </g>
      );
      break;
    case 'bedroom_night':
      body = (
        <g>
          <defs>
            <radialGradient id="nightGlow" cx="50%" cy="55%" r="60%"><stop offset="0%" stopColor="#4B3A8F" /><stop offset="100%" stopColor="#1C1438" /></radialGradient>
          </defs>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="url(#nightGlow)" />
          <Window x={640} y={360} w={320} h={340} scene="night" frame={f} frameColor="#B9A6F0" />
        </g>
      );
      break;
    case 'infographic':
      body = <Stripes base="#F1EAFE" stripe="#E8DEFC" />;
      break;
    case 'hospital_exterior':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="#9FC9F2" />
          {Array.from({length: 26}).map((_, i) => <circle key={i} cx={(i * 131 + Math.sin((f + i * 9) / 10) * 12) % W} cy={((i * 197) + f * (3 + (i % 3))) % FLOOR_Y} r={6 + (i % 3) * 2} fill="#fff" />)}
          <rect x={110} y={420} width={860} height={FLOOR_Y - 420} fill="#FFFFFF" {...st} />
          <rect x={110} y={420} width={860} height={80} fill="#2F80ED" {...st} />
          <text x={540} y={478} fontSize={54} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">HOSPITAL</text>
          <g transform="translate(900 330)"><rect x={-50} y={-16} width={100} height={32} fill="#E2352F" stroke={OL} strokeWidth={5} /><rect x={-16} y={-50} width={32} height={100} fill="#E2352F" stroke={OL} strokeWidth={5} /></g>
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (c === 1 || c === 2) && r >= 2 ? null : (
            <rect key={`${r}${c}`} x={160 + c * 205} y={550 + r * 150} width={150} height={100} fill="#8FD3FF" stroke={OL} strokeWidth={6} />
          )))}
          <rect x={370} y={860} width={340} height={FLOOR_Y - 860} fill="#7FD6B7" {...st} />
          <line x1={540} y1={860} x2={540} y2={FLOOR_Y} stroke={OL} strokeWidth={7} />
        </g>
      );
      break;
    case 'grandma_living_room':
      body = (
        <g>
          <Stripes base="#FBE0C8" stripe="#F6D2B4" />
          <Window x={90} y={430} w={300} h={330} frame={f} />
          <Frame x={640} y={430} w={180} h={220} fill="#FFE3EC"><circle cx={730} cy={525} r={44} fill={C.skinLight} stroke={OL} strokeWidth={4} /><circle cx={730} cy={490} r={26} fill={C.hairGray} stroke={OL} strokeWidth={3} /></Frame>
          <Clock x={930} y={380} frame={f} />
          <Garland frame={f} />
          <Plant x={985} y={FLOOR_Y} />
        </g>
      );
      break;
    case 'apartment':
      body = (
        <g>
          <Stripes base="#FFE3CF" stripe="#FFD7BC" />
          <Window x={640} y={420} w={340} h={360} frame={f} />
          <Frame x={110} y={440} w={200} h={160} fill="#C5F6FA"><circle cx={210} cy={520} r={40} fill="#FFD43B" stroke={OL} strokeWidth={4} /></Frame>
          <Frame x={350} y={480} w={150} h={190} fill="#FFDEEB"><path d="M 380 640 l 45 -70 l 45 70 Z" fill="#3CC85A" stroke={OL} strokeWidth={3} /></Frame>
          <Garland frame={f} />
          <Clock x={540} y={380} frame={f} />
        </g>
      );
      break;
    case 'hospital_room':
      body = (
        <g>
          <Stripes base="#DDF4F2" stripe="#CFEFEC" />
          <Window x={600} y={380} w={360} h={360} frame={f} frameColor="#E9F7F6" />
          <rect x={100} y={420} width={60} height={300} rx={10} fill="#ADB5BD" stroke={OL} strokeWidth={6} />
          <rect x={60} y={420} width={140} height={90} rx={14} fill="#fff" stroke={OL} strokeWidth={6} />
          <path d={`M 75 465 l 25 0 l 10 -25 l 15 45 l 10 -20 l 50 0`} stroke="#2F9E44" strokeWidth={5} fill="none" />
          <g transform="translate(330 360)"><rect x={-48} y={-16} width={96} height={32} fill="#E2352F" stroke={OL} strokeWidth={5} /><rect x={-16} y={-48} width={32} height={96} fill="#E2352F" stroke={OL} strokeWidth={5} /></g>
        </g>
      );
      break;
    case 'city_street':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="#9CC3EA" />
          {[[0, 620, 300, '#F49BB0'], [300, 520, 260, '#9FB8F2'], [560, 600, 240, '#F7D06B'], [800, 540, 300, '#A5E3B5']].map(([x, y, w, c], i) => (
            <g key={i}>
              <rect x={x as number} y={y as number} width={w as number} height={FLOOR_Y - (y as number)} fill={c as string} stroke={OL} strokeWidth={7} />
              <path d={`M ${(x as number) - 10} ${(y as number) + 6} Q ${(x as number) + (w as number) / 2} ${(y as number) - 50 - Math.min(f, 60) * 0.4} ${(x as number) + (w as number) + 10} ${(y as number) + 6} Z`} fill="#fff" stroke={OL} strokeWidth={6} />
              {[0, 1].map((r) => [0, 1].map((c2) => <rect key={`${r}${c2}`} x={(x as number) + 40 + c2 * ((w as number) / 2 - 20)} y={(y as number) + 80 + r * 190} width={70} height={90} fill="#FFF3BF" stroke={OL} strokeWidth={5} />))}
            </g>
          ))}
          {Array.from({length: 30}).map((_, i) => <circle key={i} cx={(i * 137 + Math.sin((f + i * 9) / 10) * 14) % W} cy={((i * 191) + f * (3 + (i % 3))) % FLOOR_Y} r={6 + (i % 3) * 3} fill="#fff" />)}
        </g>
      );
      break;
    case 'snowy_hill':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={H} fill="#8FD3FF" />
          <path d="M -50 900 L 250 420 L 560 900 Z M 400 900 L 760 330 L 1130 900 Z" fill="#B7C8E6" stroke={OL} strokeWidth={7} />
          <path d="M 190 520 L 250 420 L 310 520 Q 250 490 190 520 Z M 690 440 L 760 330 L 830 440 Q 760 410 690 440 Z" fill="#fff" stroke={OL} strokeWidth={5} />
          <path d="M -20 1500 Q 300 700 1100 820 L 1100 1940 L -20 1940 Z" fill="#F4F8FF" stroke={OL} strokeWidth={8} />
          {[[120, 1150], [900, 990], [980, 1180]].map(([x, y], i) => <g key={i}><path d={`M ${x} ${y - 160} L ${x - 70} ${y} L ${x + 70} ${y} Z`} fill="#1E8A47" stroke={OL} strokeWidth={6} /><rect x={x - 14} y={y} width={28} height={40} fill="#8A4B22" stroke={OL} strokeWidth={5} /></g>)}
          {Array.from({length: 22}).map((_, i) => <circle key={i} cx={(i * 151) % W} cy={((i * 173) + f * 4) % H} r={6 + (i % 3) * 2} fill="#fff" />)}
        </g>
      );
      break;
    case 'roller_rink':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="#2B1D5C" />
          {Array.from({length: 12}).map((_, i) => {
            const a = (i / 12) * Math.PI * 2 + f / 15;
            return <path key={i} d={`M 540 330 L ${540 + Math.cos(a) * 900} ${330 + Math.sin(a) * 900} L ${540 + Math.cos(a + 0.12) * 900} ${330 + Math.sin(a + 0.12) * 900} Z`} fill={['#FF4D8D', '#4DABF7', '#FFD43B', '#69DB7C'][i % 4]} opacity={0.22} />;
          })}
          <line x1={540} y1={0} x2={540} y2={250} stroke={OL} strokeWidth={6} />
          <circle cx={540} cy={330} r={90} fill="#DEE2E6" stroke={OL} strokeWidth={7} />
          {Array.from({length: 16}).map((_, i) => <rect key={i} x={540 - 80 + (i % 4) * 40} y={250 + Math.floor(i / 4) * 40} width={36} height={36} fill={(i + Math.floor(f / 4)) % 3 === 0 ? '#fff' : '#ADB5BD'} opacity={0.8} />)}
          <rect x={160} y={560} width={760} height={120} rx={20} fill="#FF4D8D" stroke={OL} strokeWidth={7} />
          <text x={540} y={642} fontSize={70} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">ROLLER RINK</text>
        </g>
      );
      break;
    case 'office_gray':
      body = (
        <g>
          <Stripes base="#CED4DA" stripe="#C3C9CF" />
          <Window x={120} y={400} w={360} h={330} frame={f} frameColor="#E9ECEF" />
          <rect x={600} y={420} width={360} height={230} rx={10} fill="#E9ECEF" stroke={OL} strokeWidth={6} />
          {[0, 1, 2].map((i) => <rect key={i} x={630 + i * 110} y={460} width={80} height={60} fill="#DEE2E6" stroke={OL} strokeWidth={4} />)}
          <text x={780} y={610} fontSize={40} fontWeight={900} textAnchor="middle" fill="#868E96" fontFamily="Nunito">MONDAY</text>
        </g>
      );
      break;
    case 'cabin':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="#B5743A" />
          {Array.from({length: 11}).map((_, i) => <g key={i}><rect x={0} y={i * 120} width={W} height={112} rx={50} fill="#C98A4B" stroke={OL} strokeWidth={5} /></g>)}
          <Window x={90} y={400} w={300} h={330} frame={f} frameColor="#8A4B22" />
          <rect x={600} y={520} width={380} height={FLOOR_Y - 520} fill="#868E96" stroke={OL} strokeWidth={7} />
          <rect x={650} y={760} width={280} height={FLOOR_Y - 760} rx={20} fill="#212529" stroke={OL} strokeWidth={6} />
          {[0, 1, 2].map((i) => {
            const h = 140 + Math.sin(f / 3 + i * 2) * 30;
            return <path key={i} d={`M ${700 + i * 60} ${FLOOR_Y - 20} q -30 ${-h / 2} 10 ${-h} q 40 ${h / 2} 10 ${h} Z`} fill={['#FF922B', '#FFD43B', '#FF6B6B'][i]} stroke={OL} strokeWidth={4} />;
          })}
          <rect x={580} y={480} width={420} height={50} fill="#8A4B22" stroke={OL} strokeWidth={6} />
        </g>
      );
      break;
    case 'voting':
      body = (
        <g>
          <Stripes base="#E7F5FF" stripe="#D0EBFF" />
          <rect x={0} y={330} width={W} height={130} fill="#1C3D8C" stroke={OL} strokeWidth={7} />
          <text x={540} y={420} fontSize={80} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">VOTE HERE</text>
          {[0, 1, 2].map((i) => <g key={i}>{Array.from({length: 7}).map((_, k) => <path key={k} d={`M ${120 + i * 300 + k * 40} 470 l 0 30`} stroke={k % 2 ? '#E2352F' : '#fff'} strokeWidth={14} />)}</g>)}
        </g>
      );
      break;
    case 'dorm':
      body = (
        <g>
          <Stripes base="#E5DBFF" stripe="#D0BFFF" />
          <Window x={640} y={430} w={320} h={330} frame={f} />
          <rect x={90} y={420} width={420} height={130} rx={14} fill="#2B3A8C" stroke={OL} strokeWidth={7} />
          <text x={300} y={505} fontSize={64} fontWeight={900} textAnchor="middle" fill="#FFD43B" fontFamily="Nunito">COLLEGE</text>
          <Garland frame={f} />
        </g>
      );
      break;
    case 'soccer':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="#8FD3FF" />
          <rect x={0} y={760} width={W} height={FLOOR_Y - 760} fill="#3CC85A" stroke={OL} strokeWidth={7} />
          <rect x={300} y={560} width={480} height={220} fill="none" stroke="#fff" strokeWidth={14} />
          {Array.from({length: 7}).map((_, i) => <line key={i} x1={300 + i * 80} y1={560} x2={300 + i * 80} y2={780} stroke="#fff" strokeWidth={3} opacity={0.6} />)}
          <rect x={290} y={550} width={500} height={240} fill="none" stroke={OL} strokeWidth={6} />
        </g>
      );
      break;
    case 'endcard_navy':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={H} fill="#2A2448" />
          {Array.from({length: 44}).map((_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 347 + f * 1.5) % H} r={i % 3 === 0 ? 5 : 3} fill="#fff" opacity={0.65} />)}
        </g>
      );
      break;
  }
  return <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{body}</svg>;
};

const Book: React.FC<{x: number; y: number; c: string; r?: number}> = ({x, y, c, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-70} y={-22} width={140} height={44} rx={6} fill={c} stroke={OL} strokeWidth={6} />
    <rect x={-58} y={-12} width={110} height={24} fill="#fff" stroke={OL} strokeWidth={3} />
  </g>
);
const Sock: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M -24 -70 L 24 -70 L 24 0 Q 24 26 -6 26 L -50 26 Q -66 26 -66 10 Q -66 -6 -40 -6 L -24 -6 Z" fill="#E2352F" stroke={OL} strokeWidth={6} />
    <rect x={-28} y={-82} width={56} height={22} rx={6} fill="#fff" stroke={OL} strokeWidth={5} />
  </g>
);
const SnowPile: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 220}) => (
  <path d={`M ${x - w / 2} ${y} Q ${x - w / 4} ${y - 70} ${x} ${y - 50} Q ${x + w / 4} ${y - 90} ${x + w / 2} ${y} Z`} fill="#fff" stroke={OL} strokeWidth={6} />
);
const Sticky: React.FC<{x: number; y: number; c: string; r?: number}> = ({x, y, c, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-50} y={-50} width={100} height={100} fill={c} stroke={OL} strokeWidth={5} /><path d="M -30 -15 h 60 M -30 5 h 40 M -30 25 h 50" stroke={OL} strokeWidth={4} opacity={0.5} /></g>
);

/** Set-level floor details so the bottom third is never empty (reference: rugs, toys, books, socks, snow). */
const FloorDecor: React.FC<{name: SetName}> = ({name}) => {
  switch (name) {
    case 'living_room_tree': case 'living_room_couch': case 'living_room_doorway': case 'grandma_living_room': case 'plain_wall':
      return <g><Sock x={110} y={1880} r={-20} /><Book x={980} y={1860} c="#2F80ED" r={12} /><Book x={960} y={1815} c="#FFC21A" r={4} /></g>;
    case 'party_room':
      return <g>{[[120, 1840, '#FF4D8D'], [960, 1860, '#FFC21A'], [520, 1880, '#3CC85A']].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={32} fill={c as string} stroke={OL} strokeWidth={6} />)}</g>;
    case 'classroom':
      return <g><Book x={140} y={1860} c="#E2352F" r={-8} /><Book x={950} y={1850} c="#2F80ED" r={10} /><Book x={930} y={1805} c="#3CC85A" r={2} /></g>;
    case 'kitchen_table':
      return <g><rect x={60} y={1790} width={160} height={90} rx={10} fill="#3CC85A" stroke={OL} strokeWidth={6} /><circle cx={950} cy={1840} r={44} fill="#FF4D4D" stroke={OL} strokeWidth={6} /><path d="M 950 1796 q 6 -20 20 -24" stroke={OL} strokeWidth={6} fill="none" /></g>;
    case 'school_hallway':
      return <g><Book x={540} y={1860} c="#9B5CFF" r={-6} /><Sticky x={130} y={1860} c="#FFD43B" r={10} /><path d="M 840 1880 q 40 -80 120 -60" stroke="#FF4D8D" strokeWidth={14} fill="none" strokeLinecap="round" /></g>;
    case 'infographic':
      return <g><Sticky x={110} y={1840} c="#FFD43B" r={-10} /><Sticky x={970} y={1860} c="#74C0FC" r={8} /><Sticky x={860} y={1880} c="#FF8FB8" r={-4} /></g>;
    case 'hospital_exterior':
      return <g><SnowPile x={140} y={1920} w={300} /><SnowPile x={960} y={1920} w={260} /><SnowPile x={560} y={1920} w={180} /></g>;
    case 'backyard_summer':
      return <g><circle cx={980} cy={1850} r={46} fill="#FFD43B" stroke={OL} strokeWidth={6} /><path d="M 100 1880 l 60 -80 l 60 80 Z" fill="#FF8A1F" stroke={OL} strokeWidth={6} /></g>;
    case 'phone_screen':
      return <g><Sticky x={150} y={1840} c="#FFD43B" r={-8} /><Sticky x={930} y={1850} c="#B197FC" r={8} /></g>;
    default:
      return null;
  }
};

/** Front layer: the floor, drawn over the characters' legs. */
export const SetFront: React.FC<{name: SetName; rug?: boolean}> = ({name, rug}) => {
  const k = FLOOR_OF[name];
  if (!k) return null;
  return <g><Floor kind={k} rug={rug} /><FloorDecor name={name} /></g>;
};

/** Both layers in one svg (contact sheets). */
export const SetArt: React.FC<{name: SetName; frame?: number; calendar?: 'december' | 'july' | null; tree?: boolean; counter?: boolean}> = ({name, frame = 0, tree}) => (
  <div style={{position: 'absolute', inset: 0}}>
    <SetBack name={name} frame={frame} tree={tree} />
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}><SetFront name={name} /></svg>
  </div>
);
