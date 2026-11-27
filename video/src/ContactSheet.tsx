import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character, you, son, aunt, mom, grandma, sister, uncle, kidA, kidB, kidC, cousinA, cousinB, teacher, doctor} from './art/Character';
import {C} from './theme';

export const CharacterSheet: React.FC = () => {
  const row1 = [you(1, {expr: 'happy'}), you(5, {expr: 'excited', hat: 'crown'}), you(7, {expr: 'sad'}), you(9, {expr: 'deadpan'}), you(13, {expr: 'hopeful'}), you(15, {expr: 'awkward'}), you(17, {expr: 'curious'}), you(30, {expr: 'smile', arms: 'hold'})];
  const row2 = [son({expr: 'happy'}), aunt(false, {expr: 'wink', arms: 'thumbs', hat: 'beanie'}), aunt(true, {expr: 'surprised'}), mom({expr: 'happy'}), grandma({expr: 'grin'}), sister(7, {expr: 'excited', hat: 'party'}), uncle({expr: 'happy'})];
  const row3 = [kidA('kid', {expr: 'happy'}), kidB('teen', {expr: 'pitying', tilt: -8}), kidC('kid', {expr: 'bored'}), cousinA({expr: 'bored'}), cousinB({expr: 'bored'}), teacher({expr: 'neutral'}), doctor({expr: 'neutral'}), grandma({expr: 'teary_happy', arms: 'hug'})];
  return (
    <AbsoluteFill style={{background: C.wallCream}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {row1.map((p, i) => <Character key={'a' + i} {...p} x={130 + i * 235} y={340} s={0.62} />)}
        {row2.map((p, i) => <Character key={'b' + i} {...p} x={140 + i * 260} y={700} s={0.62} />)}
        {row3.map((p, i) => <Character key={'c' + i} {...p} x={130 + i * 235} y={1060} s={0.62} />)}
      </svg>
    </AbsoluteFill>
  );
};

import {SetArt, SetName} from './art/Sets';
import {Defs, Gift, GiftBag, Cake, WishList, ClosedSign, GiftPile, CalendarCard, Phone, GroupChat} from './art/Props';
import {WallCalendar} from './art/Sets';

const SETS: SetName[] = ['living_room_tree', 'living_room_doorway', 'party_room', 'classroom', 'kitchen_table', 'backyard_summer', 'living_room_couch', 'school_hallway', 'bedroom_night', 'hospital_exterior', 'grandma_living_room', 'phone_screen'];

export const SetSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#222'}}>
    {SETS.map((n, i) => (
      <div key={n} style={{position: 'absolute', left: (i % 6) * 360, top: Math.floor(i / 6) * 640, width: 1080, height: 1920, transform: 'scale(0.3333)', transformOrigin: '0 0'}}>
        <SetArt name={n} />
      </div>
    ))}
    <svg width={2160} height={640} style={{position: 'absolute', left: 0, top: 1280}} viewBox="0 0 2160 640">
      <rect width={2160} height={640} fill="#EDD9BD" />
      <Defs />
      <GiftBag x={140} y={420} s={1} />
      <GiftBag x={380} y={420} s={1} wrapped />
      <Gift x={600} y={420} paper="reindeer" w={190} h={170} />
      <Gift x={820} y={420} paper="confetti" w={190} h={170} />
      <Gift x={1040} y={420} paper="holly" w={190} h={170} />
      <GiftPile x={1300} y={460} s={0.6} paper="reindeer" n={6} topper="santa" />
      <Cake x={1540} y={420} s={0.8} />
      <WishList x={1780} y={90} s={0.55} mode="labeled" />
      <WallCalendar x={2040} y={150} s={0.9} month="DECEMBER" day="25" holly />
      <ClosedSign x={1300} y={640} s={0.6} />
      <CalendarCard x={2050} y={520} s={0.7} />
    </svg>
  </AbsoluteFill>
);
