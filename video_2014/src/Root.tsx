import React from 'react';
import {Composition} from 'remotion';
import './fonts';
import {Born2014, FPS, totalFrames} from './Video';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Born2014" component={Born2014} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true}} />
    <Composition id="Born2014Visuals" component={Born2014} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: false}} />
    <Composition id="Born2014Captions" component={Born2014} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true, subs: true}} />
  </>
);
