import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character, you, mom, Newborn} from '../../shared/cast';
import {StarLabel, StarAge, StarQuestion} from '../../shared/ui';
import {SetBack} from './art/Sets';

export const OverlayPreview: React.FC = () => (
  <AbsoluteFill>
    <SetBack name="hospital_room" frame={20} />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <rect x={0} y={1180} width={1080} height={740} fill="#E9D8C4" />
      <ellipse cx={540} cy={1700} rx={500} ry={150} fill="#C9B6F2" />
      <Character {...mom({expr: 'smile', arms: 'hug'})} x={360} y={1650} s={1.6} frame={20} seed={4} />
      <g transform="translate(360 1180)"><Newborn x={0} y={0} s={1.0} f={20} /></g>
      <Character {...you(7, {expr: 'excited', arms: 'wave'})} x={790} y={1680} s={1.6} frame={20} />
    </svg>
    <StarLabel text="BORN IN 2001" f={20} />
    <StarQuestion text="BORN IN 2001?" f={20} />
    <StarAge age={7} f={20} />
  </AbsoluteFill>
);
