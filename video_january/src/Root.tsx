import React from 'react';
import {Composition} from 'remotion';
import './fonts';
import {January, FPS, totalFrames} from './Video';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="January" component={January} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true, subs: true}} />
    <Composition id="JanuaryVisuals" component={January} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: false, subs: false}} />
  </>
);
