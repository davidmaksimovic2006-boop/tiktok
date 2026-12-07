import React from 'react';
import {Composition} from 'remotion';
import './fonts';
import {Y2001, FPS, totalFrames} from './Video';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Y2001" component={Y2001} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true, subs: true}} />
    <Composition id="Y2001Visuals" component={Y2001} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: false, subs: false}} />
  </>
);
