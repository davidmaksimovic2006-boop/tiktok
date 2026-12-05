import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, getStaticFiles} from 'remotion';
import timeline from './data/timeline.json';
import captions from './data/captions.json';
import {SHOTS} from './scenes/shots';
import {SeriesLabel, AgeCalendar, Captions} from './components/Overlays';

export const FPS = 30;
export const totalFrames = () => Math.round(timeline.meta.duration * FPS);

/** Shot 2 (calendar insert) is merged into the hook so the first cut lands at the end of the title, like the reference. */
const SHOT_LIST = timeline.shots.filter((s) => s.id !== 2);

const AGE: Record<number, number | null> = {};
for (const s of timeline.shots) {
  const id = s.id;
  AGE[id] = id <= 2 || id >= 53 ? null : id <= 7 ? 1 : id <= 11 ? 5 : id <= 15 ? 7 : id <= 26 ? 9 : id <= 29 ? 13 : id <= 37 ? 15 : id <= 47 ? 17 : 30;
}

const Shot: React.FC<{id: number; dur: number}> = ({id, dur}) => {
  const f = useCurrentFrame();
  return <>{SHOTS[id](f, dur)}</>;
};

export const December: React.FC<{voice?: boolean; subs?: boolean}> = ({voice = true, subs = true}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ranges = SHOT_LIST.map((s, i) => ({
    id: s.id,
    from: i === 0 ? 0 : Math.round(s.start * fps),
    to: i === SHOT_LIST.length - 1 ? totalFrames() : Math.round(SHOT_LIST[i + 1].start * fps),
  }));
  const cur = ranges.findIndex((r) => frame >= r.from && frame < r.to);
  const curId = ranges[Math.max(0, cur)].id;
  const age = AGE[curId];
  // age change -> flip on the first shot of the new age
  let prev: number | undefined;
  let flipStart = 0;
  for (let i = Math.max(0, cur); i > 0; i--) {
    const a = AGE[ranges[i].id], b = AGE[ranges[i - 1].id];
    if (a !== b) { prev = b ?? undefined; flipStart = ranges[i].from; break; }
  }
  const files = getStaticFiles();
  const hasSfx = files.some((f) => f.name === 'sfx.wav');
  const hasVo = voice && files.some((f) => f.name === 'vo.mp3');
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {ranges.map((r) => (
        <Sequence key={r.id} from={r.from} durationInFrames={Math.max(1, r.to - r.from)} name={`shot ${r.id}`}>
          <Shot id={r.id} dur={r.to - r.from} />
        </Sequence>
      ))}
      <SeriesLabel text="BORN IN DECEMBER" />
      {age !== null && <AgeCalendar age={age} prev={prev} f={frame - flipStart} />}
      {subs && <Captions caps={captions} t={frame / fps} fps={fps} />}
      {hasVo && <Audio src={staticFile('vo.mp3')} />}
      {hasSfx && <Audio src={staticFile('sfx.wav')} volume={0.8} />}
    </AbsoluteFill>
  );
};
