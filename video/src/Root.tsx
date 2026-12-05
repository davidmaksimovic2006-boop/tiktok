import React from 'react';
import {Composition, Still} from 'remotion';
import './fonts';
import {CharacterSheet, SetSheet} from './ContactSheet';
import {December, FPS, totalFrames} from './Video';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="December" component={December} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: true, subs: true}} />
    <Composition id="DecemberVisuals" component={December} durationInFrames={totalFrames()} fps={FPS} width={1080} height={1920} defaultProps={{voice: false, subs: false}} />
    <Still id="CharacterSheet" component={CharacterSheet} width={1920} height={1080} />
    <Still id="SetSheet" component={SetSheet} width={2160} height={1920} />
  </>
);
