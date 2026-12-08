import React from 'react';
import {interpolate, Easing} from 'remotion';
import {C} from './cast/theme';

/** OUR brand overlays (not ughsametho's): a yellow-star motif that matches the star patch on our hero's hoodie. */
const FONT = '"Nunito", sans-serif';
const STAR = 'M 0 -50 L 14.7 -20.2 L 47.6 -15.5 L 23.8 7.7 L 29.4 40.5 L 0 25 L -29.4 40.5 L -23.8 7.7 L -47.6 -15.5 L -14.7 -20.2 Z';

/** Series label: tilted ticket with a star on the left, e.g. "BORN IN 2001". */
export const StarLabel: React.FC<{text: string; color?: string; f?: number}> = ({text, color = C.hero, f = 0}) => (
  <div style={{position: 'absolute', top: 100, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 50}}>
    <div style={{position: 'relative', transform: `rotate(-3deg)`, background: color, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 40,
      padding: '12px 38px 14px 78px', borderRadius: 18, border: `5px solid ${C.outline}`, boxShadow: `0 6px 0 ${C.outline}`, letterSpacing: 1}}>
      <svg width={70} height={70} viewBox="-55 -55 110 110" style={{position: 'absolute', left: -14, top: -12, transform: `rotate(${Math.sin(f / 12) * 10}deg)`}}>
        <path d={STAR} fill="#FFC21A" stroke={C.outline} strokeWidth={7} strokeLinejoin="round" />
      </svg>
      {text}
    </div>
  </div>
);

/** Age badge (top-right): a big yellow star with the age, pops when the age changes. */
export const StarAge: React.FC<{age: number; f: number}> = ({age, f}) => {
  const s = interpolate(f, [0, 5, 8], [0.4, 1.12, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  return (
    <svg width={190} height={190} viewBox="-60 -60 120 120" style={{position: 'absolute', right: 20, top: 220, zIndex: 45, transform: `scale(${s}) rotate(${8 + Math.sin(f / 15) * 4}deg)`}}>
      <path d={STAR} fill="#FFC21A" stroke={C.outline} strokeWidth={6} strokeLinejoin="round" />
      <text x={0} y={-6} fontSize={13} fontWeight={900} textAnchor="middle" fill={C.outline} fontFamily={FONT}>AGE</text>
      <text x={0} y={24} fontSize={age >= 10 ? 30 : 34} fontWeight={900} textAnchor="middle" fill={C.outline} fontFamily={FONT}>{age}</text>
    </svg>
  );
};

/** Hook question: a white speech-bubble card (not a plain box) with the hero's purple text and a star sticker. */
export const StarQuestion: React.FC<{text: string; f: number}> = ({text, f}) => {
  const s = interpolate(f, [0, 5, 7.5], [0.45, 1.07, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  return (
    <div style={{position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 40}}>
      <div style={{position: 'relative', transform: `scale(${s}) rotate(2deg)`, background: '#fff', border: `6px solid ${C.outline}`, borderRadius: 40, boxShadow: `0 8px 0 ${C.outline}`,
        padding: '20px 46px 22px', fontFamily: FONT, fontWeight: 900, fontSize: 76, lineHeight: 1, color: C.hero, whiteSpace: 'nowrap'}}>
        {text}
        <svg width={60} height={34} viewBox="0 0 60 34" style={{position: 'absolute', left: 60, bottom: -32}}><path d="M 0 0 L 30 30 L 46 0 Z" fill="#fff" stroke={C.outline} strokeWidth={6} strokeLinejoin="round" /><rect x={2} y={-6} width={42} height={8} fill="#fff" /></svg>
        <svg width={64} height={64} viewBox="-55 -55 110 110" style={{position: 'absolute', right: -26, top: -26, transform: `rotate(${f * 2}deg)`}}><path d={STAR} fill="#FFC21A" stroke={C.outline} strokeWidth={7} /></svg>
      </div>
    </div>
  );
};
