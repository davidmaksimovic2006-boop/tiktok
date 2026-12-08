import React from 'react';
import {C} from './theme';
import {noise2D} from '@remotion/noise';

export type Age = 'baby' | 'kid' | 'teen' | 'adult';
export type Hair = 'bowl' | 'short' | 'long' | 'bun' | 'ponytail' | 'curly' | 'pigtails' | 'baby' | 'bald' | 'spiky' | 'spacebuns';
export type Expr =
  | 'neutral' | 'happy' | 'smile' | 'grin' | 'excited' | 'sad' | 'deadpan' | 'confused' | 'worried'
  | 'surprised' | 'sly' | 'focused' | 'wink' | 'awkward' | 'pitying' | 'curious' | 'warm' | 'teary_happy'
  | 'bored' | 'hopeful';
export type Arms = 'down' | 'hold' | 'raiseR' | 'raiseL' | 'thumbs' | 'wave' | 'offerR' | 'hug';
export type Hat = 'party' | 'party1' | 'beanie' | 'crown' | 'santa';

export type CharProps = {
  x: number; y: number; s?: number; flip?: boolean;
  age: Age; skin: string; hair: Hair; hairColor: string; top: string; bottom?: string;
  expr?: Expr; arms?: Arms; glasses?: boolean; beard?: string; hat?: Hat; sweater?: boolean; coat?: boolean;
  tie?: boolean; holdItem?: React.ReactNode; tilt?: number; frame?: number; seed?: number; onesie?: boolean; talk?: boolean; hoodie?: boolean; still?: boolean;
};

const DIM: Record<Age, {R: number; th: number; tw: number; lh: number; al: number}> = {
  baby: {R: 92, th: 92, tw: 128, lh: 18, al: 50},
  kid: {R: 100, th: 116, tw: 132, lh: 52, al: 82},
  teen: {R: 104, th: 138, tw: 142, lh: 78, al: 100},
  adult: {R: 108, th: 158, tw: 152, lh: 90, al: 114},
};

const OL = C.outline;
const SW = 4.5;

// ------------------------------------------------------------------ face
type EyeKind = 'open' | 'half' | 'happy' | 'wink' | 'side' | 'wide' | 'teary' | 'blink';
type BrowKind = 'normal' | 'raised' | 'sad' | 'angry' | 'oneUp' | 'flat';
type MouthKind = 'smile' | 'small' | 'grin' | 'open' | 'o' | 'flat' | 'frown' | 'smirk' | 'wobble' | 'tongue';

const EXPR: Record<Expr, [EyeKind, BrowKind, MouthKind]> = {
  neutral: ['open', 'normal', 'small'],
  happy: ['open', 'normal', 'smile'],
  smile: ['open', 'normal', 'smile'],
  grin: ['happy', 'raised', 'grin'],
  excited: ['wide', 'raised', 'open'],
  sad: ['open', 'sad', 'frown'],
  deadpan: ['half', 'flat', 'flat'],
  confused: ['open', 'oneUp', 'wobble'],
  worried: ['open', 'sad', 'wobble'],
  surprised: ['wide', 'raised', 'o'],
  sly: ['side', 'angry', 'smirk'],
  focused: ['open', 'angry', 'tongue'],
  wink: ['wink', 'raised', 'grin'],
  awkward: ['open', 'sad', 'wobble'],
  pitying: ['open', 'sad', 'small'],
  curious: ['open', 'oneUp', 'o'],
  warm: ['happy', 'normal', 'smile'],
  teary_happy: ['teary', 'sad', 'smile'],
  bored: ['half', 'flat', 'flat'],
  hopeful: ['wide', 'raised', 'smile'],
};

const Eye: React.FC<{cx: number; cy: number; R: number; kind: EyeKind; skin: string; left: boolean}> = ({cx, cy, R, kind, skin, left}) => {
  const rx = R * 0.105, ry = R * 0.135;
  if (kind === 'happy' || kind === 'teary' || (kind === 'wink' && !left)) {
    return (
      <g>
        <path d={`M ${cx - rx * 1.2} ${cy + ry * 0.3} Q ${cx} ${cy - ry * 1.3} ${cx + rx * 1.2} ${cy + ry * 0.3}`} fill="none" stroke={OL} strokeWidth={R * 0.07} strokeLinecap="round" />
        {kind === 'teary' && <path d={`M ${cx + (left ? -rx : rx)} ${cy + ry * 0.6} q ${-R * 0.04} ${R * 0.12} 0 ${R * 0.16} q ${R * 0.04} ${-R * 0.04} 0 ${-R * 0.16}`} fill="#8FD3F4" stroke="#4BA3CF" strokeWidth={2} />}
      </g>
    );
  }
  if (kind === 'blink') {
    return <path d={`M ${cx - rx * 1.1} ${cy} L ${cx + rx * 1.1} ${cy}`} stroke={OL} strokeWidth={R * 0.06} strokeLinecap="round" />;
  }
  const k = kind === 'wide' ? 1.15 : 1;
  const ex = R * 0.165 * k, ey = R * 0.2 * k;
  const dx = kind === 'side' ? R * 0.06 : 0;
  const ir = R * 0.125 * k;
  const id = `clip${Math.round(cx * 10)}${Math.round(cy * 10)}${Math.round(R)}`;
  return (
    <g>
      <clipPath id={id}><ellipse cx={cx} cy={cy} rx={ex} ry={ey} /></clipPath>
      <ellipse cx={cx} cy={cy} rx={ex} ry={ey} fill="#fff" />
      <g clipPath={`url(#${id})`}>
        <circle cx={cx + dx} cy={cy + R * 0.02} r={ir} fill="#8A4B22" />
        <circle cx={cx + dx} cy={cy + R * 0.02} r={ir * 0.72} fill="#5A2E12" />
        <circle cx={cx + dx} cy={cy + R * 0.02} r={ir * 0.42} fill="#1A1210" />
        <circle cx={cx + dx + ir * 0.38} cy={cy - ir * 0.3} r={ir * 0.32} fill="#fff" />
        <circle cx={cx + dx - ir * 0.35} cy={cy + ir * 0.4} r={ir * 0.14} fill="#fff" />
        {kind === 'half' && <rect x={cx - ex * 1.2} y={cy - ey * 1.2} width={ex * 2.4} height={ey * 1.15} fill={skin} />}
      </g>
      <ellipse cx={cx} cy={cy} rx={ex} ry={ey} fill="none" stroke={OL} strokeWidth={R * 0.045} />
      {kind === 'half' ? (
        <path d={`M ${cx - ex * 1.1} ${cy - ey * 0.05} L ${cx + ex * 1.1} ${cy - ey * 0.05}`} stroke={OL} strokeWidth={R * 0.06} strokeLinecap="round" />
      ) : (
        <path d={`M ${cx - ex * 1.05} ${cy - ey * 0.35} Q ${cx} ${cy - ey * 1.35} ${cx + ex * 1.05} ${cy - ey * 0.35}`} fill="none" stroke={OL} strokeWidth={R * 0.065} strokeLinecap="round" />
      )}
      {kind !== 'half' && <path d={`M ${cx + (left ? -1 : 1) * ex * 0.95} ${cy - ey * 0.55} l ${(left ? -1 : 1) * R * 0.07} ${-R * 0.05}`} stroke={OL} strokeWidth={R * 0.04} strokeLinecap="round" />}
    </g>
  );
};

const Brow: React.FC<{cx: number; cy: number; R: number; kind: BrowKind; left: boolean}> = ({cx, cy, R, kind, left}) => {
  const w = R * 0.13;
  const inner = left ? 1 : -1; // inner end is toward the nose
  let y1 = cy, y2 = cy, up = -R * 0.03;
  if (kind === 'raised') { y1 -= R * 0.08; y2 -= R * 0.08; }
  if (kind === 'sad') { y1 += inner > 0 ? 0 : -R * 0.07; y2 += inner > 0 ? -R * 0.07 : 0; up = 0; }
  if (kind === 'angry') { y1 += inner > 0 ? -R * 0.03 : R * 0.04; y2 += inner > 0 ? R * 0.04 : -R * 0.03; up = 0; }
  if (kind === 'oneUp' && !left) { y1 -= R * 0.12; y2 -= R * 0.12; }
  if (kind === 'flat') { up = 0; y1 += R * 0.03; y2 += R * 0.03; }
  return <path d={`M ${cx - w} ${y1} Q ${cx} ${Math.min(y1, y2) + up} ${cx + w} ${y2}`} fill="none" stroke={OL} strokeWidth={R * 0.055} strokeLinecap="round" />;
};

const Mouth: React.FC<{cx: number; cy: number; R: number; kind: MouthKind}> = ({cx, cy, R, kind}) => {
  const w = R * 0.14, lw = R * 0.05;
  switch (kind) {
    case 'smile':
      return <path d={`M ${cx - w} ${cy - R * 0.02} Q ${cx} ${cy + R * 0.12} ${cx + w} ${cy - R * 0.02}`} fill="none" stroke={OL} strokeWidth={lw} strokeLinecap="round" />;
    case 'small':
      return <path d={`M ${cx - w * 0.55} ${cy} Q ${cx} ${cy + R * 0.06} ${cx + w * 0.55} ${cy}`} fill="none" stroke={OL} strokeWidth={lw} strokeLinecap="round" />;
    case 'grin':
      return (
        <g>
          <path d={`M ${cx - w * 1.3} ${cy - R * 0.04} L ${cx + w * 1.3} ${cy - R * 0.04} Q ${cx + w * 1.1} ${cy + R * 0.24} ${cx} ${cy + R * 0.24} Q ${cx - w * 1.1} ${cy + R * 0.24} ${cx - w * 1.3} ${cy - R * 0.04} Z`} fill="#7A2E2E" stroke={OL} strokeWidth={lw * 0.8} strokeLinejoin="round" />
          <path d={`M ${cx - w * 1.15} ${cy - R * 0.02} L ${cx + w * 1.15} ${cy - R * 0.02} L ${cx + w} ${cy + R * 0.04} L ${cx - w} ${cy + R * 0.04} Z`} fill="#fff" />
          <ellipse cx={cx} cy={cy + R * 0.17} rx={w * 0.6} ry={R * 0.05} fill="#E8797B" />
        </g>
      );
    case 'open':
      return (
        <g>
          <ellipse cx={cx} cy={cy + R * 0.05} rx={w * 0.8} ry={R * 0.11} fill="#7A2E2E" stroke={OL} strokeWidth={lw * 0.8} />
          <ellipse cx={cx} cy={cy + R * 0.11} rx={w * 0.45} ry={R * 0.04} fill="#E8797B" />
        </g>
      );
    case 'o':
      return <ellipse cx={cx} cy={cy + R * 0.04} rx={R * 0.055} ry={R * 0.07} fill="#7A2E2E" stroke={OL} strokeWidth={lw * 0.7} />;
    case 'flat':
      return <path d={`M ${cx - w * 0.7} ${cy + R * 0.03} L ${cx + w * 0.7} ${cy + R * 0.03}`} stroke={OL} strokeWidth={lw} strokeLinecap="round" />;
    case 'frown':
      return <path d={`M ${cx - w * 0.8} ${cy + R * 0.07} Q ${cx} ${cy - R * 0.04} ${cx + w * 0.8} ${cy + R * 0.07}`} fill="none" stroke={OL} strokeWidth={lw} strokeLinecap="round" />;
    case 'smirk':
      return <path d={`M ${cx - w * 0.8} ${cy + R * 0.03} Q ${cx + w * 0.3} ${cy + R * 0.06} ${cx + w} ${cy - R * 0.05}`} fill="none" stroke={OL} strokeWidth={lw} strokeLinecap="round" />;
    case 'wobble':
      return <path d={`M ${cx - w} ${cy + R * 0.04} q ${w * 0.33} ${-R * 0.05} ${w * 0.66} 0 t ${w * 0.66} 0 t ${w * 0.66} 0`} fill="none" stroke={OL} strokeWidth={lw} strokeLinecap="round" />;
    case 'tongue':
      return (
        <g>
          <path d={`M ${cx - w} ${cy} Q ${cx} ${cy + R * 0.08} ${cx + w} ${cy}`} fill="none" stroke={OL} strokeWidth={lw} strokeLinecap="round" />
          <path d={`M ${cx + w * 0.1} ${cy + R * 0.04} q ${w * 0.35} ${R * 0.16} ${w * 0.7} 0`} fill="#E8797B" stroke={OL} strokeWidth={lw * 0.7} />
        </g>
      );
  }
};

// ------------------------------------------------------------------ hair
const hairBack = (style: Hair, R: number, color: string) => {
  const st = {fill: color, stroke: OL, strokeWidth: SW};
  switch (style) {
    case 'long':
      return <path d={`M ${-R * 1.04} ${-R * 0.1} Q ${-R * 1.15} ${R * 0.9} ${-R * 0.95} ${R * 1.15} L ${R * 0.95} ${R * 1.15} Q ${R * 1.15} ${R * 0.9} ${R * 1.04} ${-R * 0.1} Z`} {...st} />;
    case 'ponytail':
      return <ellipse cx={R * 1.0} cy={R * 0.35} rx={R * 0.3} ry={R * 0.55} transform={`rotate(-20 ${R} ${R * 0.35})`} {...st} />;
    case 'bun':
      return <circle cx={0} cy={-R * 1.2} r={R * 0.34} {...st} />;
    case 'curly':
      return (
        <g {...st}>
          {[-1.0, -0.6, -0.2, 0.2, 0.6, 1.0].map((k, i) => (
            <circle key={i} cx={k * R} cy={-R * (0.75 - Math.abs(k) * 0.45)} r={R * 0.42} />
          ))}
        </g>
      );
    case 'spacebuns':
      return (
        <g>
          {[-1, 1].map((k) => (
            <g key={k}>
              <circle cx={k * R * 0.62} cy={-R * 0.98} r={R * 0.36} fill={color} stroke={OL} strokeWidth={SW} />
              <path d={`M ${k * R * 0.62 - R * 0.18} ${-R * 0.98 + R * 0.1} q ${R * 0.18} ${R * 0.12} ${R * 0.36} 0`} stroke={OL} strokeWidth={SW * 0.6} fill="none" opacity={0.4} />
            </g>
          ))}
        </g>
      );
    case 'pigtails':
      return (
        <g {...st}>
          <circle cx={-R * 1.08} cy={-R * 0.05} r={R * 0.32} />
          <circle cx={R * 1.08} cy={-R * 0.05} r={R * 0.32} />
        </g>
      );
    default:
      return null;
  }
};

const hairFront = (style: Hair, R: number, color: string) => {
  const st = {fill: color, stroke: OL, strokeWidth: SW, strokeLinejoin: 'round' as const};
  const cap = `M ${-R * 1.03} ${R * 0.12} A ${R * 1.04} ${R * 1.04} 0 1 1 ${R * 1.03} ${R * 0.12}`;
  switch (style) {
    case 'bowl':
      return <path d={`${cap} L ${R * 0.93} ${-R * 0.12} Q ${R * 0.62} ${-R * 0.42} ${R * 0.22} ${-R * 0.33} Q ${-R * 0.12} ${-R * 0.5} ${-R * 0.5} ${-R * 0.33} Q ${-R * 0.82} ${-R * 0.22} ${-R * 0.93} ${-R * 0.02} Z`} {...st} />;
    case 'short':
      return <path d={`M ${-R * 1.0} ${-R * 0.05} A ${R * 1.03} ${R * 1.03} 0 1 1 ${R * 1.0} ${-R * 0.05} L ${R * 0.86} ${-R * 0.32} Q ${R * 0.3} ${-R * 0.58} ${-R * 0.15} ${-R * 0.5} Q ${-R * 0.6} ${-R * 0.56} ${-R * 0.88} ${-R * 0.3} Z`} {...st} />;
    case 'spiky':
      return <path d={`M ${-R * 1.0} ${-R * 0.05} L ${-R * 0.95} ${-R * 0.7} L ${-R * 0.7} ${-R * 0.85} L ${-R * 0.55} ${-R * 1.2} L ${-R * 0.25} ${-R * 1.0} L ${0} ${-R * 1.3} L ${R * 0.25} ${-R * 1.02} L ${R * 0.6} ${-R * 1.2} L ${R * 0.72} ${-R * 0.85} L ${R * 0.98} ${-R * 0.7} L ${R * 1.0} ${-R * 0.05} L ${R * 0.85} ${-R * 0.35} Q ${R * 0.3} ${-R * 0.55} ${-R * 0.15} ${-R * 0.48} Q ${-R * 0.6} ${-R * 0.55} ${-R * 0.86} ${-R * 0.32} Z`} {...st} />;
    case 'long':
    case 'ponytail':
      return <path d={`${cap} L ${R * 0.98} ${R * 0.35} Q ${R * 0.78} ${-R * 0.45} ${R * 0.05} ${-R * 0.46} Q ${-R * 0.55} ${-R * 0.42} ${-R * 0.98} ${R * 0.38} Z`} {...st} />;
    case 'bun':
      return <path d={`M ${-R * 1.02} ${R * 0.0} A ${R * 1.04} ${R * 1.04} 0 1 1 ${R * 1.02} ${R * 0.0} Q ${R * 0.7} ${-R * 0.48} ${0} ${-R * 0.5} Q ${-R * 0.7} ${-R * 0.48} ${-R * 1.02} ${R * 0.0} Z`} {...st} />;
    case 'curly':
      return (
        <g {...st}>
          {[-0.75, -0.38, 0, 0.38, 0.75].map((k, i) => (
            <circle key={i} cx={k * R} cy={-R * (0.62 - Math.abs(k) * 0.25)} r={R * 0.26} />
          ))}
        </g>
      );
    case 'spacebuns':
      return (
        <g>
          <path d={`${cap} L ${R * 0.98} ${R * 0.22} Q ${R * 0.86} ${-R * 0.38} ${R * 0.2} ${-R * 0.44} Q ${-R * 0.28} ${-R * 0.3} ${-R * 0.5} ${-R * 0.5} Q ${-R * 0.86} ${-R * 0.2} ${-R * 0.98} ${R * 0.22} Z`} fill={color} stroke={OL} strokeWidth={SW} strokeLinejoin="round" />
          {[-1, 1].map((k) => <rect key={k} x={k * R * 0.42 - R * 0.13} y={-R * 0.76} width={R * 0.26} height={R * 0.14} rx={R * 0.07} fill="#FFC21A" stroke={OL} strokeWidth={SW * 0.7} transform={`rotate(${k * 28} ${k * R * 0.42} ${-R * 0.69})`} />)}
        </g>
      );
    case 'pigtails':
      return <path d={`${cap} L ${R * 0.96} ${R * 0.05} Q ${R * 0.5} ${-R * 0.5} ${0} ${-R * 0.42} Q ${-R * 0.5} ${-R * 0.5} ${-R * 0.96} ${R * 0.05} Z`} {...st} />;
    case 'baby':
      return <path d={`M ${-R * 0.05} ${-R * 0.98} q ${R * 0.12} ${-R * 0.25} ${R * 0.22} ${-R * 0.1} q ${R * 0.05} ${R * 0.12} ${-R * 0.08} ${R * 0.1}`} fill="none" stroke={OL} strokeWidth={SW} strokeLinecap="round" />;
    default:
      return null;
  }
};

const HatEl: React.FC<{hat: Hat; R: number}> = ({hat, R}) => {
  const st = {stroke: OL, strokeWidth: SW, strokeLinejoin: 'round' as const};
  if (hat === 'party' || hat === 'party1') {
    return (
      <g transform={`translate(${R * 0.25} ${-R * 0.85}) rotate(12)`}>
        <path d={`M ${-R * 0.32} 0 L 0 ${-R * 0.85} L ${R * 0.32} 0 Z`} fill="#5BC0EB" {...st} />
        <path d={`M ${-R * 0.21} ${-R * 0.28} L ${R * 0.21} ${-R * 0.28} M ${-R * 0.11} ${-R * 0.56} L ${R * 0.11} ${-R * 0.56}`} stroke="#FFE066" strokeWidth={R * 0.07} />
        <circle cx={0} cy={-R * 0.88} r={R * 0.1} fill="#FF6B6B" {...st} />
        {hat === 'party1' && <text x={0} y={-R * 0.08} fontSize={R * 0.34} fontWeight={900} textAnchor="middle" fill="#fff" stroke={OL} strokeWidth={3} paintOrder="stroke" fontFamily="Nunito">1</text>}
      </g>
    );
  }
  if (hat === 'beanie') {
    return (
      <g>
        <path d={`M ${-R * 1.0} ${-R * 0.2} A ${R * 1.02} ${R * 1.02} 0 0 1 ${R * 1.0} ${-R * 0.2} Z`} fill="#E5484D" {...st} />
        <rect x={-R * 1.06} y={-R * 0.32} width={R * 2.12} height={R * 0.26} rx={R * 0.1} fill="#fff" {...st} />
        <circle cx={0} cy={-R * 1.08} r={R * 0.2} fill="#fff" {...st} />
        <circle cx={-R * 0.4} cy={-R * 0.75} r={R * 0.05} fill="#fff" />
        <circle cx={R * 0.35} cy={-R * 0.6} r={R * 0.05} fill="#fff" />
      </g>
    );
  }
  if (hat === 'santa') {
    return (
      <g>
        <path d={`M ${-R * 0.95} ${-R * 0.35} Q ${-R * 0.2} ${-R * 1.5} ${R * 0.9} ${-R * 1.0} L ${R * 0.95} ${-R * 0.35} Z`} fill="#D93636" {...st} />
        <circle cx={R * 0.95} cy={-R * 0.98} r={R * 0.16} fill="#fff" {...st} />
        <rect x={-R * 1.02} y={-R * 0.45} width={R * 2.04} height={R * 0.24} rx={R * 0.12} fill="#fff" {...st} />
      </g>
    );
  }
  // paper crown
  return (
    <path d={`M ${-R * 0.55} ${-R * 0.72} L ${-R * 0.55} ${-R * 1.12} L ${-R * 0.28} ${-R * 0.9} L 0 ${-R * 1.2} L ${R * 0.28} ${-R * 0.9} L ${R * 0.55} ${-R * 1.12} L ${R * 0.55} ${-R * 0.72} Z`} fill="#FFD43B" {...st} />
  );
};

// ------------------------------------------------------------------ body
const armPath = (pose: Arms, side: 1 | -1, d: typeof DIM['adult'], top: number) => {
  const sx = side * (d.tw / 2 - 10), sy = top + 26;
  const L = d.al;
  switch (pose) {
    case 'hold':
      return {pts: [[sx, sy], [side * (d.tw / 2 + 4), sy + L * 0.55], [side * d.tw * 0.16, sy + L * 0.62]], hand: [side * d.tw * 0.16, sy + L * 0.62]};
    case 'hug':
      return {pts: [[sx, sy], [side * (d.tw / 2 + 6), sy + L * 0.45], [-side * d.tw * 0.05, sy + L * 0.42]], hand: [-side * d.tw * 0.05, sy + L * 0.42]};
    case 'thumbs':
      return {pts: [[sx, sy], [side * (d.tw / 2 + 22), sy + L * 0.55], [side * (d.tw / 2 + 12), sy + L * 0.12]], hand: [side * (d.tw / 2 + 12), sy + L * 0.12]};
    case 'raiseR':
    case 'raiseL':
    case 'wave': {
      const up = (pose === 'raiseR' && side === 1) || (pose === 'raiseL' && side === -1) || (pose === 'wave' && side === 1);
      if (up) return {pts: [[sx, sy], [side * (d.tw / 2 + 34), sy - L * 0.35], [side * (d.tw / 2 + 40), sy - L * 0.85]], hand: [side * (d.tw / 2 + 40), sy - L * 0.85]};
      break;
    }
    case 'offerR':
      if (side === 1) return {pts: [[sx, sy], [side * (d.tw / 2 + 30), sy + L * 0.45], [side * (d.tw / 2 + 85), sy + L * 0.3]], hand: [side * (d.tw / 2 + 85), sy + L * 0.3]};
      break;
  }
  return {pts: [[sx, sy], [side * (d.tw / 2 + 16), sy + L * 0.5], [side * (d.tw / 2 + 14), sy + L * 0.92]], hand: [side * (d.tw / 2 + 14), sy + L * 0.92]};
};

const Arm: React.FC<{pts: number[][]; hand: number[]; color: string; skin: string; thick: number; thumb?: boolean; side: number}> = ({pts, hand, color, skin, thick, thumb, side}) => {
  const d = `M ${pts[0][0]} ${pts[0][1]} Q ${pts[1][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]}`;
  return (
    <g>
      <path d={d} fill="none" stroke={OL} strokeWidth={thick + SW * 2} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={thick} strokeLinecap="round" />
      <circle cx={hand[0]} cy={hand[1]} r={thick * 0.55} fill={skin} stroke={OL} strokeWidth={SW} />
      {thumb && <rect x={hand[0] - thick * 0.15} y={hand[1] - thick * 0.95} width={thick * 0.3} height={thick * 0.55} rx={thick * 0.15} fill={skin} stroke={OL} strokeWidth={SW * 0.8} transform={`rotate(${side * 8} ${hand[0]} ${hand[1]})`} />}
    </g>
  );
};

export const Character: React.FC<CharProps> = (p) => {
  const d = DIM[p.age];
  const {R, th, tw, lh} = d;
  const s = p.s ?? 1;
  const expr = p.expr ?? 'neutral';
  let [eye, brow, mouth] = EXPR[expr];
  // blink every ~3.3 s, staggered per character
  const f = p.frame ?? 0;
  const ph = (f + (p.seed ?? 0) * 37) % 76;
  if ((eye === 'open' || eye === 'side' || eye === 'wide') && ph >= 72 && ph < 75) eye = 'blink';
  const talkMouth: MouthKind = p.talk ? (Math.floor(f / 3) % 2 === 0 ? 'open' : mouth === 'grin' ? 'grin' : 'small') : mouth;
  // organic idle motion (@remotion/noise): breathing bob + slow head sway, different per character
  const sd = String(p.seed ?? 0);
  const bob = noise2D('bob' + sd, f / 18, 0) * 7;
  const sway = noise2D('sway' + sd, f / 40, 0) * 3.5;
  const top = -lh - th;
  const headY = top - R * 0.82;
  const bottom = p.bottom ?? '#3B5BDB';
  const arms = p.arms ?? 'down';
  const armL = armPath(arms, -1, d, top);
  const armR = armPath(arms, 1, d, top);
  const thick = p.age === 'baby' ? 30 : p.age === 'kid' ? 34 : 38;
  const tilt = (p.tilt ?? 0) + (p.still ? 0 : sway);
  const st = {stroke: OL, strokeWidth: SW, strokeLinejoin: 'round' as const};
  const isBaby = p.age === 'baby';
  return (
    <g transform={`translate(${p.x} ${p.y + (p.still ? 0 : bob * s)}) scale(${(p.flip ? -1 : 1) * s} ${s * (p.still ? 1 : 1 + noise2D('breath' + sd, f / 22, 0) * 0.012)})`}>
      {/* shadow */}
      <ellipse cx={0} cy={2} rx={tw * 0.62} ry={14} fill="#000" opacity={0.08} />
      {/* legs */}
      {isBaby ? (
        <g>
          <ellipse cx={-tw * 0.22} cy={-8} rx={tw * 0.16} ry={13} fill={p.top} {...st} />
          <ellipse cx={tw * 0.22} cy={-8} rx={tw * 0.16} ry={13} fill={p.top} {...st} />
        </g>
      ) : (
        <g>
          <rect x={-tw * 0.32} y={-lh - 10} width={tw * 0.27} height={lh + 4} rx={10} fill={bottom} {...st} />
          <rect x={tw * 0.05} y={-lh - 10} width={tw * 0.27} height={lh + 4} rx={10} fill={bottom} {...st} />
          <ellipse cx={-tw * 0.2} cy={-6} rx={tw * 0.19} ry={12} fill="#2F2A2A" />
          <ellipse cx={tw * 0.2} cy={-6} rx={tw * 0.19} ry={12} fill="#2F2A2A" />
          <ellipse cx={-tw * 0.22} cy={-10} rx={tw * 0.07} ry={3} fill="#fff" opacity={0.5} />
          <ellipse cx={tw * 0.18} cy={-10} rx={tw * 0.07} ry={3} fill="#fff" opacity={0.5} />
        </g>
      )}
      {/* back arm for hold-type poses is drawn after torso so hands sit in front */}
      {/* torso */}
      {isBaby ? (
        <path d={`M ${-tw * 0.42} ${top + 18} Q ${-tw * 0.55} ${-10} ${-tw * 0.1} ${-12} L ${tw * 0.1} ${-12} Q ${tw * 0.55} ${-10} ${tw * 0.42} ${top + 18} Q 0 ${top - 8} ${-tw * 0.42} ${top + 18} Z`} fill={p.top} {...st} />
      ) : (
        <path d={`M ${-tw * 0.4} ${top + 4} Q ${-tw * 0.5} ${top + 6} ${-tw * 0.5} ${top + 30} L ${-tw * 0.52} ${-lh + 6} Q ${-tw * 0.52} ${-lh + 14} ${-tw * 0.44} ${-lh + 14} L ${tw * 0.44} ${-lh + 14} Q ${tw * 0.52} ${-lh + 14} ${tw * 0.52} ${-lh + 6} L ${tw * 0.5} ${top + 30} Q ${tw * 0.5} ${top + 6} ${tw * 0.4} ${top + 4} Z`} fill={p.top} {...st} />
      )}
      {p.sweater && !isBaby && (
        <g>
          <path d={`M ${-tw * 0.5} ${-lh - th * 0.35} l ${tw * 0.125} ${-16} l ${tw * 0.125} 16 l ${tw * 0.125} -16 l ${tw * 0.125} 16 l ${tw * 0.125} -16 l ${tw * 0.125} 16 l ${tw * 0.125} -16 l ${tw * 0.125} 16`} fill="none" stroke="#fff" strokeWidth={7} />
          <path d={`M 0 ${top + th * 0.2} l -22 34 h 44 Z`} fill={C.green} stroke="#fff" strokeWidth={3} />
          <circle cx={0} cy={top + th * 0.2} r={5} fill="#FFD43B" />
        </g>
      )}
      {p.coat && !isBaby && (
        <g>
          <path d={`M 0 ${top + 8} L 0 ${-lh + 12}`} stroke={OL} strokeWidth={4} />
          <circle cx={-12} cy={top + th * 0.4} r={5} fill={OL} /><circle cx={-12} cy={top + th * 0.65} r={5} fill={OL} />
          <rect x={-tw * 0.42} y={top - 6} width={tw * 0.84} height={22} rx={11} fill="#F4F1EC" {...st} />
        </g>
      )}
      {p.hoodie && !isBaby && (
        <g>
          <path d={`M ${-tw * 0.36} ${top + 2} Q 0 ${top + 46} ${tw * 0.36} ${top + 2} Q ${tw * 0.2} ${top + 22} 0 ${top + 24} Q ${-tw * 0.2} ${top + 22} ${-tw * 0.36} ${top + 2} Z`} fill={C.heroDark} stroke={OL} strokeWidth={SW} />
          <path d={`M ${-tw * 0.1} ${top + 24} l -4 ${th * 0.32} M ${tw * 0.1} ${top + 24} l 4 ${th * 0.32}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
          <circle cx={-tw * 0.1 - 4} cy={top + 24 + th * 0.32} r={5} fill="#fff" stroke={OL} strokeWidth={2} />
          <circle cx={tw * 0.1 + 4} cy={top + 24 + th * 0.32} r={5} fill="#fff" stroke={OL} strokeWidth={2} />
          <path d="M 0 -15 L 4.4 -4.6 L 15 -4.6 L 6.6 2.2 L 9.6 13 L 0 6.6 L -9.6 13 L -6.6 2.2 L -15 -4.6 L -4.4 -4.6 Z" fill="#FFC21A" stroke={OL} strokeWidth={2.5} transform={`translate(${-tw * 0.28} ${top + th * 0.36}) scale(${p.age === 'kid' ? 0.9 : 1.1})`} />
          <path d={`M ${-tw * 0.3} ${-lh - th * 0.18} L ${tw * 0.3} ${-lh - th * 0.18}`} stroke={C.heroDark} strokeWidth={8} />
        </g>
      )}
      {p.tie && <path d={`M -9 ${top + 10} L 9 ${top + 10} L 6 ${top + 22} L 13 ${top + th * 0.7} L 0 ${top + th * 0.82} L -13 ${top + th * 0.7} L -6 ${top + 22} Z`} fill="#2B2F45" stroke={OL} strokeWidth={3} />}
      {!p.tie && !p.coat && !p.sweater && !p.hoodie && !isBaby && (
        <path d={`M ${-tw * 0.16} ${top + 4} Q 0 ${top + 26} ${tw * 0.16} ${top + 4}`} fill="none" stroke={OL} strokeWidth={4} opacity={0.6} />
      )}
      {p.holdItem && (arms === 'hold' || arms === 'hug') && <g transform={`translate(0 ${armR.hand[1] - 6})`}>{p.holdItem}</g>}
      <Arm pts={armL.pts} hand={armL.hand} color={p.top} skin={p.skin} thick={thick} thumb={arms === 'thumbs'} side={-1} />
      <Arm pts={armR.pts} hand={armR.hand} color={p.top} skin={p.skin} thick={thick} thumb={arms === 'thumbs'} side={1} />
      {p.holdItem && (arms === 'raiseR' || arms === 'offerR' || arms === 'wave') && (
        <g transform={`translate(${armR.hand[0]} ${armR.hand[1] - 8})`}>{p.holdItem}</g>
      )}
      {/* head */}
      <g transform={`rotate(${tilt} 0 ${headY + R})`}>
        <g transform={`translate(0 ${headY})`}>
          {hairBack(p.hair, R, p.hairColor)}
          <circle cx={-R * 0.98} cy={R * 0.12} r={R * 0.17} fill={p.skin} {...st} />
          <circle cx={R * 0.98} cy={R * 0.12} r={R * 0.17} fill={p.skin} {...st} />
          <ellipse cx={0} cy={0} rx={R} ry={R * 0.96} fill={p.skin} {...st} />
          {p.beard && (
            <path d={`M ${-R * 0.88} ${R * 0.15} Q ${-R * 0.85} ${R * 0.95} 0 ${R * 0.98} Q ${R * 0.85} ${R * 0.95} ${R * 0.88} ${R * 0.15} Q ${R * 0.6} ${R * 0.55} ${R * 0.25} ${R * 0.48} Q 0 ${R * 0.42} ${-R * 0.25} ${R * 0.48} Q ${-R * 0.6} ${R * 0.55} ${-R * 0.88} ${R * 0.15} Z`} fill={p.beard} stroke={OL} strokeWidth={SW} />
          )}
          <ellipse cx={-R * 0.62} cy={R * 0.36} rx={R * 0.15} ry={R * 0.085} fill={C.blush} opacity={0.9} />
          <ellipse cx={R * 0.62} cy={R * 0.36} rx={R * 0.15} ry={R * 0.085} fill={C.blush} opacity={0.9} />
          <Eye cx={-R * 0.38} cy={R * 0.08} R={R} kind={eye} skin={p.skin} left />
          <Eye cx={R * 0.38} cy={R * 0.08} R={R} kind={eye} skin={p.skin} left={false} />
          <Brow cx={-R * 0.38} cy={-R * 0.26} R={R} kind={brow} left />
          <Brow cx={R * 0.38} cy={-R * 0.26} R={R} kind={brow} left={false} />
          <path d={`M ${-R * 0.04} ${R * 0.27} q ${R * 0.04} ${R * 0.04} ${R * 0.08} 0`} fill="none" stroke={OL} strokeWidth={R * 0.035} strokeLinecap="round" opacity={0.6} />
          <Mouth cx={0} cy={R * (p.beard ? 0.46 : 0.5)} R={R} kind={talkMouth} />
          {hairFront(p.hair, R, p.hairColor)}
          {p.glasses && (
            <g fill="rgba(255,255,255,0.15)" stroke={OL} strokeWidth={R * 0.045}>
              <circle cx={-R * 0.38} cy={R * 0.08} r={R * 0.25} />
              <circle cx={R * 0.38} cy={R * 0.08} r={R * 0.25} />
              <path d={`M ${-R * 0.15} ${R * 0.08} Q 0 ${-R * 0.0} ${R * 0.15} ${R * 0.08}`} fill="none" />
            </g>
          )}
          {expr === 'awkward' && <path d={`M ${R * 0.92} ${-R * 0.45} q ${-R * 0.1} ${R * 0.2} 0 ${R * 0.28} q ${R * 0.1} ${-R * 0.08} 0 ${-R * 0.28}`} fill="#8FD3F4" stroke="#4BA3CF" strokeWidth={3} />}
          {p.hat && <HatEl hat={p.hat} R={R} />}
        </g>
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ cast presets
type Preset = Omit<CharProps, 'x' | 'y'>;
const youAge = (age: number): Age => (age <= 2 ? 'baby' : age <= 10 ? 'kid' : age <= 18 ? 'teen' : 'adult');

/** OUR main character ("you"): warm tan skin, dark brown double buns tied with yellow bands, purple hoodie (#7133F0)
 *  with a yellow star patch. Same face at every age; age shows through body size and small extras. */
export const you = (age: number, extra: Partial<Preset> = {}): Preset => ({
  age: youAge(age), skin: '#E8B48A', hair: age <= 2 ? 'baby' : 'spacebuns', hairColor: '#4A2A1A', top: C.hero, hoodie: age > 2,
  bottom: age >= 20 ? '#2B3A8C' : '#3B5BDB', glasses: false, ...extra,
});
export const son = (extra: Partial<Preset> = {}): Preset => ({age: 'baby', skin: C.skinLight, hair: 'baby', hairColor: C.hairBrown, top: '#5CC8F5', hat: 'party1', ...extra});
export const aunt = (older = false, extra: Partial<Preset> = {}): Preset => ({
  age: 'adult', skin: C.skinTan, hair: 'long', hairColor: older ? '#8C7B70' : C.hairDark, top: '#E8333C', coat: true,
  bottom: '#2B3A8C', glasses: older, ...extra,
});
export const mom = (extra: Partial<Preset> = {}): Preset => ({age: 'adult', skin: '#E8B48A', hair: 'long', hairColor: '#4A2A1A', top: '#FF6F91', bottom: '#41507A', ...extra});
export const grandma = (extra: Partial<Preset> = {}): Preset => ({age: 'adult', skin: C.skinLight, hair: 'bun', hairColor: C.hairGray, top: '#F472B6', glasses: true, bottom: '#7A6A8E', ...extra});
export const sister = (age: number, extra: Partial<Preset> = {}): Preset => ({age: age <= 10 ? 'kid' : 'teen', skin: C.skinLight, hair: 'pigtails', hairColor: C.hairBrown, top: '#FFC21A', bottom: '#FF5C8A', ...extra});
export const uncle = (extra: Partial<Preset> = {}): Preset => ({age: 'adult', skin: C.skinBrown, hair: 'short', hairColor: C.hairDark, top: '#FF8A1F', beard: C.hairDark, ...extra});
export const kidA = (age: Age, extra: Partial<Preset> = {}): Preset => ({age, skin: C.skinDark, hair: 'curly', hairColor: C.hairDark, top: '#2F80ED', ...extra});
export const kidB = (age: Age, extra: Partial<Preset> = {}): Preset => ({age, skin: C.skinTan, hair: 'long', hairColor: C.hairBlonde, top: '#3CC85A', ...extra});
export const kidC = (age: Age, extra: Partial<Preset> = {}): Preset => ({age, skin: C.skinBrown, hair: 'spiky', hairColor: C.hairDark, top: '#FF7A2F', ...extra});
export const cousinA = (extra: Partial<Preset> = {}): Preset => ({age: 'kid', skin: C.skinLight, hair: 'short', hairColor: C.hairRed, top: '#E3262E', sweater: true, ...extra});
export const cousinB = (extra: Partial<Preset> = {}): Preset => ({age: 'kid', skin: C.skinLight, hair: 'pigtails', hairColor: C.hairRed, top: '#E3262E', sweater: true, ...extra});
export const teacher = (extra: Partial<Preset> = {}): Preset => ({age: 'adult', skin: C.skinBrown, hair: 'bun', hairColor: C.hairDark, top: '#E0772E', glasses: true, ...extra});
export const doctor = (extra: Partial<Preset> = {}): Preset => ({age: 'adult', skin: C.skinTan, hair: 'short', hairColor: C.hairDark, top: '#F7F7F7', ...extra});

/** Recurring family (keep identical in every video). */
export const dad = (extra: Partial<Preset> = {}): Preset => ({age: 'adult', skin: '#D9A074', hair: 'short', hairColor: '#2B1A10', top: '#2F80ED', bottom: '#2B3A8C', beard: '#2B1A10', glasses: true, ...extra});
export const sibling = (age: number, extra: Partial<Preset> = {}): Preset => ({age: age <= 10 ? 'kid' : age <= 18 ? 'teen' : 'adult', skin: '#E8B48A', hair: 'curly', hairColor: '#4A2A1A', top: '#2FB35A', bottom: '#2B3A8C', ...extra});
export const bestFriend = (age: number, extra: Partial<Preset> = {}): Preset => ({age: age <= 10 ? 'kid' : age <= 18 ? 'teen' : 'adult', skin: C.skinLight, hair: 'ponytail', hairColor: '#F2B135', top: '#FF8A1F', bottom: '#3B5BDB', ...extra});
