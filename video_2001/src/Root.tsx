import React from 'react';
import {Composition, Still} from 'remotion';
import {CastSheet} from './CastSheet';
import {OverlayPreview} from './OverlayPreview';
import {Preview} from './Preview';
import './fonts';
import {Y2001, FPS, totalFrames} from './Video';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Y2001" component={Y2001} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true, subs: true}} />
    <Composition id="Y2001Visuals" component={Y2001} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: false, subs: false}} />
    <Composition id="PreviewA" component={Preview} durationInFrames={162} fps={30} width={1080} height={1920} defaultProps={{opt: 'A' as const}} />
    <Composition id="PreviewB" component={Preview} durationInFrames={162} fps={30} width={1080} height={1920} defaultProps={{opt: 'B' as const}} />
    <Still id="OverlayPreview" component={OverlayPreview} width={1080} height={1920} />
    <Still id="CastSheet" component={CastSheet} width={1920} height={1080} />
  </>
);
