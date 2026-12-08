import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character, you, mom, dad, grandma, sibling, bestFriend, Newborn} from '../../shared/cast';

const T: React.FC<{x: number; y: number; t: string; s?: number}> = ({x, y, t, s = 28}) => <text x={x} y={y} fontSize={s} fontWeight={900} textAnchor="middle" fill="#3B2F5C" fontFamily="Nunito">{t}</text>;

export const CastSheet: React.FC = () => {
  const f = 20;
  return (
    <AbsoluteFill style={{background: '#F3EEFF'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <T x={700} y={50} t='MAIN CHARACTER "YOU" (same face every age)' s={36} />
        <g transform="translate(130 330)"><Newborn x={0} y={0} s={0.9} f={f} /></g><T x={130} y={520} t="0" />
        {[[1, 340], [7, 560], [13, 790], [17, 1020], [22, 1250]].map(([a, x]) => (
          <g key={a}><Character {...you(a, {expr: a === 13 ? 'deadpan' : 'smile'})} x={x} y={490} s={0.78} frame={f} /><T x={x} y={525} t={String(a)} /></g>
        ))}
        <T x={700} y={590} t="RECURRING FAMILY" s={36} />
        {[[mom({expr: 'smile'}), 180, 'MOM'], [dad({expr: 'smile'}), 440, 'DAD'], [sibling(9, {expr: 'grin'}), 680, 'SIBLING'], [grandma({expr: 'warm'}), 920, 'GRANDMA'], [bestFriend(13, {expr: 'excited'}), 1170, 'BEST FRIEND']].map(([p, x, n], i) => (
          <g key={i}><Character {...(p as ReturnType<typeof mom>)} x={x as number} y={1020} s={0.72} frame={f} seed={i + 3} /><T x={x as number} y={1060} t={n as string} s={24} /></g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
