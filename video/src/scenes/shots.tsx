import React from 'react';
import {interpolate, Easing} from 'remotion';
import {Scene, Pop, Slide, Drop, Float, feet} from './Scene';
import {Character, you, son, aunt, mom, grandma, sister, uncle, kidA, kidB, kidC, cousinA, cousinB, teacher, doctor, Age} from '../art/Character';
import {Gift, GiftBag, Sparkles, Hearts, Confetti, Cake, HighChair, WishList, Marker, Phone, GroupChat, ClosedSign, Wreath, Balloons, Invitations, Chair, PartyTable, EqualsBadge, GiftPile, Tumbleweed, OldPhoto, PaperRoll, StarBadge, Pacifier, BubbleBalloon, FloatNumbers} from '../art/Props';
import {ChristmasTree, WallCalendar, MonthGrid, FLOOR_Y, BIRTHDAY} from '../art/Sets';
import {SpeechBubble, QuestionBox, FindingBox, popScale} from '../components/Overlays';
import {C, FONT} from '../theme';

type R = (f: number, d: number) => React.ReactNode;
const OL = C.outline;
const COUNTS = 'THIS COUNTS FOR BOTH, OKAY?';
export const QTEXT = 'BORN IN DECEMBER?';
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: Easing.inOut(Easing.quad)});

// Floor props (bottom third) -------------------------------------------------------------
const FloorGift: React.FC<{x: number; y: number; f: number; paper?: 'reindeer' | 'confetti' | 'party' | 'holly'; s?: number; seed?: number}> = ({x, y, f, paper = 'reindeer', s = 1, seed = 0}) => (
  <Float f={f} amp={4} seed={seed} rot={4} cx={x} cy={y - 60}><Gift x={x} y={y} w={150 * s} h={120 * s} paper={paper} rot={(seed % 3) * 4 - 4} /></Float>
);
const FloorCake: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 0.9}) => <Cake x={x} y={y} s={s} frame={f} />;
const Envelope: React.FC<{x: number; y: number; rot?: number; color?: string}> = ({x, y, rot = 0, color = '#FFF3BF'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-70} y={-44} width={140} height={88} rx={8} fill={color} stroke={OL} strokeWidth={6} />
    <path d="M -70 -44 L 0 10 L 70 -44" fill="none" stroke={OL} strokeWidth={6} />
    <circle cx={0} cy={6} r={10} fill="#E2352F" stroke={OL} strokeWidth={3} />
  </g>
);
const Toy: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 9) * 6})`}>
    <rect x={-50} y={-90} width={100} height={90} rx={10} fill="#FFC21A" stroke={OL} strokeWidth={6} />
    <text x={0} y={-28} fontSize={56} fontWeight={900} textAnchor="middle" fill="#E2352F" fontFamily="Nunito">A</text>
  </g>
);
const Ball: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
  <g transform={`translate(${x + Math.sin(f / 12) * 20} ${y - Math.abs(Math.sin(f / 6)) * 30})`}>
    <circle r={48} fill="#2F80ED" stroke={OL} strokeWidth={6} />
    <path d="M -48 0 Q 0 30 48 0 M 0 -48 Q -24 0 0 48" stroke="#fff" strokeWidth={9} fill="none" />
  </g>
);
/** Tag/confetti pieces flying around a point (reference hook: wrapping tags fluttering around the gift). */
const Flutter: React.FC<{x: number; y: number; f: number; n?: number; r?: number; colors?: string[]}> = ({x, y, f, n = 7, r = 230, colors = ['#E2352F', '#FFD43B', '#4DABF7', '#3CC85A', '#FF7AC8']}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const a = (i / n) * Math.PI * 2 + f / 30;
      const px = x + Math.cos(a) * r * (0.8 + 0.2 * Math.sin(f / 10 + i)), py = y + Math.sin(a) * r * 0.55 + Math.sin(f / 7 + i) * 18;
      return <rect key={i} x={-22} y={-15} width={44} height={30} rx={5} fill={colors[i % colors.length]} stroke={OL} strokeWidth={4} transform={`translate(${px} ${py}) rotate(${f * 6 + i * 50})`} />;
    })}
  </g>
);
const BigStar: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => {
  const k = 0.75 + 0.25 * Math.abs(Math.sin(f / 6));
  return <path d="M 0 -40 Q 6 -6 40 0 Q 6 6 0 40 Q -6 6 -40 0 Q -6 -6 0 -40 Z" fill="#FFD43B" stroke={OL} strokeWidth={4} transform={`translate(${x} ${y}) scale(${s * k})`} />;
};

// Reusable compositions ------------------------------------------------------------------
/** Shot 1 (+2) and 54: the final scene. Reference hook: big character + gift center, tree right, tags fluttering, gift on the floor. */
const FinalScene = (f: number, d: number, loop: boolean, hook: boolean) => {
  const sA = 1.75, sY = 1.85;
  return (
    <Scene set="living_room_tree" f={f} d={d} rug hud={hook ? <QuestionBox text={QTEXT} f={f} animate /> : null}
      front={<>
        <FloorGift x={830} y={1560} f={f} paper="confetti" seed={1} />
        <FloorCake x={260} y={1700} f={f} s={0.85} />
      </>}>
      <Character {...aunt(true, {expr: loop ? 'surprised' : 'happy', arms: 'hold', holdItem: <GiftBag x={0} y={165} s={1.15} wrapped />})} x={290} y={feet('adult', sA, 905)} s={sA} frame={f} seed={2} />
      <Character {...you(30, {expr: loop ? 'grin' : 'smile', arms: 'hold'})} x={790} y={feet('adult', sY, 880)} s={sY} frame={f} seed={1} />
      <Character {...son({expr: 'happy'})} x={780} y={1330} s={1.05} frame={f} seed={3} />
      <Flutter x={300} y={1210} f={f} r={250} />
      <BigStar x={110} y={880} f={f} />
      <BigStar x={520} y={760} f={f + 9} s={0.7} />
    </Scene>
  );
};

const DoorwayAunt = (f: number, d: number, older: boolean) => {
  const s = 1.85;
  return (
    <Scene set="living_room_doorway" f={f} d={d} front={<><Envelope x={760} y={1600} rot={-8} /><FloorGift x={300} y={1720} f={f} seed={4} s={0.9} /></>}>
      <Slide f={f} from={-700} dur={8}>
        <Character {...aunt(older, {expr: 'happy', arms: 'raiseR', hat: older ? undefined : 'beanie', holdItem: <GiftBag x={0} y={40} s={1.0} />})} x={340} y={feet('adult', s, 860)} s={s} frame={f} seed={2} />
        <Sparkles x={560} y={600} frame={f} spread={110} />
      </Slide>
    </Scene>
  );
};

const AuntCloseUp = (f: number, d: number, older: boolean) => (
  <Scene set="living_room_tree" blur f={f} d={d} camera="push" hud={<SpeechBubble text={COUNTS} x={500} y={330} tailX={520} tailY={570} w={500} delay={2} f={f} />}
    front={<><Float f={f} amp={6} cx={860} cy={1500}><GiftBag x={860} y={1560} s={1.35} /></Float><Sparkles x={860} y={1380} frame={f} spread={170} n={6} /></>}>
    <Character {...aunt(older, {expr: 'wink', arms: 'thumbs', hat: older ? undefined : 'beanie', talk: f < 30})} x={460} y={feet('adult', 2.6, 860)} s={2.6} frame={f} seed={2} />
  </Scene>
);

const HighChairScene = (f: number, d: number, adult: boolean) => (
  <Scene set="living_room_tree" f={f} d={d} rug front={<><Pop f={f} delay={6} cx={640} cy={1050}><Cake x={640} y={1080} s={0.62} frame={f} /></Pop><Ball x={230} y={1700} f={f} /><Toy x={880} y={1720} f={f} /></>}>
    {adult
      ? <Character {...you(30, {expr: 'happy', arms: 'wave'})} x={250} y={feet('adult', 1.6, 860)} s={1.6} frame={f} seed={1} />
      : <Character {...mom({expr: 'happy', arms: 'wave'})} x={250} y={feet('adult', 1.6, 860)} s={1.6} frame={f} seed={4} />}
    <HighChair x={650} y={1380} s={1.25} />
    <Character {...(adult ? son({expr: 'happy'}) : you(1, {expr: 'happy', arms: 'thumbs'}))} x={650} y={1380 - 355} s={1.4} frame={f} seed={3} />
    <HighChair x={650} y={1380} s={1.25} front />
  </Scene>
);

const BusyFloorLiving = (f: number) => <><FloorGift x={180} y={1620} f={f} seed={1} /><FloorGift x={900} y={1700} f={f} seed={2} paper="confetti" s={0.9} /></>;

/** Twelve-month grid with gift counters (sister vs you) — mirrors the reference "nothing for twelve months" board. */
const YearBoard: React.FC<{f: number; mode: 'empty' | 'sister'}> = ({f, mode}) => {
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const hi = mode === 'empty' ? Math.min(11, Math.floor(f / 3)) : -1;
  return (
    <g>
      {months.map((m, i) => {
        const x = 110 + (i % 4) * 225, y = 470 + Math.floor(i / 4) * 195;
        const isDec = i === 11, isJul = i === 6;
        const lit = mode === 'empty' ? i <= hi && !isDec : (isJul || isDec);
        return (
          <g key={m}>
            <rect x={x} y={y} width={190} height={170} rx={18} fill={isDec ? '#FFE3E3' : lit && mode === 'sister' ? '#FFF3BF' : '#fff'} stroke={i === hi ? '#FFC21A' : OL} strokeWidth={i === hi ? 12 : 7} />
            <text x={x + 95} y={y + 50} fontSize={40} fontWeight={900} textAnchor="middle" fill={isDec ? '#E2352F' : '#495057'} fontFamily="Nunito">{m}</text>
            {mode === 'empty' && !isDec && i <= hi && <text x={x + 95} y={y + 140} fontSize={58} fontWeight={900} textAnchor="middle" fill="#ADB5BD" fontFamily="Nunito">0</text>}
            {mode === 'sister' && (isJul || isDec) && <Pop f={f} delay={isJul ? 2 : 8} cx={x + 95} cy={y + 115}><Gift x={x + 95} y={y + 160} w={90} h={70} paper={isJul ? 'party' : 'reindeer'} /></Pop>}
            {mode === 'sister' && isDec && <Pop f={f} delay={14} cx={x + 140} cy={y + 115}><rect x={x + 10} y={y + 150} width={170} height={22} rx={11} fill={C.hero} /></Pop>}
          </g>
        );
      })}
    </g>
  );
};

const DecBars: React.FC<{f: number}> = ({f}) => {
  const vals = [0.95, 0.9, 0.84, 0.66, 0.5, 0.7, 0.88];
  const days = ['21', '22', '23', '24', '25', '26', '27'];
  const base = 1170, maxH = 360;
  return (
    <g>
      <rect x={110} y={640} width={860} height={610} rx={24} fill="#fff" stroke={OL} strokeWidth={8} />
      <path d="M 110 664 Q 110 640 134 640 L 946 640 Q 970 640 970 664 L 970 730 L 110 730 Z" fill="#E2352F" stroke={OL} strokeWidth={8} />
      <text x={540} y={702} fontSize={44} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">BIRTHS PER DAY · DECEMBER</text>
      {vals.map((v, i) => {
        const g = interpolate(f, [i * 2, i * 2 + 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.4))});
        const h = v * maxH * g, x = 170 + i * 110;
        const hot = days[i] === '25';
        return (
          <g key={i}>
            <rect x={x} y={base - h} width={80} height={h} rx={10} fill={hot ? '#FF4D4D' : '#4DABF7'} stroke={OL} strokeWidth={6} />
            <text x={x + 40} y={base + 52} fontSize={38} fontWeight={900} textAnchor="middle" fill={hot ? '#E2352F' : OL} fontFamily="Nunito">{days[i]}</text>
          </g>
        );
      })}
      {f > 16 && <ellipse cx={170 + 4 * 110 + 40} cy={base - 100} rx={82} ry={150} fill="none" stroke="#E2352F" strokeWidth={10} transform={`rotate(-6 ${170 + 4 * 110 + 40} ${base - 100})`} opacity={popScale(f, 16)} />}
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
      const x = 150 + c * 195 + (r % 2) * 40 - 20, y = 760 + r * 140;
      const delay = delayed ? r * 3 + c : 0;
      out.push(
        <Pop key={i} f={f} delay={delay} cx={x} cy={y - 60}>
          <Character age={age} skin={skins[(i * 5) % skins.length]} hair={hair} hairColor={hc} top={C.hero} expr={holding ? 'deadpan' : (['happy', 'smile', 'grin'] as const)[i % 3]} arms={holding ? 'hold' : 'down'}
            holdItem={holding ? <Pop f={f} delay={(i % 7) * 2} cx={0} cy={0}><Gift x={0} y={30} w={110} h={80} paper="reindeer" /></Pop> : undefined} x={x} y={y + 120} s={0.42} frame={f} seed={i} />
        </Pop>,
      );
    }
  }
  return out;
};

const Counter: React.FC<{f: number; d: number}> = ({f, d}) => {
  const n = Math.round(interpolate(f, [0, Math.min(d - 4, 40)], [0, 300000], {...clamp, easing: Easing.out(Easing.cubic)}));
  return (
    <g>
      <rect x={210} y={560} width={660} height={150} rx={24} fill="#FFD43B" stroke={OL} strokeWidth={8} />
      <text x={540} y={668} fontSize={96} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Nunito">{n.toLocaleString('en-US')}</text>
    </g>
  );
};

// ------------------------------------------------------------------ the 54 shots (feet below FLOOR_Y are hidden by the floor)
export const SHOTS: Record<number, R> = {
  1: (f, d) => FinalScene(f, d, false, true),
  2: (f, d) => FinalScene(f, d, false, true),
  3: (f, d) => HighChairScene(f, d, false),
  4: (f, d) => DoorwayAunt(f, d, false),
  5: (f, d) => AuntCloseUp(f, d, false),
  6: (f, d) => {
    const py = interpolate(f, [4, 14], [1010, 1500], {...clamp, easing: Easing.in(Easing.quad)});
    return (
      <Scene set="living_room_tree" blur f={f} d={d} camera="push" front={<><Pacifier x={560 + (f > 14 ? 40 : 0)} y={py} rot={f * 14} />{BusyFloorLiving(f)}</>}>
        <Character {...you(1, {expr: f < 10 ? 'surprised' : 'confused', arms: 'down'})} x={540} y={feet('baby', 3.3, 830)} s={3.3} frame={f} />
      </Scene>
    );
  },
  7: (f, d) => (
    <Scene set="living_room_tree" f={f} d={d} rug front={BusyFloorLiving(f)}>
      <HighChair x={540} y={1420} s={1.35} />
      <Character {...you(1, {expr: 'worried'})} x={540} y={1420 - 385} s={1.5} frame={f} />
      <HighChair x={540} y={1420} s={1.35} front />
      <Pop f={f} delay={2} cx={540} cy={560}><BubbleBalloon x={540} y={430} frame={f} /></Pop>
    </Scene>
  ),
  8: (f, d) => (
    <Scene set="living_room_tree" f={f} d={d} front={<>{[0, 1, 2, 3, 4, 5].map((i) => <Pop key={i} f={f} delay={3 + i * 3} cx={150 + i * 160} cy={1560}><FloorGift x={150 + i * 160} y={1620 + (i % 2) * 90} f={f} seed={i} /></Pop>)}</>}>
      <Character {...you(5, {expr: 'excited', hat: 'crown', arms: 'raiseL'})} x={400} y={feet('kid', 2.2, 880)} s={2.2} frame={f} />
    </Scene>
  ),
  9: (f, d) => (
    <Scene set="living_room_tree" blur f={f} d={d} camera="pan" panPx={140} front={<>{[60, 330, 600, 870, 1140].map((x, i) => <FloorGift key={i} x={x} y={1820} f={f} seed={i + 3} s={1.2} />)}</>}>
      {[100, 380, 660, 940, 1220].map((x, i) => (
        <g key={i} transform={`translate(0 ${Math.sin((f + i * 5) / 5) * 10})`}><Gift x={x} y={1300} w={260} h={250} paper="reindeer" rot={(i % 2) * 4 - 2} /></g>
      ))}
    </Scene>
  ),
  10: (f, d) => (
    <Scene set="living_room_tree" f={f} d={d} front={BusyFloorLiving(f)}>
      <Slide f={f} from={-600} dur={8}>
        <Character {...grandma({expr: 'warm', arms: 'offerR', holdItem: <Gift x={0} y={60} w={160} h={130} paper="confetti" />})} x={300} y={feet('adult', 1.8, 860)} s={1.8} frame={f} seed={5} />
      </Slide>
      <Character {...you(5, {expr: f > 8 ? 'surprised' : 'neutral'})} x={810} y={feet('kid', 2.1, 900)} s={2.1} frame={f} />
    </Scene>
  ),
  11: (f, d) => (
    <Scene set="living_room_tree" blur f={f} d={d} camera="push" front={<>
      <FloorGift x={150} y={1700} f={f} seed={1} s={1.3} /><FloorGift x={930} y={1700} f={f} seed={2} s={1.3} />
      <FloorGift x={330} y={1860} f={f} seed={3} s={1.1} /><FloorGift x={760} y={1860} f={f} seed={4} s={1.1} />
    </>}>
      <Gift x={170} y={1120} w={220} h={210} paper="reindeer" rot={-3} />
      <Gift x={910} y={1120} w={220} h={210} paper="reindeer" rot={3} />
      <Pop f={f} delay={2} cx={540} cy={1100}><g transform={`rotate(${Math.sin(f / 5) * 3} 540 1150)`}><Gift x={540} y={1300} w={380} h={340} paper="confetti" /></g></Pop>
      <Sparkles x={540} y={960} frame={f} spread={250} n={7} />
    </Scene>
  ),
  12: (f, d) => (
    <Scene set="party_room" f={f} d={d} front={<>{[0, 1, 2].map((i) => <Pop key={i} f={f} delay={6 + i * 4} cx={250 + i * 290} cy={1600}><Envelope x={250 + i * 290} y={1600 + (i % 2) * 70} rot={(i - 1) * 9} color={['#FFF3BF', '#D0EBFF', '#FFE3EC'][i]} /></Pop>)}</>}>
      <Balloons x={880} y={1300} s={1.25} frame={f} />
      <Character {...you(7, {expr: 'excited', hat: 'party', arms: 'hold', holdItem: <Invitations x={0} y={70} s={0.6} />})} x={430} y={feet('kid', 2.25, 860)} s={2.25} frame={f} />
    </Scene>
  ),
  13: (f, d) => (
    <Scene set="classroom" f={f} d={d} front={<>
      {[150, 400, 650, 900].map((x) => <g key={x}><rect x={x - 115} y={1190} width={230} height={30} rx={6} fill="#C98F5E" stroke={OL} strokeWidth={6} /><rect x={x - 100} y={1220} width={200} height={130} fill="#B07B4F" stroke={OL} strokeWidth={6} /></g>)}
      <Pop f={f} delay={4} cx={780} cy={1500}><g><rect x={590} y={1450} width={380} height={80} rx={40} fill="#fff" stroke={OL} strokeWidth={6} /><text x={780} y={1504} fontSize={40} fontWeight={900} textAnchor="middle" fill="#E2352F" fontFamily="Nunito">AT GRANDMA'S</text></g></Pop>
      <Drop f={f} delay={8}><Gift x={780} y={1720} w={150} h={110} paper="holly" /></Drop>
    </>}>
      <Character {...teacher({expr: 'neutral', arms: 'wave'})} x={1010} y={feet('adult', 1.2, 870)} s={1.2} frame={f} seed={6} />
      <Character {...kidA('kid', {expr: 'happy'})} x={150} y={1330} s={1.15} frame={f} seed={7} />
      <Character {...you(7, {expr: 'sad'})} x={400} y={1330} s={1.15} frame={f} />
      {f > 10 && [650, 900].map((x, i) => <path key={x} d={`M ${x - 60} ${1080 - (f - 10) * 6} l 120 -30 l -40 50 Z`} fill="#fff" stroke={OL} strokeWidth={5} transform={`rotate(${-10 + i * 20} ${x} 1060)`} opacity={Math.max(0, 1 - (f - 10) / 25)} />)}
    </Scene>
  ),
  14: (f, d) => (
    <Scene set="party_room" f={f} d={d} front={<><PartyTable x={540} y={1260} w={1000} /><Pop f={f} delay={2} cx={540} cy={1600}><FloorCake x={540} y={1680} f={f} s={1.1} /></Pop><FloorGift x={180} y={1760} f={f} paper="party" seed={2} /><FloorGift x={900} y={1760} f={f} paper="party" seed={5} /></>}>
      {[90, 210, 330, 450, 630, 750, 870, 990].map((x, i) => <Chair key={x} x={x} y={1300} s={0.9} hat={[0, 3, 4, 7].includes(i)} color={['#FF8A1F', '#2F80ED', '#FF4D8D'][i % 3]} />)}
      {[[210, kidA('kid', {expr: 'happy'}), 0], [330, kidC('kid', {expr: 'happy'}), 3], [750, cousinA({expr: 'bored'}), 6], [870, cousinB({expr: 'bored'}), 9]].map(([x, p, dl], i) => (
        <Pop key={i} f={f} delay={dl as number} cx={x as number} cy={1100}><Character {...(p as ReturnType<typeof kidA>)} x={x as number} y={1290} s={0.9} frame={f} seed={7 + i} /></Pop>
      ))}
      <Character {...you(7, {expr: 'neutral', hat: 'party'})} x={540} y={1280} s={0.95} frame={f} />
      <Pop f={f} delay={12} cx={540} cy={640}><g><circle cx={540} cy={640} r={90} fill={C.accent} stroke={OL} strokeWidth={8} /><text x={540} y={676} fontSize={104} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Nunito">4</text></g></Pop>
    </Scene>
  ),
  15: (f, d) => (
    <Scene set="party_room" f={f} d={d} front={<><FloorCake x={540} y={1680} f={f} s={1.1} /><Balloons x={980} y={1880} s={0.8} frame={f} /></>}>
      <Character {...cousinA({expr: 'bored', arms: 'down'})} x={330} y={feet('kid', 2.2, 880)} s={2.2} frame={f} seed={9} />
      <Character {...cousinB({expr: 'bored', arms: 'down', tilt: 6})} x={760} y={feet('kid', 2.05, 900)} s={2.05} frame={f} seed={10} />
      <Pop f={f} delay={5} cx={540} cy={560}><g><rect x={330} y={510} width={420} height={96} rx={48} fill="#FFD43B" stroke={OL} strokeWidth={7} /><text x={540} y={575} fontSize={50} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Nunito">COUSINS x2</text></g></Pop>
    </Scene>
  ),
  16: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} front={<>
      <rect x={-10} y={1300} width={1100} height={60} fill="#B5743A" stroke={OL} strokeWidth={7} />
      <g transform={`translate(0 ${interpolate(f, [0, d], [0, 60], clamp)})`}><WishList x={760} y={1080} s={0.75} mode="long" rot={-6} /></g>
      <Marker x={300} y={1700} rot={-70} />
    </>}>
      <Character {...you(9, {expr: 'excited', arms: 'down'})} x={400} y={feet('kid', 2.3, 870)} s={2.3} frame={f} />
    </Scene>
  ),
  17: (f, d) => {
    const p = interpolate(f, [3, d * 0.85], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
    return (
      <Scene set="kitchen_table_top" f={f} d={d} noFloor>
        <WishList x={540} y={430} s={1.6} mode="split" progress={p} />
        <Marker x={540} y={430 + 66 * 1.6 + 480 * 1.6 * p} rot={-20} />
        <g transform="translate(150 1680) rotate(-12)"><rect x={-60} y={-90} width={120} height={180} rx={10} fill="#FFD43B" stroke={OL} strokeWidth={7} /></g>
        <Float f={f} cx={920} cy={1700}><circle cx={920} cy={1700} r={70} fill="#FF8A1F" stroke={OL} strokeWidth={7} /></Float>
      </Scene>
    );
  },
  18: (f, d) => (
    <Scene set="kitchen_table_top" f={f} d={d} camera="push" noFloor>
      <WishList x={540} y={430} s={1.6} mode="split" progress={1} />
      <Pop f={f} delay={0} cx={540} cy={760}><WishList x={540} y={430} s={1.6} mode="labeled" /></Pop>
      <Pop f={f} delay={10} cx={540} cy={1500}><g transform="rotate(-8 540 1560)"><rect x={290} y={1490} width={500} height={120} rx={14} fill="#fff" stroke="#E2352F" strokeWidth={9} /><text x={540} y={1575} fontSize={70} fontWeight={900} textAnchor="middle" fill="#E2352F" fontFamily="Nunito">SAME LIST</text></g></Pop>
    </Scene>
  ),
  19: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} front={<><rect x={-10} y={1300} width={1100} height={60} fill="#B5743A" stroke={OL} strokeWidth={7} /><Pop f={f} delay={6} cx={540} cy={1600}><g transform="rotate(-6 540 1640)"><rect x={250} y={1570} width={580} height={130} rx={14} fill="#fff" stroke="#E2352F" strokeWidth={9} /><text x={540} y={1660} fontSize={72} fontWeight={900} textAnchor="middle" fill="#E2352F" fontFamily="Nunito">SAME MONTH</text></g></Pop></>}>
      <Character {...mom({expr: 'happy', arms: 'thumbs'})} x={280} y={feet('adult', 1.8, 860)} s={1.8} frame={f} seed={4} />
      <Character {...you(9, {expr: 'deadpan', arms: 'hold', holdItem: <WishList x={0} y={-150} s={0.38} mode="labeled" />})} x={780} y={feet('kid', 2.2, 870)} s={2.2} frame={f} />
    </Scene>
  ),
  20: (f, d) => (
    <Scene set="backyard_summer" f={f} d={d} front={<>{[0, 1, 2].map((i) => <Pop key={i} f={f} delay={3 + i * 3} cx={600 + i * 150} cy={1500}><FloorGift x={600 + i * 150} y={1560 + (i % 2) * 80} f={f} paper="party" seed={i} /></Pop>)}</>}>
      <g transform="translate(910 1290)"><rect x={-12} y={-560} width={24} height={560} fill="#8A4B22" stroke={OL} strokeWidth={5} /></g>
      <WallCalendar x={910} y={640} s={0.9} month="JULY" />
      <Character {...sister(7, {expr: 'excited', hat: 'party', arms: 'wave'})} x={370} y={feet('kid', 2.2, 880)} s={2.2} frame={f} seed={11} />
      <Balloons x={640} y={1290} s={1.0} frame={f} colors={['#FFD43B', '#FF4D8D', '#2F9BFF']} />
    </Scene>
  ),
  21: (f, d) => (
    <Scene set="living_room_tree" tree={false} f={f} d={d} front={<GiftPile x={330} y={1640} s={1.05} paper="reindeer" n={6} />}>
      <Character {...you(9, {expr: 'sly', arms: 'raiseL'})} x={790} y={feet('kid', 2.0, 890)} s={2.0} frame={f} />
      <ChristmasTree x={980} y={1300} s={1.05} frame={f} />
      <FloatNumbers x={150} y={1120} frame={f} nums={['1', '2', '3', '4', '5', '6']} />
    </Scene>
  ),
  22: (f, d) => (
    <Scene set="living_room_tree" blur f={f} d={d} camera="push" front={<GiftPile x={720} y={1680} s={0.95} paper="reindeer" n={6} />}>
      <Character {...you(9, {expr: 'focused'})} x={430} y={feet('kid', 2.9, 830)} s={2.9} frame={f} />
      <FloatNumbers x={760} y={1150} frame={f} nums={['1', '2', '3']} />
    </Scene>
  ),
  23: (f, d) => (
    <Scene set="living_room_tree" blur f={f} d={d} shakeAt={2} front={<><GiftPile x={270} y={1650} s={0.95} paper="reindeer" n={6} /><GiftPile x={810} y={1650} s={0.95} paper="reindeer" n={6} /></>}>
      <Pop f={f} delay={0} cx={270} cy={900}><g><circle cx={270} cy={900} r={90} fill={C.accent} stroke={OL} strokeWidth={8} /><text x={270} y={936} fontSize={100} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Nunito">6</text></g></Pop>
      <Pop f={f} delay={2} cx={540} cy={900}><EqualsBadge x={540} y={900} s={1.4} /></Pop>
      <Pop f={f} delay={4} cx={810} cy={900}><g><circle cx={810} cy={900} r={90} fill={C.accent} stroke={OL} strokeWidth={8} /><text x={810} y={936} fontSize={100} fontWeight={900} textAnchor="middle" fill={OL} fontFamily="Nunito">6</text></g></Pop>
    </Scene>
  ),
  24: (f, d) => (
    <Scene set="infographic" f={f} d={d} front={<><Tumbleweed x={interpolate(f, [0, d], [-80, 1160], clamp)} y={1500 - Math.abs(Math.sin(f / 4)) * 70} frame={f} /></>}>
      <YearBoard f={f} mode="empty" />
      <Character {...you(9, {expr: 'sad'})} x={540} y={feet('kid', 1.4, 1180)} s={1.4} frame={f} />
    </Scene>
  ),
  25: (f, d) => (
    <Scene set="infographic" f={f} d={d} front={<><GiftPile x={230} y={1700} s={0.75} paper="party" n={6} topper="sunglasses" /><GiftPile x={850} y={1700} s={0.75} paper="reindeer" n={6} topper="santa" /></>}>
      <YearBoard f={f} mode="sister" />
      <Character {...sister(8, {expr: 'grin', arms: 'raiseR'})} x={540} y={feet('kid', 1.4, 1180)} s={1.4} frame={f} seed={11} />
    </Scene>
  ),
  26: (f, d) => (
    <Scene set="living_room_tree" blur f={f} d={d} camera="push" shakeAt={8} front={<Gift x={540} y={1640} w={300} h={240} paper="reindeer" />}>
      <Character {...you(9, {expr: 'deadpan'})} x={540} y={feet('kid', 2.9, 820)} s={2.9} frame={f} />
    </Scene>
  ),
  27: (f, d) => {
    const buzz = f > 3 && f < 20 ? Math.sin(f * 3) * 7 : 0;
    return (
      <Scene set="living_room_couch" f={f} d={d} front={<><FloorGift x={180} y={1640} f={f} seed={1} /><Envelope x={850} y={1700} rot={8} /></>}>
        <Character {...you(13, {expr: f > 8 ? 'hopeful' : 'neutral', arms: 'hold', holdItem: (
          <g transform={`translate(${buzz} 0)`}>
            <rect x={-38} y={-66} width={76} height={132} rx={14} fill="#22252E" stroke={OL} strokeWidth={5} />
            <rect x={-29} y={-55} width={58} height={106} rx={7} fill="#74C0FC" />
            {f > 3 && f < 20 && <path d="M -60 -44 l -16 -9 M -60 0 l -20 0 M 60 -44 l 16 -9 M 60 0 l 20 0" stroke={OL} strokeWidth={6} strokeLinecap="round" />}
          </g>
        )})} x={540} y={feet('teen', 2.0, 820)} s={2.0} frame={f} />
        <rect x={90} y={1150} width={900} height={150} rx={30} fill="#5C7CFF" stroke={OL} strokeWidth={7} />
      </Scene>
    );
  },
  28: (f, d) => (
    <Scene set="plain_wall" f={f} d={d} camera="push" front={BusyFloorLiving(f)}>
      <Pop f={f} cx={540} cy={800}><MonthGrid x={150} y={420} w={780} circle={25} /></Pop>
    </Scene>
  ),
  29: (f, d) => (
    <Scene set="phone_screen" f={f} d={d} camera="push">
      <Phone x={540} y={860} s={1.45}><GroupChat frame={f} /></Phone>
      <Character {...you(13, {expr: f > 16 ? 'deadpan' : 'hopeful'})} x={150} y={feet('teen', 1.3, 1200)} s={1.3} frame={f} />
    </Scene>
  ),
  30: (f, d) => (
    <Scene set="school_hallway" f={f} d={d} front={<><g transform="translate(200 1650) rotate(-10)"><rect x={-90} y={-60} width={180} height={120} rx={10} fill="#FF8A1F" stroke={OL} strokeWidth={7} /></g><g transform="translate(880 1720) rotate(6)"><rect x={-70} y={-90} width={140} height={180} rx={12} fill="#E8333C" stroke={OL} strokeWidth={7} /><rect x={-40} y={-60} width={80} height={40} rx={6} fill="#fff" stroke={OL} strokeWidth={4} /></g></>}>
      <Character {...kidA('teen', {expr: 'happy', tilt: 8})} x={210} y={feet('teen', 1.75, 900)} s={1.75} frame={f} seed={7} />
      <Character {...kidB('teen', {expr: 'curious', tilt: -8})} x={870} y={feet('teen', 1.75, 900)} s={1.75} frame={f} seed={8} />
      <Character {...you(15, {expr: 'neutral'})} x={540} y={feet('teen', 1.9, 880)} s={1.9} frame={f} />
    </Scene>
  ),
  31: (f, d) => (
    <Scene set="school_hallway" blur f={f} d={d} camera="push" hud={<SpeechBubble text="AROUND THE HOLIDAYS." x={560} y={330} tailX={560} tailY={560} w={440} delay={5} f={f} />}>
      <Character {...you(15, {expr: 'awkward', tilt: -5, arms: 'thumbs', talk: f > 5 && f < 30})} x={500} y={feet('teen', 2.75, 860)} s={2.75} frame={f} />
    </Scene>
  ),
  32: (f, d) => (
    <Scene set="school_hallway" f={f} d={d}>
      <Character {...kidB('teen', {expr: 'neutral'})} x={300} y={feet('teen', 1.9, 880)} s={1.9} frame={f} seed={8} />
      <Character {...you(15, {expr: 'hopeful', arms: 'raiseL'})} x={790} y={feet('teen', 1.9, 880)} s={1.9} frame={f} />
      <Pop f={f} delay={2} cx={600} cy={650}><MonthGrid x={420} y={470} w={360} circle={BIRTHDAY} /></Pop>
    </Scene>
  ),
  33: (f, d) => (
    <Scene set="school_hallway" blur f={f} d={d} camera="push" shakeAt={18} hud={<SpeechBubble text="OHH, RIGHT BEFORE CHRISTMAS." x={540} y={320} tailX={600} tailY={540} w={580} delay={2} f={f} />}>
      <Character {...kidB('teen', {expr: 'pitying', tilt: -10, talk: f > 2 && f < 30})} x={540} y={feet('teen', 2.75, 880)} s={2.75} frame={f} seed={8} />
    </Scene>
  ),
  34: (f, d) => (
    <Scene set="bedroom_night" f={f} d={d} camera="push">
      <rect x={140} y={820} width={800} height={260} rx={34} fill="#9B5CFF" stroke={OL} strokeWidth={7} />
      <circle cx={540} cy={900} r={320} fill="#9FD4FF" opacity={0.18 + Math.sin(f / 4) * 0.04} />
      <Character {...you(15, {expr: f > 12 ? 'surprised' : 'focused', arms: 'hold', holdItem: (
        <g><rect x={-38} y={-66} width={76} height={132} rx={14} fill="#22252E" stroke={OL} strokeWidth={5} /><rect x={-29} y={-55} width={58} height={106} rx={7} fill="#D0EBFF" /></g>
      )})} x={540} y={feet('teen', 2.0, 840)} s={2.0} frame={f} />
      <path d="M 60 1110 Q 540 1020 1020 1110 L 1040 1300 L 40 1300 Z" fill="#6C8FD0" stroke={OL} strokeWidth={7} />
    </Scene>
  ),
  35: (f, d) => (
    <Scene set="infographic" f={f} d={d} hud={<FindingBox finding="CHRISTMAS DAY = RAREST BIRTHDAY IN THE U.S." citation="CDC/SSA birth data via FiveThirtyEight" f={f} />}
      front={<Character {...you(15, {expr: 'surprised'})} x={540} y={feet('teen', 1.4, 1450)} s={1.4} frame={f} />}>
      <DecBars f={f} />
    </Scene>
  ),
  36: (f, d) => (
    <Scene set="infographic" f={f} d={d} hud={<FindingBox finding="FEWER PLANNED DELIVERIES ON HOLIDAYS" citation="CDC/SSA birth data via FiveThirtyEight" f={99} />}>
      <Character {...doctor({expr: 'neutral', arms: 'hold', holdItem: (
        <g><rect x={-60} y={-80} width={120} height={150} rx={8} fill="#C98F5E" stroke={OL} strokeWidth={5} /><rect x={-48} y={-66} width={96} height={124} fill="#fff" />{[0, 1, 2, 3].map((i) => <line key={i} x1={-36} y1={-46 + i * 28} x2={36} y2={-46 + i * 28} stroke="#ADB5BD" strokeWidth={5} />)}</g>
      )})} x={290} y={feet('adult', 1.8, 900)} s={1.8} frame={f} seed={12} />
      <MonthGrid x={560} y={720} w={440} />
      <Pop f={f} delay={6} cx={780} cy={1020}><path d="M 870 960 L 960 1050 M 960 960 L 870 1050" stroke="#E2352F" strokeWidth={22} strokeLinecap="round" /></Pop>
    </Scene>
  ),
  37: (f, d) => (
    <Scene set="hospital_exterior" f={f} d={d} camera="push" shakeAt={4} front={<><Drop f={f} delay={0}><g transform="translate(250 1650)"><rect x={-30} y={-10} width={60} height={160} fill="#6C757D" stroke={OL} strokeWidth={6} /><rect x={-110} y={-120} width={220} height={120} rx={12} fill="#E2352F" stroke={OL} strokeWidth={6} /><text x={0} y={-42} fontSize={44} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">CLOSED</text></g></Drop><ellipse cx={800} cy={1700} rx={200} ry={60} fill="#fff" stroke={OL} strokeWidth={6} /></>}>
      <Wreath x={540} y={780} s={0.6} />
      <Pop f={f} delay={3} cx={540} cy={1040}><ClosedSign x={540} y={1120} s={1.0} rot={Math.sin(f / 6) * 3} /></Pop>
    </Scene>
  ),
  38: (f, d) => (
    <Scene set="grandma_living_room" f={f} d={d} front={<><FloorGift x={200} y={1650} f={f} paper="confetti" seed={2} /><g transform="translate(870 1700)"><rect x={-110} y={-30} width={220} height={60} rx={30} fill="#F472B6" stroke={OL} strokeWidth={6} /><circle cx={-40} cy={-50} r={30} fill="#FFD43B" stroke={OL} strokeWidth={5} /></g></>}>
      <rect x={120} y={850} width={360} height={460} rx={80} fill="#E64980" stroke={OL} strokeWidth={7} />
      <Character {...grandma({expr: 'happy', arms: 'wave'})} x={300} y={feet('adult', 1.6, 870)} s={1.6} frame={f} seed={5} />
      <Character {...you(17, {expr: 'neutral', arms: 'hold', holdItem: <Gift x={0} y={50} w={180} h={140} paper="confetti" />})} x={790} y={feet('teen', 1.95, 860)} s={1.95} frame={f} />
    </Scene>
  ),
  39: (f, d) => (
    <Scene set="grandma_living_room" f={f} d={d} front={<FloorGift x={540} y={1680} f={f} paper="confetti" seed={4} s={1.2} />}>
      <Character {...grandma({expr: 'neutral'})} x={320} y={feet('adult', 2.0, 850)} s={2.0} frame={f} seed={5} />
      <Character {...you(17, {expr: 'curious', arms: 'hold', holdItem: <Gift x={0} y={50} w={180} h={140} paper="confetti" />})} x={790} y={feet('teen', 2.05, 860)} s={2.05} frame={f} />
      <Pop f={f} delay={4} cx={790} cy={420}><text x={790} y={470} fontSize={140} fontWeight={900} textAnchor="middle" fill="#FFD43B" stroke={OL} strokeWidth={8} paintOrder="stroke" fontFamily="Nunito">?</text></Pop>
    </Scene>
  ),
  40: (f, d) => (
    <Scene set="grandma_living_room" blur f={f} d={d} camera="push" front={<FloorGift x={540} y={1680} f={f} paper="confetti" seed={4} s={1.3} />}>
      <Character {...grandma({expr: 'grin'})} x={540} y={feet('adult', 2.8, 840)} s={2.8} frame={f} seed={5} />
      <Pop f={f} delay={4} cx={720} cy={850}><Sparkles x={720} y={850} frame={f + 6} spread={34} n={2} color="#fff" /></Pop>
    </Scene>
  ),
  41: (f, d) => (
    <Scene set="grandma_living_room" blur f={f} d={d} camera="push" hud={<SpeechBubble text="I WAS BORN ON DECEMBER 22ND." x={560} y={300} tailX={620} tailY={540} w={540} delay={2} f={f} />}
      front={<><Hearts x={540} y={1250} frame={f} n={5} /><Pop f={f} delay={8} cx={540} cy={1600}><g transform="rotate(-5 540 1600)"><rect x={360} y={1540} width={360} height={120} rx={14} fill="#fff" stroke="#E2352F" strokeWidth={9} /><text x={540} y={1622} fontSize={70} fontWeight={900} textAnchor="middle" fill="#E2352F" fontFamily="Nunito">DEC 22</text></g></Pop></>}>
      <Character {...grandma({expr: 'warm', talk: f > 2 && f < 40})} x={540} y={feet('adult', 2.8, 860)} s={2.8} frame={f} seed={5} />
    </Scene>
  ),
  42: (f, d) => (
    <Scene set="endcard_navy" f={f} d={d} camera="push" noFloor hud={<SpeechBubble text="NOBODY EVER WRAPPED MY BIRTHDAY IN ANYTHING BUT HOLLY." x={540} y={1430} tailX={480} tailY={1300} w={680} delay={2} f={f} />}>
      <OldPhoto x={540} y={840} s={1.0} rot={-3 + Math.sin(f / 15)}>
        <Character {...grandma({age: 'kid', hair: 'pigtails', hairColor: C.hairBrown, glasses: false, expr: 'deadpan', arms: 'hold', holdItem: <Gift x={0} y={60} w={170} h={140} paper="holly" />})} x={0} y={210} s={1.25} frame={f} seed={13} />
      </OldPhoto>
      <text x={540} y={1170} fontSize={40} fontWeight={900} textAnchor="middle" fill="#4A4560" fontFamily="Nunito" transform="rotate(-3 540 1170)">DECEMBER 22</text>
    </Scene>
  ),
  43: (f, d) => (
    <Scene set="kitchen_table" f={f} d={d} front={<><rect x={-10} y={1300} width={1100} height={60} fill="#B5743A" stroke={OL} strokeWidth={7} /><PaperRoll x={140} y={1600} s={0.95} unrolled={interpolate(f, [0, d * 0.8], [0.15, 1.5], clamp)} /></>}>
      <Character {...you(17, {expr: 'focused', arms: 'down'})} x={540} y={feet('teen', 2.1, 840)} s={2.1} frame={f} />
    </Scene>
  ),
  44: (f, d) => (
    <Scene set="grandma_living_room" f={f} d={d} front={<><FloorGift x={180} y={1650} f={f} paper="confetti" seed={2} /><FloorGift x={900} y={1700} f={f} paper="confetti" seed={3} /></>}>
      <Character {...grandma({expr: 'teary_happy', arms: 'hug', holdItem: <Gift x={0} y={50} w={170} h={140} paper="confetti" />})} x={330} y={feet('adult', 1.95, 860)} s={1.95} frame={f} seed={5} />
      <Character {...you(17, {expr: 'warm'})} x={780} y={feet('teen', 1.95, 870)} s={1.95} frame={f} />
      <Hearts x={420} y={760} frame={f} n={6} />
    </Scene>
  ),
  45: (f, d) => (
    <Scene set="living_room_tree" blur f={f} d={d} camera="push" front={BusyFloorLiving(f)}>
      <Character {...you(17, {expr: 'grin'})} x={480} y={feet('teen', 2.75, 860)} s={2.75} frame={f} />
      <Pop f={f} delay={3} cx={870} cy={600}><g transform={`rotate(${f * 3} 870 600)`}><StarBadge x={870} y={600} s={1.4} /></g></Pop>
    </Scene>
  ),
  46: (f, d) => (
    <Scene set="infographic" f={f} d={d} hud={<FindingBox finding="~300,000 AMERICANS ARE BORN EVERY DECEMBER" citation="~3.6M U.S. births per year (CDC/NCHS) ÷ 12" f={f} />}>
      <Counter f={f} d={d} />
      {crowd(f, false, true)}
    </Scene>
  ),
  47: (f, d) => (
    <Scene set="infographic" f={f} d={d} camera="push" hud={<FindingBox finding="~300,000 AMERICANS ARE BORN EVERY DECEMBER" citation="~3.6M U.S. births per year (CDC/NCHS) ÷ 12" f={99} />}>
      <Counter f={99} d={99} />
      {crowd(f, true, false)}
    </Scene>
  ),
  48: (f, d) => HighChairScene(f, d, true),
  49: (f, d) => DoorwayAunt(f, d, true),
  50: (f, d) => AuntCloseUp(f, d, true),
  51: (f, d) => {
    const bx = lerp(f, 4, d * 0.7, 455, 650);
    return (
      <Scene set="living_room_tree" f={f} d={d} rug front={BusyFloorLiving(f)}>
        <Character {...aunt(true, {expr: 'happy', arms: 'offerR'})} x={270} y={feet('adult', 1.75, 880)} s={1.75} frame={f} seed={2} />
        <Character {...you(30, {expr: 'smile', arms: 'raiseL'})} x={810} y={feet('adult', 1.75, 880)} s={1.75} frame={f} />
        <GiftBag x={bx} y={1080} s={1.0} />
      </Scene>
    );
  },
  52: (f, d) => {
    const p = lerp(f, 2, d * 0.75, 0, 1);
    return (
      <Scene set="kitchen_table_top" f={f} d={d} camera="push" noFloor>
        <clipPath id="wrapClip"><rect x={0} y={1180 - 560 * p} width={1080} height={560 * p + 10} /></clipPath>
        <GiftBag x={540} y={1180} s={2.4} />
        <g clipPath="url(#wrapClip)"><GiftBag x={540} y={1180} s={2.4} wrapped /></g>
        {[[-40, 250, 270], [1120, 830, 810]].map(([x0, x1, hx], i) => (
          <g key={i}>
            <path d={`M ${x0} ${1000 - 300 * p} Q ${(x0 + x1) / 2} ${980 - 300 * p} ${x1} ${1020 - 300 * p}`} stroke={OL} strokeWidth={112} fill="none" strokeLinecap="round" />
            <path d={`M ${x0} ${1000 - 300 * p} Q ${(x0 + x1) / 2} ${980 - 300 * p} ${x1} ${1020 - 300 * p}`} stroke={C.hero} strokeWidth={96} fill="none" strokeLinecap="round" />
            <circle cx={hx} cy={1020 - 300 * p + Math.sin(f / 2) * 6} r={54} fill={C.skinLight} stroke={OL} strokeWidth={7} />
          </g>
        ))}
        <PaperRoll x={80} y={1700} s={0.8} unrolled={0.9} />
        {f > d * 0.7 && <Confetti x={540} y={850} frame={f - d * 0.7} />}
      </Scene>
    );
  },
  53: (f, d) => <EndCard f={f} d={d} />,
  54: (f, d) => FinalScene(f, d, true, false),
};

// ------------------------------------------------------------------ end card (reference: dark navy, floating gift, purple card)
const EndCard: React.FC<{f: number; d: number}> = ({f, d}) => {
  const drop = interpolate(f, [0, 10], [-700, 0], {...clamp, easing: Easing.out(Easing.back(1.4))});
  const pill = popScale(f, 9, 7);
  return (
    <Scene set="endcard_navy" f={f} d={d} noFloor hud={
      <div style={{position: 'absolute', top: 1000, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${pill})`}}>
        <div style={{background: C.label, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 52, padding: '22px 50px', borderRadius: 30, border: `6px solid ${C.outline}`, boxShadow: `0 8px 0 ${C.outline}`, textAlign: 'center', lineHeight: 1.15}}>
          Born in December? Follow
          <div style={{fontSize: 34, color: '#FFD43B'}}>DROP YOUR BIRTHDAY 👇</div>
        </div>
      </div>
    }>
      <g transform={`translate(0 ${drop - 90 + Math.sin(f / 9) * 12}) rotate(${-4 + Math.sin(f / 13) * 2} 540 760)`}>
        <rect x={210} y={360} width={660} height={700} rx={14} fill="#FDFBF6" stroke={OL} strokeWidth={8} />
        <clipPath id="polaroidClip"><rect x={250} y={400} width={580} height={500} /></clipPath>
        <g clipPath="url(#polaroidClip)">
          <rect x={250} y={400} width={580} height={500} fill={C.wallCream} />
          {Array.from({length: 8}).map((_, i) => <rect key={i} x={250 + i * 80} y={400} width={40} height={500} fill={C.wallStripe} />)}
          <MonthGrid x={290} y={440} w={330} />
          <ChristmasTree x={730} y={900} s={0.55} frame={f} />
        </g>
        <rect x={250} y={400} width={580} height={500} fill="none" stroke={OL} strokeWidth={6} />
        <text x={540} y={1010} fontSize={84} fontWeight={700} textAnchor="middle" fill={OL} fontFamily="Fredoka">YOUR MONTH</text>
      </g>
      <Sparkles x={540} y={700} frame={f} spread={420} n={6} />
    </Scene>
  );
};

export {uncle, kidC, Chair, ChristmasTree, FLOOR_Y};
