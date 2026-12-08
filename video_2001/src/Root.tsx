import React from 'react';
import {Composition, Still} from 'remotion';
import {CastSheet} from './CastSheet';
import {OverlayPreview} from './OverlayPreview';
import './fonts';
import {Y2001, FPS, totalFrames} from './Video';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Y2001" component={Y2001} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true, subs: true}} />
    <Composition id="Y2001Visuals" component={Y2001} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: false, subs: false}} />
    <Still id="OverlayPreview" component={OverlayPreview} width={1080} height={1920} />
    <Still id="CastSheet" component={CastSheet} width={1920} height={1080} />
  </>
);
