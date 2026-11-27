import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import {SetArt, SetName} from '../art/Sets';
import {Defs} from '../art/Props';
import {popScale} from '../components/Overlays';
import {Age} from '../art/Character';

export type Camera = 'static' | 'push' | 'pan';

/** One shot: set (optionally blurred) + SVG content, with a camera move on both. Overlays go in `hud`. */
export const Scene: React.FC<{
  set: SetName; f: number; d: number; camera?: Camera; blur?: boolean; counter?: boolean;
  calendar?: 'december' | 'july' | null; tree?: boolean; children?: React.ReactNode; hud?: React.ReactNode; panPx?: number;
}> = ({set, f, d, camera = 'static', blur, counter, calendar, tree, children, hud, panPx = 80}) => {
  const p = interpolate(f, [0, Math.max(1, d - 1)], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const zoom = camera === 'push' ? 1 + 0.06 * p : 1;
  const tx = camera === 'pan' ? -panPx * p : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <AbsoluteFill style={{transform: `translateX(${tx}px) scale(${zoom})`, transformOrigin: '50% 45%'}}>
        <AbsoluteFill style={blur ? {filter: 'blur(7px)', transform: 'scale(1.06)'} : undefined}>
          <SetArt name={set} calendar={calendar} tree={tree} />
        </AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
          <Defs />
          {children}
        </svg>
        {counter && (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
            <rect x={-10} y={1235} width={1100} height={700} fill="#EEE8E1" />
            <rect x={-10} y={1227} width={1100} height={26} rx={6} fill="#8F6B57" stroke="#3A2A26" strokeWidth={5} />
          </svg>
        )}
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

const HEAD: Record<Age, number> = {baby: 185.4, kid: 250, teen: 301.3, adult: 336.6};
/** Feet y so that the head center lands at headY for a given age + scale. */
export const feet = (age: Age, s: number, headY: number) => headY + HEAD[age] * s;
