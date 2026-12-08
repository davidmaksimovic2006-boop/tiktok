import React from 'react';
import {Composition} from 'remotion';
import './fonts';
import {Born2008, FPS, totalFrames} from './Video';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Born2008" component={Born2008} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true}} />
    <Composition id="Born2008Visuals" component={Born2008} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: false}} />
    <Composition id="Born2008Captions" component={Born2008} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true, subs: true}} />
  </>
);
