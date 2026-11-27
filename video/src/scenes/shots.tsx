import React from 'react';
import {interpolate, Easing} from 'remotion';
import {Scene, Pop, Slide, feet} from './Scene';
import {Character, you, son, aunt, mom, grandma, sister, uncle, kidA, kidB, kidC, cousinA, cousinB, teacher, doctor, Age} from '../art/Character';
import {Gift, GiftBag, Sparkles, Hearts, Confetti, Cake, HighChair, WishList, Marker, Phone, GroupChat, ClosedSign, Wreath, Balloons, Invitations, Chair, PartyTable, EqualsBadge, GiftPile, Tumbleweed, OldPhoto, PaperRoll, StarBadge, Pacifier, BubbleBalloon, FloatNumbers, CalendarCard} from '../art/Props';
import {ChristmasTree, WallCalendar} from '../art/Sets';
import {SpeechBubble, AgeAccent, QuestionBox, FindingBox, popScale} from '../components/Overlays';
import {C, FONT} from '../theme';

type R = (f: number, d: number) => React.ReactNode;
const OL = C.outline;
const COUNTS = 'THIS COUNTS FOR BOTH, OKAY?';
const QTEXT = 'DECEMBER BIRTHDAY?';
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

// ------------------------------------------------------------------ reusable compositions
/** Shot 1 / shot 54: the final scene. `loop` = the closing version (bag wrapped in confetti). */
const FinalScene = (f: number, d: number, loop: boolean) => {
  const s = 1.55;
  const hy = 930;
  return (
    <Scene set="living_room_tree" f={f} d={d} hud={
      <>
        <QuestionBox text={QTEXT} f={f} animate={false} />
        <AgeAccent text="30" x={950} y={690} f={loop ? f : 99} />
        {!loop && <SpeechBubble text={COUNTS} x={250} y={570} tailX={270} tailY={735} w={380} delay={14} f={f} />}
      </>
    }>
      <Character {...aunt(true, {expr: loop ? 'surprised' : 'happy', arms: 'hold', holdItem: <GiftBag x={0} y={175} s={1.2} wrapped={loop} />})} x={270} y={feet('adult', s, hy)} s={s} frame={f} seed={2} />
      <Character {...you(30, {expr: loop ? 'smile' : 'deadpan', arms: 'hold'})} x={800} y={feet('adult', s, hy)} s={s} frame={f} seed={1} />
      <Character {...son({expr: 'happy'})} x={790} y={1290} s={1.0} frame={f} seed={3} />
      <Sparkles x={270} y={1000} frame={f} spread={loop ? 190 : 170} n={loop ? 6 : 4} color="#FFD43B" />
    </Scene>
  );
};

const DoorwayAunt = (f: number, d: number, older: boolean) => {
  const s = 1.5;
  return (
    <Scene set="living_room_doorway" f={f} d={d}>
      <Slide f={f} from={-650}>
        <Character {...aunt(older, {expr: 'happy', arms: 'raiseR', hat: older ? undefined : 'beanie', holdItem: <GiftBag x={0} y={40} s={0.95} />})} x={300} y={feet('adult', s, 860)} s={s} frame={f} seed={2} />
        <Sparkles x={470} y={600} frame={f} spread={120} />
      </Slide>
    </Scene>
  );
};

const AuntCloseUp = (f: number, d: number, older: boolean) => (
  <Scene set="living_room_tree" blur counter f={f} d={d} camera="push" hud={<SpeechBubble text={COUNTS} x={600} y={350} tailX={640} tailY={600} w={480} delay={3} f={f} />}>
    <Character {...aunt(older, {expr: 'wink', arms: 'thumbs', hat: older ? undefined : 'beanie'})} x={470} y={feet('adult', 2.25, 880)} s={2.25} frame={f} seed={2} />
    <GiftBag x={860} y={1240} s={1.1} />
    <Sparkles x={860} y={1000} frame={f} spread={150} />
  </Scene>
);

const HighChairScene = (f: number, d: number, adult: boolean) => (
  <Scene set="living_room_tree" f={f} d={d} hud={<AgeAccent text={adult ? '30' : '1'} x={adult ? 160 : 440} y={adult ? 560 : 640} f={f} />}>
    {adult ? (
      <Character {...you(30, {expr: 'happy', arms: 'wave'})} x={250} y={feet('adult', 1.2, 900)} s={1.2} frame={f} seed={1} />
    ) : (
      <Character {...mom({expr: 'happy', arms: 'wave'})} x={250} y={feet('adult', 1.2, 900)} s={1.2} frame={f} seed={4} />
    )}
    <HighChair x={640} y={1300} s={1.05} />
    <Character {...(adult ? son({expr: 'happy'}) : you(1, {expr: 'happy', arms: 'thumbs'}))} x={640} y={1300 - 300} s={1.15} frame={f} seed={3} />
    <HighChair x={640} y={1300} s={1.05} front />
    <Pop f={f} delay={4} cx={640} cy={940}><Cake x={640} y={950} s={0.5} frame={f} /></Pop>
  </Scene>
);

// Big calendar page (shot 2)
const BigCalendar: React.FC<{f: number}> = ({f}) => {
  const x0 = 170, y0 = 560, w = 740;
  const cell = (w - 40) / 7;
  return (
    <g>
      <rect x={x0} y={y0} width={w} height={720} rx={18} fill="#fff" stroke={OL} strokeWidth={6} />
      <rect x={x0} y={y0} width={w} height={130} rx={18} fill="#D94848" stroke={OL} strokeWidth={6} />
      <text x={540} y={y0 + 90} fontSize={78} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">DECEMBER</text>
      {Array.from({length: 35}).map((_, i) => {
        const cx = x0 + 20 + (i % 7) * cell, cy = y0 + 150 + Math.floor(i / 7) * 108;
        return <rect key={i} x={cx + 4} y={cy} width={cell - 8} height={98} rx={8} fill="#F1F3F5" />;
      })}
      <Pop f={f} delay={6} cx={x0 + 20 + 3.5 * cell} cy={y0 + 150 + 2.5 * 108}>
        <g>
          <rect x={x0 + 20 + 3 * cell - 30} y={y0 + 150 + 2 * 108 - 30} width={cell + 60} height={160} rx={14} fill="#FFF3BF" stroke={OL} strokeWidth={6} />
          <g transform={`translate(${x0 + 20 + 3 * cell + 14} ${y0 + 150 + 2 * 108 + 110})`}>
            <rect x={-30} y={-40} width={60} height={40} rx={6} fill="#FBD0E0" stroke={OL} strokeWidth={4} />
            <rect x={-4} y={-62} width={8} height={22} fill="#74C0FC" stroke={OL} strokeWidth={2} />
            <path d="M 0 -76 q 8 8 0 14 q -8 -6 0 -14" fill="#FFA94D" />
          </g>
          <g transform={`translate(${x0 + 20 + 4 * cell - 14} ${y0 + 150 + 2 * 108 + 112})`}>
            <path d="M -32 0 L 0 -78 L 32 0 Z" fill={C.green} stroke={OL} strokeWidth={4} />
            <circle cx={0} cy={-80} r={7} fill="#FFD43B" />
          </g>
        </g>
      </Pop>
    </g>
  );
};

const Desk: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <rect x={x - 115} y={y} width={230} height={26} rx={6} fill="#C98F5E" stroke={OL} strokeWidth={5} />
    <rect x={x - 100} y={y + 26} width={200} height={120} fill="#B07B4F" stroke={OL} strokeWidth={5} />
  </g>
);

const MonthFlip: React.FC<{f: number; d: number}> = ({f, d}) => {
  const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER'];
  const i = Math.min(months.length - 1, Math.floor(interpolate(f, [0, d * 0.85], [0, months.length], clamp)));
  return <WallCalendar x={540} y={430} s={2.5} month={months[i]} />;
};

const DecBars: React.FC<{f: number}> = ({f}) => {
  const vals = [0.95, 0.9, 0.84, 0.66, 0.5, 0.7, 0.88];
  const days = ['21', '22', '23', '24', '25', '26', '27'];
  const base = 1180, maxH = 430;
  return (
    <g>
      <rect x={130} y={660} width={820} height={600} rx={20} fill="#fff" stroke={OL} strokeWidth={5} />
      <rect x={130} y={660} width={820} height={80} rx={20} fill="#D94848" stroke={OL} strokeWidth={5} />
      <text x={540} y={718} fontSize={46} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">BIRTHS PER DAY · DECEMBER</text>
      {vals.map((v, i) => {
        const g = interpolate(f, [i * 2, i * 2 + 10], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
        const h = v * maxH * g, x = 190 + i * 108;
        const hot = days[i] === '25';
        return (
          <g key={i}>
            <rect x={x} y={base - h} width={78} height={h} rx={8} fill={hot ? '#FF8787' : '#74C0FC'} stroke={OL} strokeWidth={4} />
            <text x={x + 39} y={base + 50} fontSize={34} fontWeight={900} textAnchor="middle" fill={hot ? C.crimson : OL} fontFamily="Nunito">{days[i]}</text>
          </g>
        );
      })}
      {f > 16 && <ellipse cx={190 + 4 * 108 + 39} cy={base - 0.5 * maxH / 2} rx={78} ry={150} fill="none" stroke={C.crimson} strokeWidth={8} transform={`rotate(-6 ${190 + 4 * 108 + 39} ${base - 100})`} opacity={popScale(f, 16)} />}
    </g>
  );
};

const crowd = (f: number, holding: boolean, delayed: boolean) => {
  const skins = [C.skinLight, C.skinTan, C.skinBrown, C.skinDark, C.skinLight, C.skinTan];
  const hairs: ['bowl' | 'long' | 'curly' | 'short' | 'bun' | 'ponytail' | 'spiky' | 'pigtails', string][] = [['bowl', C.hairBrown], ['long', C.hairDark], ['curly', C.hairDark], ['short', C.hairBlonde], ['ponytail', C.hairRed], ['spiky', C.hairDark], ['pigtails', C.hairBrown], ['bun', C.hairGray]];
  const out: React.ReactNode[] = [];
  const ages: Age[] = ['adult', 'teen', 'kid', 'adult', 'teen'];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const i = r * 5 + c;
      const age = ages[(i + r) % ages.length];
      const [hair, hc] = hairs[(i * 3) % hairs.length];
      const x = 150 + c * 195 + (r % 2) * 40 - 20, y = 730 + r * 140;
      const delay = delayed ? r * 4 + c : 0;
      out.push(
        <Pop key={i} f={f} delay={delay} cx={x} cy={y - 60}>
          <Character age={age} skin={skins[(i * 5) % skins.length]} hair={hair} hairColor={hc} top={C.hero} expr={holding ? 'deadpan' : (['happy', 'smile', 'grin'] as const)[i % 3]} arms={holding ? 'hold' : 'down'}
            holdItem={holding ? <Gift x={0} y={30} w={110} h={80} paper="reindeer" /> : undefined} x={x} y={y + 120} s={0.42} frame={f} seed={i} />
        </Pop>,
      );
    }
  }
  return out;
};

// ------------------------------------------------------------------ the 54 shots
export const SHOTS: Record<number, R> = {
  1: (f, d) => FinalScene(f, d, false),
  2: (f, d) => (
    <Scene set="living_room_tree" blur f={f} d={d} camera="push"><BigCalendar f={f} /></Scene>
  ),
  3: (f, d) => HighChairScene(f, d, false),
  4: (f, d) => DoorwayAunt(f, d, false),
  5: (f, d) => AuntCloseUp(f, d, false),
  6: (f, d) => {
    const py = interpolate(f, [4, 14], [1005, 1225], {...clamp, easing: Easing.in(Easing.quad)});
    return (
      <Scene set="living_room_tree" blur counter f={f} d={d} camera="push">
        <Character {...you(1, {expr: 'confused', arms: 'down'})} x={540} y={feet('baby', 2.9, 860)} s={2.9} frame={f} />
        <Pacifier x={560} y={py} rot={f * 8} />
      </Scene>
    );
  },
  7: (f, d) => (
    <Scene set="living_room_tree" f={f} d={d}>
      <HighChair x={540} y={1320} s={1.2} />
      <Character {...you(1, {expr: 'worried'})} x={540} y={1320 - 345} s={1.3} frame={f} />
      <HighChair x={540} y={1320} s={1.2} front />
      <Pop f={f} delay={2} cx={540} cy={500}><BubbleBalloon x={540} y={430} frame={f} /></Pop>
    </Scene>
  ),
  8: (f, d) => (
    <Scene set="living_room_tree" f={f} d={d} hud={<AgeAccent text="5" x={170} y={720} f={f} />}>
      <Character {...you(5, {expr: 'excited', hat: 'crown', arms: 'raiseL'})} x={330} y={feet('kid', 1.35, 930)} s={1.35} frame={f} />
      <Pop f={f} delay={3} cx={690} cy={1200}><GiftPile x={690} y={1300} s={0.95} paper="reindeer" n={6} /></Pop>
    </Scene>
  ),
  9: (f, d) => (
    <Scene set="living_room_tree" blur f={f} d={d} camera="pan" panPx={120}>
      {[100, 380, 660, 940, 1220].map((x, i) => <Gift key={i} x={x} y={1280} w={250} h={240} paper="reindeer" rot={(i % 2) * 3 - 1.5} />)}
    </Scene>
  ),
  10: (f, d) => (
    <Scene set="living_room_tree" f={f} d={d}>
      <Character {...grandma({expr: 'warm', arms: 'offerR', holdItem: <Gift x={0} y={60} w={150} h={120} paper="confetti" />})} x={300} y={feet('adult', 1.4, 880)} s={1.4} frame={f} seed={5} />
      <Character {...you(5, {expr: 'surprised'})} x={800} y={feet('kid', 1.5, 900)} s={1.5} frame={f} />
    </Scene>
  ),
  11: (f, d) => (
    <Scene set="living_room_tree" blur f={f} d={d} camera="push">
      <Gift x={170} y={1100} w={210} h={200} paper="reindeer" rot={-3} />
      <Gift x={910} y={1100} w={210} h={200} paper="reindeer" rot={3} />
      <Gift x={120} y={1330} w={220} h={190} paper="reindeer" rot={2} />
      <Gift x={960} y={1330} w={220} h={190} paper="reindeer" rot={-2} />
      <Pop f={f} delay={2} cx={540} cy={1100}><Gift x={540} y={1300} w={360} h={320} paper="confetti" /></Pop>
      <Sparkles x={540} y={980} frame={f} spread={230} n={6} />
    </Scene>
  ),
  12: (f, d) => (
    <Scene set="party_room" f={f} d={d} hud={<AgeAccent text="7" x={170} y={760} f={f} />}>
      <Balloons x={880} y={1280} s={1.1} frame={f} />
      <Character {...you(7, {expr: 'excited', arms: 'hold', holdItem: <Invitations x={0} y={70} s={0.55} />})} x={430} y={feet('kid', 1.45, 920)} s={1.45} frame={f} />
    </Scene>
  ),
  13: (f, d) => (
    <Scene set="classroom" f={f} d={d}>
      <Character {...teacher({expr: 'neutral'})} x={985} y={feet('adult', 0.95, 900)} s={0.95} frame={f} seed={6} />
      <Character {...kidA('kid', {expr: 'happy'})} x={150} y={1235} s={0.95} frame={f} seed={7} />
      <Character {...you(7, {expr: 'sad'})} x={385} y={1235} s={0.95} frame={f} />
      {[150, 385, 620, 855].map((x) => <Desk key={x} x={x} y={1110} />)}
      <Pop f={f} delay={4} cx={735} cy={1000}>
        <g>
          <rect x={560} y={960} width={360} height={70} rx={35} fill="#fff" stroke={OL} strokeWidth={5} />
          <text x={740} y={1008} fontSize={38} fontWeight={900} textAnchor="middle" fill={C.crimson} fontFamily="Nunito">AT GRANDMA'S</text>
        </g>
      </Pop>
    </Scene>
  ),
  14: (f, d) => (
    <Scene set="party_room" f={f} d={d}>
      {[90, 210, 330, 450, 630, 750, 870, 990].map((x, i) => <Chair key={x} x={x} y={1240} s={0.85} hat={[0, 3, 4, 7].includes(i)} color={['#F4A261', '#74C0FC', '#FF8FA3'][i % 3]} />)}
      <Character {...kidA('kid', {expr: 'happy'})} x={210} y={1215} s={0.78} frame={f} seed={7} />
      <Character {...kidC('kid', {expr: 'happy'})} x={330} y={1215} s={0.78} frame={f} seed={8} />
      <Character {...you(7, {expr: 'neutral', hat: 'party'})} x={540} y={1205} s={0.85} frame={f} />
      <Character {...cousinA({expr: 'bored'})} x={750} y={1215} s={0.78} frame={f} seed={9} />
      <Character {...cousinB({expr: 'bored'})} x={870} y={1215} s={0.78} frame={f} seed={10} />
      <PartyTable x={540} y={1160} w={1000} />
      <Pop f={f} delay={4} cx={540} cy={640}>
        <g>
          <circle cx={540} cy={640} r={82} fill={C.accent} stroke={OL} strokeWidth={6} />
          <text x={540} y={672} fontSize={96} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Nunito">4</text>
        </g>
      </Pop>
    </Scene>
  ),
  15: (f, d) => (
    <Scene set="party_room" f={f} d={d}>
      <Character {...cousinA({expr: 'bored', arms: 'down'})} x={340} y={feet('kid', 1.7, 900)} s={1.7} frame={f} seed={9} />
      <Character {...cousinB({expr: 'bored', arms: 'down', tilt: 6})} x={740} y={feet('kid', 1.55, 930)} s={1.55} frame={f} seed={10} />
      <path d="M 1100 1050 Q 1000 1060 960 1090" stroke={OL} strokeWidth={50} fill="none" strokeLinecap="round" />
      <path d="M 1100 1050 Q 1000 1060 960 1090" stroke="#2FA59A" strokeWidth={40} fill="none" strokeLinecap="round" />
      <circle cx={945} cy={1095} r={24} fill={C.skinLight} stroke={OL} strokeWidth={5} />
    </Scene>
  ),
  16: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} counter hud={<AgeAccent text="9" x={180} y={700} f={f} />}>
      <Character {...you(9, {expr: 'excited', arms: 'down'})} x={430} y={feet('kid', 1.55, 900)} s={1.55} frame={f} />
      <g transform={`translate(0 ${interpolate(f, [0, d], [0, 40], clamp)})`}>
        <WishList x={760} y={1060} s={0.62} mode="long" rot={-6} />
      </g>
    </Scene>
  ),
  17: (f, d) => {
    const p = interpolate(f, [3, d * 0.85], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
    return (
      <Scene set="kitchen_table_top" f={f} d={d}>
        <WishList x={540} y={470} s={1.55} mode="split" progress={p} />
        <Marker x={540} y={470 + 66 * 1.55 + 480 * 1.55 * p} rot={-20} />
      </Scene>
    );
  },
  18: (f, d) => (
    <Scene set="kitchen_table_top" f={f} d={d} camera="push">
      <WishList x={540} y={470} s={1.55} mode="split" progress={1} />
      <Pop f={f} delay={0} cx={540} cy={800}><WishList x={540} y={470} s={1.55} mode="labeled" /></Pop>
    </Scene>
  ),
  19: (f, d) => (
    <Scene set="kitchen_table" counter f={f} d={d}>
      <Character {...mom({expr: 'happy', arms: 'thumbs'})} x={290} y={feet('adult', 1.4, 880)} s={1.4} frame={f} seed={4} />
      <Character {...you(9, {expr: 'deadpan', arms: 'hold', holdItem: <WishList x={0} y={-150} s={0.36} mode="labeled" />})} x={770} y={feet('kid', 1.6, 860)} s={1.6} frame={f} />
    </Scene>
  ),
  20: (f, d) => (
    <Scene set="backyard_summer" f={f} d={d}>
      <g transform="translate(900 1150)">
        <rect x={-10} y={-500} width={20} height={500} fill="#8A5A3B" stroke={OL} strokeWidth={4} />
      </g>
      <WallCalendar x={900} y={620} s={0.85} month="JULY" />
      <Character {...sister(7, {expr: 'excited', hat: 'party', arms: 'wave'})} x={330} y={feet('kid', 1.45, 920)} s={1.45} frame={f} seed={11} />
      <Pop f={f} delay={3} cx={650} cy={1200}><GiftPile x={650} y={1330} s={0.8} paper="party" n={6} /></Pop>
      <Balloons x={560} y={1260} s={0.9} frame={f} colors={['#FFD43B', '#FF8FA3', '#74C0FC']} />
    </Scene>
  ),
  21: (f, d) => (
    <Scene set="living_room_tree" tree={false} f={f} d={d}>
      <GiftPile x={330} y={1310} s={0.9} paper="reindeer" n={6} />
      <Character {...you(9, {expr: 'sly', arms: 'raiseL'})} x={780} y={feet('kid', 1.3, 930)} s={1.3} frame={f} />
      <ChristmasTree x={960} y={1270} s={1.0} />
      <FloatNumbers x={170} y={760} frame={f} nums={['1', '2', '3', '4']} />
    </Scene>
  ),
  22: (f, d) => (
    <Scene set="living_room_tree" blur counter f={f} d={d} camera="push">
      <Character {...you(9, {expr: 'focused'})} x={540} y={feet('kid', 2.3, 830)} s={2.3} frame={f} />
      <GiftPile x={820} y={1240} s={0.6} paper="reindeer" n={5} />
      <FloatNumbers x={150} y={620} frame={f} nums={['1', '2']} />
    </Scene>
  ),
  23: (f, d) => (
    <Scene set="living_room_tree" blur f={f} d={d}>
      <GiftPile x={270} y={1280} s={0.78} paper="reindeer" n={6} />
      <GiftPile x={810} y={1280} s={0.78} paper="reindeer" n={6} />
      <Pop f={f} delay={2} cx={540} cy={1040}><EqualsBadge x={540} y={1040} s={1.5} /></Pop>
    </Scene>
  ),
  24: (f, d) => (
    <Scene set="plain_wall" f={f} d={d}>
      <MonthFlip f={f} d={d} />
      <Tumbleweed x={interpolate(f, [0, d], [-80, 1160], clamp)} y={1250 - Math.abs(Math.sin(f / 4)) * 50} frame={f} />
    </Scene>
  ),
  25: (f, d) => (
    <Scene set="living_room_tree" f={f} d={d}>
      <GiftPile x={225} y={1320} s={0.72} paper="party" n={6} topper="sunglasses" />
      <GiftPile x={865} y={1320} s={0.72} paper="reindeer" n={6} topper="santa" />
      <Character {...sister(8, {expr: 'grin', arms: 'raiseR'})} x={540} y={feet('kid', 1.5, 900)} s={1.5} frame={f} seed={11} />
    </Scene>
  ),
  26: (f, d) => (
    <Scene set="living_room_tree" blur counter f={f} d={d} camera="push">
      <Character {...you(9, {expr: 'deadpan'})} x={540} y={feet('kid', 2.3, 820)} s={2.3} frame={f} />
      <Gift x={540} y={1245} w={250} h={200} paper="reindeer" />
    </Scene>
  ),
  27: (f, d) => {
    const buzz = f > 3 && f < 18 ? Math.sin(f * 3) * 6 : 0;
    return (
      <Scene set="living_room_couch" f={f} d={d} hud={<AgeAccent text="13" x={180} y={640} f={f} />}>
        <Character {...you(13, {expr: f > 8 ? 'hopeful' : 'neutral', arms: 'hold', holdItem: (
          <g transform={`translate(${buzz} 0)`}>
            <rect x={-34} y={-60} width={68} height={120} rx={12} fill="#22252E" stroke={OL} strokeWidth={4} />
            <rect x={-26} y={-50} width={52} height={96} rx={6} fill="#9FD4FF" />
            {f > 3 && f < 18 && <path d="M -55 -40 l -14 -8 M -55 0 l -18 0 M 55 -40 l 14 -8 M 55 0 l 18 0" stroke={OL} strokeWidth={5} strokeLinecap="round" />}
          </g>
        )})} x={540} y={feet('teen', 1.45, 800)} s={1.45} frame={f} />
        <rect x={110} y={1080} width={860} height={150} rx={30} fill="#6E90CF" stroke={OL} strokeWidth={5} />
      </Scene>
    );
  },
  28: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} camera="push">
      <Pop f={f} cx={540} cy={760}><WallCalendar x={540} y={430} s={2.6} month="DECEMBER" day="25" holly /></Pop>
    </Scene>
  ),
  29: (f, d) => (
    <Scene set="phone_screen" f={f} d={d} camera="push">
      <Phone x={540} y={880} s={1.45}><GroupChat frame={f} /></Phone>
    </Scene>
  ),
  30: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} hud={<AgeAccent text="15" x={540} y={600} f={f} />}>
      <Character {...kidA('teen', {expr: 'happy', tilt: 8})} x={220} y={feet('teen', 1.3, 910)} s={1.3} frame={f} seed={7} />
      <Character {...kidB('teen', {expr: 'curious', tilt: -8})} x={860} y={feet('teen', 1.3, 910)} s={1.3} frame={f} seed={8} />
      <Character {...you(15, {expr: 'neutral'})} x={540} y={feet('teen', 1.4, 900)} s={1.4} frame={f} />
    </Scene>
  ),
  31: (f, d) => (
    <Scene set="school_hallway" blur counter f={f} d={d} camera="push" hud={<SpeechBubble text="AROUND THE HOLIDAYS." x={760} y={380} tailX={700} tailY={620} w={400} delay={6} f={f} />}>
      <Character {...you(15, {expr: 'awkward', tilt: -5, arms: 'thumbs'})} x={500} y={feet('teen', 2.2, 880)} s={2.2} frame={f} />
    </Scene>
  ),
  32: (f, d) => (
    <Scene set="school_hallway" f={f} d={d}>
      <Character {...kidB('teen', {expr: 'neutral'})} x={300} y={feet('teen', 1.45, 890)} s={1.45} frame={f} seed={8} />
      <Character {...you(15, {expr: 'hopeful', arms: 'raiseL', holdItem: undefined})} x={760} y={feet('teen', 1.45, 890)} s={1.45} frame={f} />
      <Pop f={f} delay={2} cx={600} cy={700}><CalendarCard x={600} y={690} s={0.9} /></Pop>
    </Scene>
  ),
  33: (f, d) => (
    <Scene set="school_hallway" blur counter f={f} d={d} camera="push" hud={<SpeechBubble text="OHH, RIGHT BEFORE CHRISTMAS." x={540} y={350} tailX={600} tailY={580} w={560} delay={2} f={f} />}>
      <Character {...kidB('teen', {expr: 'pitying', tilt: -10})} x={540} y={feet('teen', 2.2, 900)} s={2.2} frame={f} seed={8} />
    </Scene>
  ),
  34: (f, d) => (
    <Scene set="bedroom_night" f={f} d={d} camera="push">
      <rect x={140} y={760} width={800} height={240} rx={30} fill="#8C6B9E" stroke={OL} strokeWidth={5} />
      <circle cx={540} cy={880} r={300} fill="#9FD4FF" opacity={0.16} />
      <Character {...you(15, {expr: 'focused', arms: 'hold', holdItem: (
        <g><rect x={-34} y={-60} width={68} height={120} rx={12} fill="#22252E" stroke={OL} strokeWidth={4} /><rect x={-26} y={-50} width={52} height={96} rx={6} fill="#D0EBFF" /></g>
      )})} x={540} y={feet('teen', 1.45, 840)} s={1.45} frame={f} />
      <circle cx={540} cy={860} r={220} fill="#BDE3FF" opacity={0.18} />
      <path d="M 100 1060 Q 540 980 980 1060 L 1000 1300 L 80 1300 Z" fill="#6C8FD0" stroke={OL} strokeWidth={5} />
      <path d="M 100 1060 Q 540 980 980 1060" fill="none" stroke="#fff" strokeWidth={18} opacity={0.5} />
    </Scene>
  ),
  35: (f, d) => (
    <Scene set="infographic" f={f} d={d} hud={<FindingBox finding="CHRISTMAS DAY = RAREST BIRTHDAY IN THE U.S." citation="CDC/SSA birth data via FiveThirtyEight" f={f} />}>
      <DecBars f={f} />
    </Scene>
  ),
  36: (f, d) => (
    <Scene set="infographic" f={f} d={d} hud={<FindingBox finding="FEWER PLANNED DELIVERIES ON HOLIDAYS" citation="CDC/SSA birth data via FiveThirtyEight" f={99} />}>
      <Character {...doctor({expr: 'neutral', arms: 'hold', holdItem: (
        <g><rect x={-60} y={-80} width={120} height={150} rx={8} fill="#C98F5E" stroke={OL} strokeWidth={4} /><rect x={-48} y={-66} width={96} height={124} fill="#fff" />{[0, 1, 2, 3].map((i) => <line key={i} x1={-36} y1={-46 + i * 28} x2={36} y2={-46 + i * 28} stroke="#ADB5BD" strokeWidth={5} />)}</g>
      )})} x={300} y={feet('adult', 1.25, 880)} s={1.25} frame={f} seed={12} />
      <WallCalendar x={790} y={720} s={1.25} month="DECEMBER" day="25" holly />
      <Pop f={f} delay={6} cx={790} cy={900}>
        <path d="M 680 800 L 900 1020 M 900 800 L 680 1020" stroke={C.crimson} strokeWidth={30} strokeLinecap="round" />
      </Pop>
    </Scene>
  ),
  37: (f, d) => (
    <Scene set="hospital_exterior" f={f} d={d} camera="push">
      {Array.from({length: 20}).map((_, i) => <circle key={i} cx={(i * 137 + f * 2) % 1080} cy={(i * 211 + f * 6) % 1250} r={7} fill="#fff" />)}
      <Wreath x={540} y={700} s={0.55} />
      <Pop f={f} delay={3} cx={540} cy={980}><ClosedSign x={540} y={1060} s={0.95} /></Pop>
    </Scene>
  ),
  38: (f, d) => (
    <Scene set="grandma_living_room" f={f} d={d} hud={<AgeAccent text="17" x={540} y={560} f={f} />}>
      <g>
        <rect x={140} y={800} width={330} height={420} rx={70} fill="#C86B85" stroke={OL} strokeWidth={5} />
        <rect x={100} y={1000} width={90} height={250} rx={40} fill="#B85A75" stroke={OL} strokeWidth={5} />
        <rect x={420} y={1000} width={90} height={250} rx={40} fill="#B85A75" stroke={OL} strokeWidth={5} />
      </g>
      <Character {...grandma({expr: 'happy'})} x={305} y={feet('adult', 1.2, 880)} s={1.2} frame={f} seed={5} />
      <Character {...you(17, {expr: 'neutral', arms: 'hold', holdItem: <Gift x={0} y={50} w={170} h={130} paper="confetti" />})} x={790} y={feet('teen', 1.4, 880)} s={1.4} frame={f} />
    </Scene>
  ),
  39: (f, d) => (
    <Scene set="grandma_living_room" f={f} d={d}>
      <Character {...grandma({expr: 'neutral'})} x={320} y={feet('adult', 1.55, 860)} s={1.55} frame={f} seed={5} />
      <Character {...you(17, {expr: 'curious', arms: 'hold', holdItem: <Gift x={0} y={50} w={170} h={130} paper="confetti" />})} x={780} y={feet('teen', 1.6, 870)} s={1.6} frame={f} />
    </Scene>
  ),
  40: (f, d) => (
    <Scene set="grandma_living_room" blur counter f={f} d={d} camera="push">
      <Character {...grandma({expr: 'grin'})} x={540} y={feet('adult', 2.3, 860)} s={2.3} frame={f} seed={5} />
      <Pop f={f} delay={4} cx={700} cy={850}><Sparkles x={700} y={850} frame={f + 6} spread={30} n={2} color="#fff" /></Pop>
    </Scene>
  ),
  41: (f, d) => (
    <Scene set="grandma_living_room" blur counter f={f} d={d} camera="push" hud={<SpeechBubble text="I WAS BORN ON DECEMBER 22ND." x={560} y={340} tailX={620} tailY={600} w={520} delay={2} f={f} />}>
      <Character {...grandma({expr: 'warm'})} x={540} y={feet('adult', 2.3, 880)} s={2.3} frame={f} seed={5} />
      <Hearts x={540} y={1180} frame={f} n={4} />
    </Scene>
  ),
  42: (f, d) => (
    <Scene set="grandma_living_room" blur f={f} d={d} camera="push" hud={<SpeechBubble text="NOBODY EVER WRAPPED MY BIRTHDAY IN ANYTHING BUT HOLLY." x={540} y={330} tailX={420} tailY={600} w={620} delay={2} f={f} />}>
      <OldPhoto x={540} y={940} s={0.95}>
        <Character {...grandma({age: 'kid', hair: 'pigtails', hairColor: C.hairBrown, glasses: false, expr: 'deadpan', arms: 'hold', holdItem: <Gift x={0} y={60} w={170} h={140} paper="holly" />})} x={0} y={210} s={1.25} frame={f} seed={13} />
      </OldPhoto>
    </Scene>
  ),
  43: (f, d) => (
    <Scene set="kitchen_table" counter f={f} d={d}>
      <Character {...you(17, {expr: 'focused', arms: 'down'})} x={540} y={feet('teen', 1.55, 860)} s={1.55} frame={f} />
      <PaperRoll x={140} y={1240} s={0.85} unrolled={interpolate(f, [0, d * 0.8], [0.15, 1.6], clamp)} />
    </Scene>
  ),
  44: (f, d) => (
    <Scene set="grandma_living_room" f={f} d={d}>
      <Character {...grandma({expr: 'teary_happy', arms: 'hug', holdItem: <Gift x={0} y={50} w={160} h={130} paper="confetti" />})} x={330} y={feet('adult', 1.5, 880)} s={1.5} frame={f} seed={5} />
      <Character {...you(17, {expr: 'warm'})} x={780} y={feet('teen', 1.5, 880)} s={1.5} frame={f} />
      <Hearts x={400} y={700} frame={f} n={6} />
    </Scene>
  ),
  45: (f, d) => (
    <Scene set="living_room_tree" blur counter f={f} d={d} camera="push">
      <Character {...you(17, {expr: 'grin'})} x={480} y={feet('teen', 2.2, 880)} s={2.2} frame={f} />
      <Pop f={f} delay={3} cx={870} cy={620}><StarBadge x={870} y={620} s={1.3} /></Pop>
    </Scene>
  ),
  46: (f, d) => (
    <Scene set="infographic" f={f} d={d} hud={<FindingBox finding="~300,000 AMERICANS ARE BORN EVERY DECEMBER" citation="~3.6M U.S. births per year (CDC/NCHS) ÷ 12" f={f} />}>
      {crowd(f, false, true)}
    </Scene>
  ),
  47: (f, d) => (
    <Scene set="infographic" f={f} d={d} camera="push" hud={<FindingBox finding="~300,000 AMERICANS ARE BORN EVERY DECEMBER" citation="~3.6M U.S. births per year (CDC/NCHS) ÷ 12" f={99} />}>
      {crowd(f, true, false)}
    </Scene>
  ),
  48: (f, d) => HighChairScene(f, d, true),
  49: (f, d) => DoorwayAunt(f, d, true),
  50: (f, d) => AuntCloseUp(f, d, true),
  51: (f, d) => {
    const bx = interpolate(f, [4, d * 0.7], [445, 655], {...clamp, easing: Easing.inOut(Easing.quad)});
    return (
      <Scene set="living_room_tree" f={f} d={d}>
        <Character {...aunt(true, {expr: 'happy', arms: 'offerR'})} x={270} y={feet('adult', 1.42, 905)} s={1.42} frame={f} seed={2} />
        <Character {...you(30, {expr: 'smile', arms: 'raiseL'})} x={810} y={feet('adult', 1.42, 905)} s={1.42} frame={f} />
        <GiftBag x={bx} y={1030} s={0.85} />
      </Scene>
    );
  },
  52: (f, d) => {
    const p = interpolate(f, [2, d * 0.75], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
    return (
      <Scene set="kitchen_table_top" f={f} d={d} camera="push">
        <clipPath id="wrapClip"><rect x={0} y={1180 - 540 * p} width={1080} height={540 * p + 10} /></clipPath>
        <GiftBag x={540} y={1180} s={2.4} />
        <g clipPath="url(#wrapClip)"><GiftBag x={540} y={1180} s={2.4} wrapped /></g>
        <path d={`M -40 ${1000 - 300 * p} Q 120 ${980 - 300 * p} 250 ${1020 - 300 * p}`} stroke={OL} strokeWidth={110} fill="none" strokeLinecap="round" />
        <path d={`M -40 ${1000 - 300 * p} Q 120 ${980 - 300 * p} 250 ${1020 - 300 * p}`} stroke={C.hero} strokeWidth={96} fill="none" strokeLinecap="round" />
        <circle cx={270} cy={1020 - 300 * p} r={52} fill={C.skinLight} stroke={OL} strokeWidth={6} />
        <path d={`M 1120 ${1000 - 300 * p} Q 960 ${980 - 300 * p} 830 ${1020 - 300 * p}`} stroke={OL} strokeWidth={110} fill="none" strokeLinecap="round" />
        <path d={`M 1120 ${1000 - 300 * p} Q 960 ${980 - 300 * p} 830 ${1020 - 300 * p}`} stroke={C.hero} strokeWidth={96} fill="none" strokeLinecap="round" />
        <circle cx={810} cy={1020 - 300 * p} r={52} fill={C.skinLight} stroke={OL} strokeWidth={6} />
        {f > d * 0.7 && <Confetti x={540} y={850} frame={f - d * 0.7} />}
      </Scene>
    );
  },
  53: (f, d) => <EndCard f={f} d={d} />,
  54: (f, d) => FinalScene(f, d, true),
};

// ------------------------------------------------------------------ end card
const EndCard: React.FC<{f: number; d: number}> = ({f, d}) => {
  const drop = interpolate(f, [0, 10], [-700, 0], {...clamp, easing: Easing.out(Easing.back(1.4))});
  const pill = popScale(f, 9, 7);
  return (
    <Scene set="endcard_navy" f={f} d={d} hud={
      <div style={{position: 'absolute', top: 1110, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${pill})`}}>
        <div style={{background: C.label, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 46, padding: '20px 46px', borderRadius: 60, border: '5px solid #fff', boxShadow: '0 8px 0 rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{display: 'inline-flex', width: 52, height: 52, borderRadius: 26, background: '#fff', color: C.label, alignItems: 'center', justifyContent: 'center', fontSize: 46, lineHeight: 1}}>+</span>
          Born in December? Follow
        </div>
      </div>
    }>
      <g transform={`translate(0 ${drop}) rotate(-4 540 800)`}>
        <rect x={210} y={420} width={660} height={640} rx={10} fill="#FDFBF6" stroke={OL} strokeWidth={6} />
        <rect x={250} y={460} width={580} height={440} fill={C.wallCream} stroke={OL} strokeWidth={4} />
        <clipPath id="polaroidClip"><rect x={250} y={460} width={580} height={440} /></clipPath>
        <g clipPath="url(#polaroidClip)">
          <rect x={250} y={460} width={580} height={440} fill={C.wallCream} />
          {Array.from({length: 8}).map((_, i) => <rect key={i} x={250 + i * 80} y={460} width={40} height={440} fill={C.wallStripe} />)}
          <WallCalendar x={420} y={520} s={0.95} month="DECEMBER" />
          <ChristmasTree x={700} y={920} s={0.55} />
          <rect x={250} y={860} width={580} height={40} fill={C.woodLight} />
        </g>
        <text x={540} y={1010} fontSize={84} fontWeight={700} textAnchor="middle" fill={OL} fontFamily="Fredoka">YOUR MONTH</text>
      </g>
    </Scene>
  );
};

// export a few helpers for the contact sheet
export {uncle, kidC};
