import React from 'react';
import {Composition} from 'remotion';
import './fonts';
import {Jan1, FPS, totalFrames} from './Video';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Jan1" component={Jan1} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true}} />
    <Composition id="Jan1Visuals" component={Jan1} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: false}} />
    <Composition id="Jan1Captions" component={Jan1} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true, subs: true}} />
  </>
);
