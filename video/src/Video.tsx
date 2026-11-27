import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timeline from './data/timeline.json';
import captions from './data/captions.json';
import {SHOTS} from './scenes/shots';
import {SeriesLabel, Captions} from './components/Overlays';

export const FPS = 30;
export const totalFrames = () => Math.round(timeline.meta.duration * FPS);

const Shot: React.FC<{id: number; dur: number}> = ({id, dur}) => {
  const f = useCurrentFrame();
  return <>{SHOTS[id](f, dur)}</>;
};

export const December: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const shots = timeline.shots;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {shots.map((s, i) => {
        const from = Math.round(s.start * fps);
        const to = i === shots.length - 1 ? totalFrames() : Math.round(shots[i + 1].start * fps);
        return (
          <Sequence key={s.id} from={from} durationInFrames={Math.max(1, to - from)} name={`shot ${s.id}`}>
            <Shot id={s.id} dur={to - from} />
          </Sequence>
        );
      })}
      <SeriesLabel text="BORN IN DECEMBER" />
      <Captions caps={captions} t={t} fps={fps} />
      <Audio src={staticFile('vo.mp3')} />
      <Audio src={staticFile('music.mp3')} />
    </AbsoluteFill>
  );
};
