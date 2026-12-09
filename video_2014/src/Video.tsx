import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, getStaticFiles} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import timeline from './data/timeline.json';
import words from './data/words.json';
import {WhiteCaptions, chunkWords} from './components/WhiteCaptions';
import {SHOTS, MERGED, MERGES, FADE_INTO} from './scenes/shots';

export const FPS = 30;
export const totalFrames = () => Math.round(timeline.meta.duration * FPS);

const SHOT_LIST = timeline.shots;

const FADE = 10; // frames
const Shot: React.FC<{id: number; dur: number; split?: number}> = ({id, dur, split}) => {
  const f = useCurrentFrame();
  return <>{split !== undefined ? MERGED[id](f, dur, split) : SHOTS[id](f, dur)}</>;
};

const CHUNKS = chunkWords(words);
export const Born2014: React.FC<{voice?: boolean; subs?: boolean}> = ({voice = true, subs = false}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const raw = SHOT_LIST.map((s, i) => ({
    id: s.id,
    from: i === 0 ? 0 : Math.round(s.start * fps),
    to: i === SHOT_LIST.length - 1 ? totalFrames() : Math.round(SHOT_LIST[i + 1].start * fps),
  }));
  // merge pairs into one longer take
  const absorbed = new Set(Object.values(MERGES));
  const ranges = raw.filter((r) => !absorbed.has(r.id)).map((r) => {
    const second = MERGES[r.id];
    if (!second) return {...r, split: undefined as number | undefined};
    const b = raw.find((x) => x.id === second)!;
    return {id: r.id, from: r.from, to: b.to, split: b.from - r.from};
  });
  const files = getStaticFiles();
  const hasSfx = files.some((f) => f.name === 'sfx.wav');
  const hasVo = voice && files.some((f) => f.name === 'vo.mp3');
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <TransitionSeries>
        {ranges.flatMap((r, i) => {
          // a fade overlaps two shots; lengthen the outgoing shot by FADE so the incoming one is fully in on its first word
          const next = ranges[i + 1];
          const fadeOut = next && FADE_INTO.has(next.id);
          const dur = Math.max(1, r.to - r.from + (fadeOut ? FADE : 0));
          const items = [
            <TransitionSeries.Sequence key={`s${r.id}`} durationInFrames={dur} name={`shot ${r.id}`}>
              <Shot id={r.id} dur={dur} split={r.split} />
            </TransitionSeries.Sequence>,
          ];
          if (fadeOut) items.push(<TransitionSeries.Transition key={`t${r.id}`} presentation={fade()} timing={linearTiming({durationInFrames: FADE})} />);
          return items;
        })}
      </TransitionSeries>
      {subs && <WhiteCaptions chunks={CHUNKS} t={frame / fps} fps={fps} />}
      {hasVo && <Audio src={staticFile('vo.mp3')} />}
      {hasSfx && <Audio src={staticFile('sfx.wav')} volume={0.8} />}
    </AbsoluteFill>
  );
};
