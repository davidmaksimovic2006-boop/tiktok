import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import {noise2D} from '@remotion/noise';
import {SetBack, SetFront, SetName} from '../art/Sets';
import {Defs} from '../art/Props';
import {popScale} from '../components/Overlays';
import {Age} from '../art/Character';

export type Camera = 'static' | 'push' | 'pan' | 'pull';

/**
 * One shot, layered like the reference: wall/set -> characters (children) -> floor -> floor props (front) -> hud.
 * Every shot drifts (slow 1.0 -> 1.035 push) so nothing is ever fully still; `shake` adds a punch shake at a frame.
 */
export const Scene: React.FC<{
  set: SetName; f: number; d: number; camera?: Camera; blur?: boolean; rug?: boolean; tree?: boolean;
  children?: React.ReactNode; front?: React.ReactNode; hud?: React.ReactNode; panPx?: number; shakeAt?: number; noFloor?: boolean;
  calendar?: 'december' | 'july' | null; counter?: boolean; stage?: boolean;
  /** reference-style punch-in: hard cut to a closer framing at frame `at`, zoom z around (ox, oy) */
  punch?: {at: number; z: number; ox: number; oy: number};
}> = ({set, f, d, camera = 'static', blur, rug, tree, children, front, hud, panPx = 80, shakeAt, noFloor, stage, punch}) => {
  const p = interpolate(f, [0, Math.max(1, d - 1)], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const zoom = camera === 'push' ? 1 + 0.07 * p : camera === 'pull' ? 1.07 - 0.07 * p : 1 + 0.035 * p;
  const tx = camera === 'pan' ? -panPx * p : 0;
  let sx = 0, sy = 0;
  if (shakeAt !== undefined && f >= shakeAt && f < shakeAt + 9) {
    const k = 1 - (f - shakeAt) / 9;
    sx = Math.sin(f * 2.7) * 16 * k; sy = Math.cos(f * 3.1) * 10 * k;
  }
  const pz = punch && f >= punch.at ? punch.z * (1 + 0.03 * interpolate(f, [punch.at, Math.max(punch.at + 1, d)], [0, 1], {extrapolateRight: 'clamp'})) : 1;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${pz})`, transformOrigin: punch ? `${punch.ox}px ${punch.oy}px` : '50% 50%'}}>
      <AbsoluteFill style={{transform: `translate(${tx + sx}px, ${sy}px) scale(${zoom})`, transformOrigin: '50% 48%'}}>
        <AbsoluteFill style={blur ? {filter: 'blur(6px)', transform: 'scale(1.05)'} : undefined}>
          <SetBack name={set} frame={f} tree={tree} />
        </AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
          <Defs />
          {Array.from({length: 10}).map((_, i) => {
            const tw = 0.4 + 0.6 * Math.abs(Math.sin((f + i * 17) / 9));
            const x = (i * 263 + 90) % 1040 + 20, y = (i * 157 + 380) % 900 + 300;
            return <path key={'tw' + i} d="M 0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z" fill={['#FFD43B', '#FF8FB8', '#74C0FC', '#B2F2BB'][i % 4]} opacity={0.75} transform={`translate(${x} ${y + Math.sin((f + i * 11) / 14) * 12}) scale(${tw}) rotate(${(f + i * 20) % 360})`} />;
          })}
          {!noFloor && <SetFront name={set} rug={false} />}
          {/* reference framing: characters big and standing on the floor (feet on the rug, ~90% down) */}
          <g transform={(stage ?? (!noFloor && set !== 'infographic')) ? 'translate(540 400) scale(1.28) translate(-540 -400)' : undefined}>
            {children}
            {front}
          </g>
        </svg>
      </AbsoluteFill>
      </AbsoluteFill>
      {hud}
    </AbsoluteFill>
  );
};

/** Pops an SVG group in around (cx, cy). */
export const Pop: React.FC<{f: number; delay?: number; cx: number; cy: number; children: React.ReactNode}> = ({f, delay = 0, cx, cy, children}) => {
  const s = popScale(f, delay);
  if (s === 0) return null;
  return <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};

/** Slides an SVG group in horizontally. */
export const Slide: React.FC<{f: number; from: number; dur?: number; delay?: number; children: React.ReactNode}> = ({f, from, dur = 9, delay = 0, children}) => {
  const x = interpolate(f - delay, [0, dur], [from, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.3))});
  return <g transform={`translate(${x} 0)`}>{children}</g>;
};

/** Drops an SVG group from above with a little bounce. */
export const Drop: React.FC<{f: number; delay?: number; from?: number; children: React.ReactNode}> = ({f, delay = 0, from = -500, children}) => {
  if (f < delay) return null;
  const y = interpolate(f - delay, [0, 8, 11, 14], [from, 0, -24, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  return <g transform={`translate(0 ${y})`}>{children}</g>;
};

/** Gentle float (for props that just sit there). */
export const Float: React.FC<{f: number; amp?: number; seed?: number; rot?: number; cx?: number; cy?: number; children: React.ReactNode}> = ({f, amp = 8, seed = 0, rot = 3, cx = 0, cy = 0, children}) => (
  <g transform={`translate(0 ${noise2D('fy' + seed, f / 20, 0) * amp * 1.4}) rotate(${noise2D('fr' + seed, f / 28, 0) * rot * 1.4} ${cx} ${cy})`}>{children}</g>
);

const HEAD: Record<Age, number> = {baby: 185.4, kid: 250, teen: 301.3, adult: 336.6};
/** Feet y so that the head center lands at headY for a given age + scale. */
export const feet = (age: Age, s: number, headY: number) => headY + HEAD[age] * s;
