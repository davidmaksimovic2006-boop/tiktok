import React from 'react';
import {C} from '../theme';

const OL = C.outline;
const st = {stroke: OL, strokeWidth: 5, strokeLinejoin: 'round' as const};

export type Paper = 'reindeer' | 'confetti' | 'holly' | 'plain' | 'party';

// Patterns: include <Defs/> once in every <svg> that uses wrapping paper.
export const Defs: React.FC = () => (
  <defs>
    <pattern id="pReindeer" width="90" height="90" patternUnits="userSpaceOnUse">
      <rect width="90" height="90" fill={C.reindeerRed} />
      <g fill="#fff" stroke="none">
        <ellipse cx="45" cy="52" rx="13" ry="15" />
        <ellipse cx="45" cy="64" rx="7" ry="6" />
        <circle cx="45" cy="68" r="4" fill="#FF6B6B" />
        <path d="M 37 40 q -10 -8 -8 -20 M 33 30 q -8 -2 -10 -8 M 53 40 q 10 -8 8 -20 M 57 30 q 8 -2 10 -8" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="40" cy="50" r="2" fill={C.reindeerRed} /><circle cx="50" cy="50" r="2" fill={C.reindeerRed} />
      </g>
      <circle cx="8" cy="10" r="3" fill="#fff" opacity="0.8" /><circle cx="80" cy="84" r="3" fill="#fff" opacity="0.8" />
    </pattern>
    <pattern id="pConfetti" width="80" height="80" patternUnits="userSpaceOnUse">
      <rect width="80" height="80" fill="#FFFDF8" />
      {[[10, 12, '#FF6B6B'], [40, 8, '#4DABF7'], [66, 20, '#FFD43B'], [22, 38, '#51CF66'], [55, 45, '#B197FC'], [12, 66, '#FFA94D'], [44, 70, '#FF6B6B'], [70, 62, '#4DABF7'], [32, 54, '#FFD43B']].map(([x, y, c], i) => (
        <circle key={i} cx={x as number} cy={y as number} r={6} fill={c as string} />
      ))}
      <rect x="58" y="30" width="12" height="5" rx="2" fill="#FF8FA3" transform="rotate(30 64 32)" />
      <rect x="20" y="20" width="12" height="5" rx="2" fill="#51CF66" transform="rotate(-25 26 22)" />
    </pattern>
    <pattern id="pHolly" width="80" height="80" patternUnits="userSpaceOnUse">
      <rect width="80" height="80" fill="#2F7D4B" />
      <g stroke="#1F5A35" strokeWidth="2">
        <ellipse cx="28" cy="40" rx="16" ry="7" fill="#58B36F" transform="rotate(-30 28 40)" />
        <ellipse cx="52" cy="40" rx="16" ry="7" fill="#58B36F" transform="rotate(30 52 40)" />
      </g>
      <circle cx="40" cy="34" r="5" fill="#E5484D" /><circle cx="46" cy="40" r="5" fill="#E5484D" />
    </pattern>
    <pattern id="pParty" width="70" height="70" patternUnits="userSpaceOnUse">
      <rect width="70" height="70" fill="#74C0FC" />
      <path d="M 0 0 L 70 70 M -35 35 L 35 105 M 35 -35 L 105 35" stroke="#fff" strokeWidth="12" />
    </pattern>
    <filter id="sepia"><feColorMatrix type="matrix" values="0.39 0.77 0.19 0 0  0.35 0.69 0.17 0 0  0.27 0.53 0.13 0 0  0 0 0 1 0" /></filter>
  </defs>
);

const fillFor = (p: Paper) => (p === 'reindeer' ? 'url(#pReindeer)' : p === 'confetti' ? 'url(#pConfetti)' : p === 'holly' ? 'url(#pHolly)' : p === 'party' ? 'url(#pParty)' : '#F7C948');
const ribbonFor = (p: Paper) => (p === 'reindeer' ? '#FFFFFF' : p === 'confetti' ? '#FF6B6B' : p === 'holly' ? '#E5484D' : p === 'party' ? '#FFD43B' : '#E5484D');

export const Gift: React.FC<{x: number; y: number; w?: number; h?: number; paper: Paper; rot?: number}> = ({x, y, w = 160, h = 130, paper, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={fillFor(paper)} {...st} />
    <rect x={-w / 2 - 8} y={-h - 4} width={w + 16} height={h * 0.25} rx={6} fill={fillFor(paper)} {...st} />
    <rect x={-w * 0.07} y={-h - 4} width={w * 0.14} height={h + 4} fill={ribbonFor(paper)} stroke={OL} strokeWidth={3} />
    <path d={`M 0 ${-h - 4} q ${-w * 0.3} ${-h * 0.35} ${-w * 0.22} ${-h * 0.02} Z M 0 ${-h - 4} q ${w * 0.3} ${-h * 0.35} ${w * 0.22} ${-h * 0.02} Z`} fill={ribbonFor(paper)} stroke={OL} strokeWidth={4} />
  </g>
);

export const GiftBag: React.FC<{x: number; y: number; s?: number; wrapped?: boolean; rot?: number}> = ({x, y, s = 1, wrapped, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {!wrapped && <path d="M -40 -150 q 0 -60 40 -60 q 40 0 40 60" fill="none" stroke={OL} strokeWidth={9} />}
    {!wrapped && (
      <g>
        <path d="M -55 -150 L -20 -205 L 5 -150 Z" fill="#FFFFFF" {...st} />
        <path d="M -5 -150 L 30 -215 L 55 -150 Z" fill="#B2F2BB" {...st} />
      </g>
    )}
    <path d="M -85 -150 L 85 -150 L 100 0 L -100 0 Z" fill={wrapped ? 'url(#pConfetti)' : '#2F9E62'} {...st} />
    {!wrapped && <path d="M -85 -150 L 85 -150 L 88 -122 L -88 -122 Z" fill="#257D4E" />}
    {!wrapped && <path d="M -85 -150 L 85 -150 L 100 0 L -100 0 Z" fill="none" {...st} />}
    {wrapped && <path d="M -80 -150 Q 0 -190 80 -150" fill="url(#pConfetti)" {...st} />}
    <g transform="translate(0 -150)">
      <path d="M 0 0 q -50 -40 -40 5 Z M 0 0 q 50 -40 40 5 Z" fill="#E5484D" stroke={OL} strokeWidth={4} />
      <circle r={11} fill="#C92A2A" stroke={OL} strokeWidth={4} />
    </g>
    {!wrapped && (
      <g transform="translate(45 -75) rotate(12)">
        <rect x={-28} y={-18} width={56} height={36} rx={5} fill="#FFF3BF" stroke={OL} strokeWidth={3} />
        <text x={0} y={8} fontSize={20} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Nunito">x2</text>
      </g>
    )}
  </g>
);

export const Sparkles: React.FC<{x: number; y: number; frame: number; spread?: number; n?: number; color?: string}> = ({x, y, frame, spread = 150, n = 5, color = '#FFE066'}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const a = (i / n) * Math.PI * 2 + i;
      const ph = Math.sin((frame + i * 9) / 6);
      const sc = 0.5 + 0.5 * Math.max(0, ph);
      const px = x + Math.cos(a) * spread * (0.6 + (i % 3) * 0.2), py = y + Math.sin(a) * spread * 0.7;
      return <path key={i} d="M 0 -26 Q 4 -4 26 0 Q 4 4 0 26 Q -4 4 -26 0 Q -4 -4 0 -26 Z" fill={color} stroke={OL} strokeWidth={2.5} transform={`translate(${px} ${py}) scale(${sc})`} />;
    })}
  </g>
);

export const Hearts: React.FC<{x: number; y: number; frame: number; n?: number}> = ({x, y, frame, n = 5}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const t = ((frame + i * 11) % 45) / 45;
      const px = x + (i - n / 2) * 55 + Math.sin(frame / 8 + i) * 12, py = y - t * 260;
      return <path key={i} d="M 0 8 C -30 -14 -18 -40 0 -24 C 18 -40 30 -14 0 8 Z" fill="#FF6B8B" stroke={OL} strokeWidth={3} opacity={1 - t * 0.8} transform={`translate(${px} ${py}) scale(${1.2 + (i % 2) * 0.4})`} />;
    })}
  </g>
);

export const Confetti: React.FC<{x: number; y: number; frame: number; n?: number}> = ({x, y, frame, n = 26}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const a = (i / n) * Math.PI * 2;
      const t = Math.min(frame / 20, 1);
      const r = 40 + t * (180 + (i % 5) * 40);
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.8 + t * t * 120;
      return <rect key={i} x={-9} y={-5} width={18} height={10} rx={3} fill={['#FF6B6B', '#4DABF7', '#FFD43B', '#51CF66', '#B197FC'][i % 5]} transform={`translate(${px} ${py}) rotate(${frame * 12 + i * 40})`} />;
    })}
  </g>
);

export const Cake: React.FC<{x: number; y: number; s?: number; frame?: number; candles?: number}> = ({x, y, s = 1, frame = 0, candles = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={120} ry={18} fill="#fff" {...st} />
    <rect x={-90} y={-90} width={180} height={90} rx={12} fill="#FBD0E0" {...st} />
    <path d="M -90 -70 q 22 22 45 0 q 22 22 45 0 q 22 22 45 0 q 22 22 45 0" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
    {Array.from({length: candles}).map((_, i) => {
      const cx = (i - (candles - 1) / 2) * 34;
      return (
        <g key={i}>
          <rect x={cx - 7} y={-150} width={14} height={60} rx={4} fill="#74C0FC" stroke={OL} strokeWidth={3} />
          <path d={`M ${cx} -186 q 14 18 0 32 q -14 -14 0 -32`} fill="#FFA94D" stroke={OL} strokeWidth={3} transform={`rotate(${Math.sin(frame / 3 + i) * 6} ${cx} -154)`} />
        </g>
      );
    })}
  </g>
);

export const HighChair: React.FC<{x: number; y: number; s?: number; front?: boolean}> = ({x, y, s = 1, front}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {!front && (
      <g>
        <path d="M -110 0 L -80 -330 M 110 0 L 80 -330" stroke="#E9C46A" strokeWidth={26} strokeLinecap="round" />
        <path d="M -110 0 L -80 -330 M 110 0 L 80 -330" stroke={OL} strokeWidth={4} fill="none" opacity={0.4} />
        <rect x={-120} y={-540} width={240} height={230} rx={40} fill="#F4A261" {...st} />
      </g>
    )}
    {front && <rect x={-170} y={-330} width={340} height={40} rx={14} fill="#FFFDF8" {...st} />}
  </g>
);

export const WishList: React.FC<{x: number; y: number; s?: number; mode: 'long' | 'split' | 'labeled'; progress?: number; rot?: number}> = ({x, y, s = 1, mode, progress = 1, rot = 0}) => {
  const h = mode === 'long' ? 760 : 560;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-210} y={0} width={420} height={h} rx={8} fill="#FFFDF5" {...st} />
      <line x1={-160} y1={0} x2={-160} y2={h} stroke="#FF8787" strokeWidth={3} />
      {Array.from({length: Math.floor(h / 48)}).map((_, i) => <line key={i} x1={-200} y1={70 + i * 48} x2={200} y2={70 + i * 48} stroke="#A5D8FF" strokeWidth={3} />)}
      <text x={10} y={52} fontSize={40} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Fredoka">WISH LIST</text>
      {mode !== 'labeled' && Array.from({length: mode === 'long' ? 13 : 9}).map((_, i) => (
        <path key={i} d={`M ${-140} ${108 + i * 48} q 30 -12 60 0 t 60 0 t ${40 + (i % 3) * 30} 0`} fill="none" stroke="#495057" strokeWidth={4} strokeLinecap="round" />
      ))}
      {(mode === 'split' || mode === 'labeled') && (
        <line x1={0} y1={66} x2={0} y2={66 + (h - 80) * progress} stroke="#1C1C1C" strokeWidth={9} strokeLinecap="round" />
      )}
      {mode === 'labeled' && (
        <g fontFamily="Nunito" fontWeight={900} textAnchor="middle">
          <text x={-100} y={135} fontSize={28} fill="#E64980">BIRTHDAY</text>
          <text x={102} y={135} fontSize={26} fill={C.green}>CHRISTMAS</text>
          <g transform="translate(-105 230)"><rect x={-40} y={-30} width={80} height={50} rx={8} fill="#FBD0E0" stroke={OL} strokeWidth={3} /><rect x={-4} y={-58} width={8} height={28} fill="#74C0FC" /></g>
          <g transform="translate(105 240)"><path d="M -40 20 L 0 -60 L 40 20 Z" fill={C.green} stroke={OL} strokeWidth={3} /></g>
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M -180 ${330 + i * 48} q 25 -10 50 0 t 50 0 M 30 ${330 + i * 48} q 25 -10 50 0 t 50 0`} stroke="#495057" strokeWidth={4} fill="none" />)}
        </g>
      )}
      {mode === 'long' && <path d={`M -210 ${h} q 0 60 60 60 L 210 ${h + 60} L 210 ${h}`} fill="#F1EEE4" {...st} />}
    </g>
  );
};

export const Marker: React.FC<{x: number; y: number; rot?: number; skin?: string}> = ({x, y, rot = -30, skin = C.skinLight}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-14} y={-200} width={28} height={190} rx={10} fill="#212529" {...st} />
    <path d="M -10 -10 L 0 14 L 10 -10 Z" fill="#212529" {...st} />
    <ellipse cx={0} cy={-120} rx={60} ry={70} fill={skin} {...st} />
    <rect x={-48} y={-200} width={96} height={160} rx={30} fill="#2FA59A" {...st} transform="translate(0 -110)" />
  </g>
);

export const Phone: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; glow?: boolean}> = ({x, y, s = 1, children, glow}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow && <circle cx={0} cy={0} r={360} fill="#9FD4FF" opacity={0.18} />}
    <rect x={-190} y={-360} width={380} height={720} rx={50} fill="#22252E" {...st} />
    <rect x={-170} y={-330} width={340} height={660} rx={34} fill="#F8F9FA" />
    <rect x={-50} y={-345} width={100} height={18} rx={9} fill="#22252E" />
    {children}
  </g>
);

export const GroupChat: React.FC<{frame: number}> = ({frame}) => {
  const msg2 = frame > 14;
  return (
    <g fontFamily="Nunito" fontWeight={900}>
      <rect x={-170} y={-330} width={340} height={90} fill="#E9ECEF" />
      <text x={0} y={-276} fontSize={30} textAnchor="middle" fill={OL}>FAMILY</text>
      <path d="M -24 -258 L -18 -270 L -12 -258 Z" fill={C.green} />
      <g transform="translate(-150 -200)">
        <circle cx={22} cy={22} r={22} fill={C.skinBrown} stroke={OL} strokeWidth={3} />
        <text x={58} y={10} fontSize={18} fill="#868E96">UNCLE</text>
        <rect x={52} y={18} width={250} height={86} rx={20} fill="#fff" stroke="#CED4DA" strokeWidth={3} />
        <text x={70} y={54} fontSize={24} fill={OL}>MERRY CHRISTMAS</text>
        <text x={70} y={86} fontSize={24} fill={OL}>EVERYONE!!</text>
      </g>
      {msg2 && (
        <g transform="translate(-150 -60)">
          <circle cx={22} cy={22} r={22} fill={C.skinBrown} stroke={OL} strokeWidth={3} />
          <rect x={52} y={6} width={250} height={86} rx={20} fill="#fff" stroke="#CED4DA" strokeWidth={3} />
          <text x={70} y={42} fontSize={24} fill={OL}>OH AND HAPPY</text>
          <text x={70} y={74} fontSize={24} fill={OL}>BDAY KIDDO</text>
        </g>
      )}
      {msg2 && <text x={140} y={70} fontSize={18} textAnchor="end" fill="#ADB5BD">Seen</text>}
      <g transform="translate(0 280)">
        <rect x={-150} y={-26} width={300} height={52} rx={26} fill="#E9ECEF" />
      </g>
    </g>
  );
};

export const ClosedSign: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = -4}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -110 -190 L 0 -260 L 110 -190" fill="none" stroke={OL} strokeWidth={5} />
    <rect x={-230} y={-190} width={460} height={230} rx={14} fill="#FFF9DB" {...st} />
    <text x={0} y={-110} fontSize={62} fontWeight={900} textAnchor="middle" fill="#D94848" fontFamily="Nunito">CLOSED</text>
    <text x={0} y={-50} fontSize={34} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Nunito">FOR THE</text>
    <text x={0} y={2} fontSize={42} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Nunito">HOLIDAY</text>
  </g>
);

export const Wreath: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={80} fill="none" stroke="#2F7D4B" strokeWidth={46} />
    <circle r={80} fill="none" stroke="#58B36F" strokeWidth={20} strokeDasharray="10 16" />
    {[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 80} cy={Math.sin((a * Math.PI) / 180) * 80} r={10} fill="#E5484D" stroke={OL} strokeWidth={3} />)}
    <path d="M 0 80 q -40 -10 -50 30 l 50 -20 l 50 20 q -10 -40 -50 -30" fill="#E5484D" stroke={OL} strokeWidth={4} />
  </g>
);

export const Balloons: React.FC<{x: number; y: number; s?: number; frame?: number; colors?: string[]}> = ({x, y, s = 1, frame = 0, colors = ['#FF8FA3', '#74C0FC', '#FFD43B']}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {colors.map((c, i) => {
      const bx = (i - 1) * 70, by = -260 - (i % 2) * 60 + Math.sin(frame / 10 + i) * 6;
      return (
        <g key={i}>
          <path d={`M 0 0 Q ${bx * 0.5} ${by * 0.5} ${bx} ${by + 60}`} fill="none" stroke={OL} strokeWidth={3} />
          <ellipse cx={bx} cy={by} rx={52} ry={62} fill={c} {...st} />
          <ellipse cx={bx - 16} cy={by - 20} rx={10} ry={16} fill="#fff" opacity={0.6} />
        </g>
      );
    })}
  </g>
);

export const Invitations: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: 7}).map((_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 6 - 3} ${-i * 16}) rotate(${(i % 3) - 1})`}>
        <rect x={-100} y={-60} width={200} height={120} rx={6} fill={['#FFF3BF', '#FFE3E3', '#E7F5FF'][i % 3]} {...st} />
        <path d="M -100 -60 L 0 10 L 100 -60" fill="none" stroke={OL} strokeWidth={4} />
      </g>
    ))}
    <g transform="translate(0 -170)">
      <rect x={-60} y={-24} width={120} height={48} rx={24} fill="#fff" {...st} />
      <text x={0} y={12} fontSize={34} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Nunito">x24</text>
    </g>
  </g>
);

export const Chair: React.FC<{x: number; y: number; s?: number; hat?: boolean; color?: string}> = ({x, y, s = 1, hat, color = '#F4A261'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-210} width={100} height={130} rx={16} fill={color} {...st} />
    <rect x={-60} y={-90} width={120} height={26} rx={8} fill={color} {...st} />
    <path d="M -46 -64 L -46 0 M 46 -64 L 46 0" stroke={OL} strokeWidth={10} strokeLinecap="round" />
    {hat && (
      <g transform="translate(0 -92)">
        <path d="M -30 0 L 0 -80 L 30 0 Z" fill="#B197FC" {...st} />
        <circle cx={0} cy={-82} r={9} fill="#FFD43B" stroke={OL} strokeWidth={3} />
      </g>
    )}
  </g>
);

export const PartyTable: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 900}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-30} width={w} height={40} rx={10} fill="#fff" {...st} />
    <path d={`M ${-w / 2} 10 L ${-w / 2 + 20} 140 M ${w / 2} 10 L ${w / 2 - 20} 140`} stroke={OL} strokeWidth={10} />
    {Array.from({length: 8}).map((_, i) => <g key={i}><ellipse cx={-w / 2 + 60 + i * ((w - 120) / 7)} cy={-34} rx={34} ry={9} fill="#FFF" stroke={OL} strokeWidth={3} /><circle cx={-w / 2 + 60 + i * ((w - 120) / 7)} cy={-40} r={8} fill="#FF8FA3" /></g>)}
  </g>
);

export const EqualsBadge: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={58} fill={C.accent} {...st} />
    <rect x={-30} y={-20} width={60} height={13} rx={6} fill={OL} />
    <rect x={-30} y={7} width={60} height={13} rx={6} fill={OL} />
  </g>
);

export const GiftPile: React.FC<{x: number; y: number; s?: number; paper: Paper; n?: number; topper?: 'sunglasses' | 'santa' | null}> = ({x, y, s = 1, paper, n = 5, topper}) => {
  const slots = [[-120, 0, 170, 140, -3], [60, 0, 190, 160, 2], [-40, -140, 150, 120, 4], [110, -160, 120, 100, -5], [-150, -140, 110, 90, -2], [20, -260, 130, 100, 3]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {slots.slice(0, n).map(([gx, gy, w, h, r], i) => <Gift key={i} x={gx} y={gy} w={w} h={h} paper={paper} rot={r} />)}
      {topper === 'sunglasses' && (
        <g transform={`translate(0 ${n >= 6 ? -400 : -300})`}>
          <rect x={-90} y={-30} width={78} height={50} rx={18} fill="#212529" {...st} />
          <rect x={12} y={-30} width={78} height={50} rx={18} fill="#212529" {...st} />
          <path d="M -12 -14 L 12 -14" stroke={OL} strokeWidth={6} />
        </g>
      )}
      {topper === 'santa' && (
        <g transform={`translate(0 ${n >= 6 ? -380 : -280})`}>
          <path d="M -70 20 Q -20 -110 70 -50 L 70 20 Z" fill="#D93636" {...st} />
          <rect x={-80} y={10} width={160} height={30} rx={15} fill="#fff" {...st} />
          <circle cx={74} cy={-50} r={18} fill="#fff" {...st} />
        </g>
      )}
    </g>
  );
};

export const Tumbleweed: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => (
  <g transform={`translate(${x} ${y}) rotate(${frame * 9})`}>
    <circle r={60} fill="#D9B77E" stroke="#9C7A45" strokeWidth={5} opacity={0.9} />
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-50 + i * 14} -40 q 30 40 ${10 + i * 4} 80`} stroke="#9C7A45" strokeWidth={4} fill="none" />)}
  </g>
);

export const OldPhoto: React.FC<{x: number; y: number; s?: number; rot?: number; children?: React.ReactNode}> = ({x, y, s = 1, rot = -3, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300} y={-360} width={600} height={720} fill="#F4ECDA" {...st} />
    <g filter="url(#sepia)">
      <rect x={-260} y={-320} width={520} height={560} fill="#E6D3B3" />
      {children}
    </g>
    <rect x={-260} y={-320} width={520} height={560} fill="none" stroke={OL} strokeWidth={3} />
  </g>
);

export const PaperRoll: React.FC<{x: number; y: number; s?: number; unrolled?: number; paper?: Paper}> = ({x, y, s = 1, unrolled = 1, paper = 'confetti'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-260} width={unrolled * 520 + 60} height={260} fill={fillFor(paper)} {...st} />
    <rect x={-90} y={-280} width={70} height={300} rx={35} fill={fillFor(paper)} {...st} />
    <ellipse cx={-55} cy={-280} rx={35} ry={14} fill="#E9DCC8" {...st} />
  </g>
);

export const StarBadge: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -80 L 22 -26 L 80 -24 L 34 12 L 50 70 L 0 36 L -50 70 L -34 12 L -80 -24 L -22 -26 Z" fill="#FFD43B" {...st} />
  </g>
);

export const Pacifier: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse rx={34} ry={22} fill="#74C0FC" {...st} />
    <circle cy={-6} r={12} fill="#FFF" {...st} />
  </g>
);

export const BubbleBalloon: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => {
  const bob = Math.sin(frame / 9) * 10;
  return (
    <g transform={`translate(${x} ${y + bob})`}>
      <path d={`M 0 140 Q 30 260 0 380`} fill="none" stroke={OL} strokeWidth={4} />
      <rect x={-230} y={-40} width={460} height={170} rx={28} fill="#fff" {...st} />
      <path d="M -20 128 L 0 160 L 20 128" fill="#fff" stroke={OL} strokeWidth={5} />
      <rect x={-22} y={120} width={44} height={14} fill="#fff" />
      <text x={0} y={30} fontSize={44} fontWeight={900} textAnchor="middle" fill="#1C1C1C" fontFamily="Nunito">THIS COUNTS FOR</text>
      <text x={0} y={88} fontSize={44} fontWeight={900} textAnchor="middle" fill="#1C1C1C" fontFamily="Nunito">BOTH, OKAY?</text>
    </g>
  );
};

export const FloatNumbers: React.FC<{x: number; y: number; frame: number; nums: string[]}> = ({x, y, frame, nums}) => (
  <g fontFamily="Nunito" fontWeight={900}>
    {nums.map((n, i) => {
      const t = Math.max(0, Math.min(1, (frame - i * 8) / 10));
      return (
        <text key={i} x={x + i * 110} y={y - i * 40 - t * 30} fontSize={80} textAnchor="middle" fill={C.accent} stroke={OL} strokeWidth={8} paintOrder="stroke" opacity={t}>{n}</text>
      );
    })}
  </g>
);

export const CalendarCard: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-100} y={-120} width={200} height={240} rx={14} fill="#fff" {...st} />
    <rect x={-100} y={-120} width={200} height={60} rx={14} fill="#D94848" {...st} />
    <text x={0} y={-78} fontSize={34} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">DEC</text>
    {Array.from({length: 20}).map((_, i) => <rect key={i} x={-84 + (i % 5) * 34} y={-46 + Math.floor(i / 5) * 40} width={28} height={32} rx={4} fill="#F1F3F5" />)}
    <ellipse cx={-84 + 3 * 34 + 14} cy={-46 + 2 * 40 + 16} rx={30} ry={28} fill="none" stroke="#E5484D" strokeWidth={7} />
  </g>
);
