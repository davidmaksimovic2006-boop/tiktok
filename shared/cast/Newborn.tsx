import React from 'react';
import {C} from './theme';

const OL = C.outline;

/** Our newborn: reference build (round head, beanie, swaddle below), in our lilac with the yellow star. */
export const Newborn: React.FC<{x: number; y: number; s?: number; f?: number; cry?: boolean; color?: string}> = ({x, y, s = 1, f = 0, cry, color = '#D9C8FF'}) => {
  // Same build as the reference baby: big round head on top, ears, knit beanie dome with a ribbed brim and a red bow,
  // simple yellow swaddle body BELOW the head, little round hands.
  const wail = Math.abs(Math.sin(f / 3));
  const brim = '#B9A2F5';
  const hand = cry ? Math.sin(f / 2.5) * 6 : 0;
  return (
    <g transform={`translate(${x} ${y + (cry ? Math.sin(f / 2.2) * 3 : 0)}) scale(${s})`}>
      {/* body (swaddle) below the head */}
      <path d="M -70 40 L -74 150 Q -74 176 -48 176 L 48 176 Q 74 176 74 150 L 70 40 Z" fill={color} stroke={OL} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -70 110 Q 0 132 70 100" stroke={brim} strokeWidth={5} fill="none" />
      {/* arms */}
      {cry
        ? [-1, 1].map((k) => <g key={k} transform={`rotate(${k * hand} ${k * 66} 70)`}><path d={`M ${k * 64} 80 L ${k * 92} -20`} stroke={OL} strokeWidth={30} strokeLinecap="round" /><path d={`M ${k * 64} 80 L ${k * 92} -20`} stroke={color} strokeWidth={20} strokeLinecap="round" /><circle cx={k * 94} cy={-34} r={17} fill={'#E8B48A'} stroke={OL} strokeWidth={4} /></g>)
        : [-1, 1].map((k) => <circle key={k} cx={k * 66} cy={74} r={17} fill={'#E8B48A'} stroke={OL} strokeWidth={4} />)}
      {/* ears + head */}
      <circle cx={-80} cy={0} r={16} fill={'#E8B48A'} stroke={OL} strokeWidth={4} />
      <circle cx={80} cy={0} r={16} fill={'#E8B48A'} stroke={OL} strokeWidth={4} />
      <circle cx={0} cy={-6} r={80} fill={'#E8B48A'} stroke={OL} strokeWidth={5} />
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
      <path d="M 0 -22 L 6.5 -7 L 22 -7 L 9.6 3.2 L 14 19 L 0 9.6 L -14 19 L -9.6 3.2 L -22 -7 L -6.5 -7 Z" fill="#FFC21A" stroke={OL} strokeWidth={3.5} transform="translate(-34 -84)" />
    </g>
  );
};
