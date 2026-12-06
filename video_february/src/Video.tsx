import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, getStaticFiles} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import timeline from './data/timeline.json';
import captions from './data/captions.json';
import words from './data/words.json';
import {SHOTS, MERGED, MERGES, FADE_INTO} from './scenes/shots';
import {SeriesLabel, AgeCalendar, KaraokeCaptions} from './components/Overlays';

export const FPS = 30;
export const totalFrames = () => Math.round(timeline.meta.duration * FPS);

const SHOT_LIST = timeline.shots;

const AGE: Record<number, number | null> = {};
for (const s of timeline.shots) {
  const id = s.id;
  AGE[id] = id === 1 || id === 25 ? null : id <= 7 ? 0 : id <= 10 ? 6 : id <= 12 ? 9 : id <= 14 ? 13 : id <= 16 ? 16 : id <= 20 ? 21 : id <= 22 ? 17 : 30;
}

const FADE = 10; // frames
const Shot: React.FC<{id: number; dur: number; split?: number}> = ({id, dur, split}) => {
  const f = useCurrentFrame();
  return <>{split !== undefined ? MERGED[id](f, dur, split) : SHOTS[id](f, dur)}</>;
};

export const February: React.FC<{voice?: boolean; subs?: boolean}> = ({voice = true, subs = true}) => {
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
      <SeriesLabel text="BORN IN FEBRUARY" />
      {age !== null && <AgeCalendar age={age} prev={prev} f={frame - flipStart} month="FEB" />}
      {subs && <KaraokeCaptions caps={captions} words={words} t={frame / fps} fps={fps} />}
      {hasVo && <Audio src={staticFile('vo.mp3')} />}
      {hasSfx && <Audio src={staticFile('sfx.wav')} volume={0.8} />}
    </AbsoluteFill>
  );
};
