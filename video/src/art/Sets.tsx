import React from 'react';
import {C, W, H} from '../theme';

const OL = C.outline;
const st = {stroke: OL, strokeWidth: 5, strokeLinejoin: 'round' as const};
export const FLOOR_Y = 1250;

// ------------------------------------------------------------------ building blocks
export const Wallpaper: React.FC<{base?: string; stripe?: string; to?: number; floral?: boolean}> = ({base = C.wallCream, stripe = C.wallStripe, to = FLOOR_Y, floral}) => (
  <g>
    <rect x={0} y={0} width={W} height={to} fill={base} />
    {!floral && Array.from({length: 14}).map((_, i) => <rect key={i} x={i * 80} y={0} width={40} height={to} fill={stripe} />)}
    {floral && Array.from({length: 7 * 9}).map((_, i) => {
      const cx = (i % 7) * 170 + ((Math.floor(i / 7) % 2) * 85) + 40, cy = Math.floor(i / 7) * 150 + 60;
      return (
        <g key={i} transform={`translate(${cx} ${cy})`} opacity={0.55}>
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-14} rx={9} ry={14} fill="#E9A3B4" transform={`rotate(${a})`} />)}
          <circle r={7} fill="#F6D57A" />
          <path d="M 12 14 q 14 6 20 -6" stroke="#8BB98B" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

export const WoodFloor: React.FC<{y?: number; color?: string; light?: string}> = ({y = FLOOR_Y, color = C.woodLight, light = C.floorLight}) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill={light} />
    <rect x={0} y={y} width={W} height={110} fill={color} />
    {Array.from({length: 7}).map((_, i) => <line key={i} x1={i * 170 + 40} y1={y} x2={i * 170 + 10} y2={y + 110} stroke="#9C7356" strokeWidth={3} />)}
    <rect x={0} y={y - 22} width={W} height={24} fill="#FFF8EE" stroke={OL} strokeWidth={4} />
  </g>
);

export const Counter: React.FC<{y?: number; top?: string; front?: string}> = ({y = 1235, top = C.wood, front = C.counterFront}) => (
  <g>
    <rect x={-10} y={y} width={W + 20} height={H - y + 10} fill={front} />
    <rect x={-10} y={y - 8} width={W + 20} height={26} rx={6} fill={top} stroke={OL} strokeWidth={5} />
  </g>
);

type WinScene = 'snow' | 'day' | 'night' | 'summer';
export const Window: React.FC<{x: number; y: number; w: number; h: number; scene?: WinScene; curtains?: boolean}> = ({x, y, w, h, scene = 'snow', curtains = true}) => {
  const sky = scene === 'night' ? '#26315E' : scene === 'snow' ? '#CFE6F5' : C.sky;
  const bld = scene === 'night' ? ['#3B4677', '#46528A', '#333D69'] : ['#E8C9E8', '#F4D2C4', '#CFD8F2'];
  const id = `win${x}${y}`;
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={sky} />
        {scene === 'night' ? <circle cx={x + w * 0.75} cy={y + h * 0.25} r={Math.min(w, h) * 0.1} fill="#FFF3C4" /> : scene !== 'snow' && <circle cx={x + w * 0.78} cy={y + h * 0.22} r={Math.min(w, h) * 0.09} fill="#FFE066" />}
        {scene !== 'night' && <ellipse cx={x + w * 0.3} cy={y + h * 0.25} rx={w * 0.14} ry={h * 0.06} fill="#fff" />}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={x + i * w * 0.21 - 10} y={y + h * (0.48 + (i % 3) * 0.08)} width={w * 0.19} height={h} fill={bld[i % 3]} stroke={OL} strokeWidth={3} />
            {[0, 1, 2].map((r) => (
              <rect key={r} x={x + i * w * 0.21 + 4} y={y + h * (0.56 + (i % 3) * 0.08) + r * 34} width={14} height={18} fill={scene === 'night' ? '#FFE9A0' : '#fff'} opacity={0.85} />
            ))}
          </g>
        ))}
        {scene === 'snow' && <g>
          <rect x={x} y={y + h * 0.9} width={w} height={h * 0.1} fill="#fff" />
          {Array.from({length: 18}).map((_, i) => <circle key={i} cx={x + ((i * 97) % w)} cy={y + ((i * 61) % (h * 0.85))} r={5} fill="#fff" />)}
        </g>}
      </g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#FFFDF8" strokeWidth={18} />
      <rect x={x - 9} y={y - 9} width={w + 18} height={h + 18} fill="none" {...st} />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#FFFDF8" strokeWidth={12} />
      <rect x={x - 24} y={y + h + 6} width={w + 48} height={20} rx={6} fill="#FFFDF8" {...st} />
      {curtains && (
        <g>
          <rect x={x - 60} y={y - 40} width={w + 120} height={14} rx={7} fill={C.wood} {...st} />
          <path d={`M ${x - 55} ${y - 30} L ${x + 25} ${y - 30} Q ${x + 10} ${y + h * 0.6} ${x + 30} ${y + h + 20} L ${x - 55} ${y + h + 20} Z`} fill="#D9644A" {...st} />
          <path d={`M ${x + w + 55} ${y - 30} L ${x + w - 25} ${y - 30} Q ${x + w - 10} ${y + h * 0.6} ${x + w - 30} ${y + h + 20} L ${x + w + 55} ${y + h + 20} Z`} fill="#D9644A" {...st} />
        </g>
      )}
    </g>
  );
};

export const Clock: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 38}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#fff" {...st} />
    <path d={`M ${x} ${y} L ${x} ${y - r * 0.6} M ${x} ${y} L ${x + r * 0.45} ${y + r * 0.1}`} stroke={OL} strokeWidth={5} strokeLinecap="round" />
  </g>
);

export const Frame: React.FC<{x: number; y: number; w: number; h: number; fill?: string; children?: React.ReactNode}> = ({x, y, w, h, fill = '#F7E8C8', children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={C.wood} {...st} />
    <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill={fill} stroke={OL} strokeWidth={3} />
    {children}
  </g>
);

export const Garland: React.FC<{y?: number}> = ({y = 120}) => (
  <g>
    <path d={`M 0 ${y} Q 270 ${y + 70} 540 ${y} Q 810 ${y + 70} 1080 ${y}`} fill="none" stroke="#3F8F55" strokeWidth={26} strokeLinecap="round" />
    <path d={`M 0 ${y} Q 270 ${y + 70} 540 ${y} Q 810 ${y + 70} 1080 ${y}`} fill="none" stroke="#2F7244" strokeWidth={8} strokeDasharray="4 22" />
    {Array.from({length: 11}).map((_, i) => {
      const t = i / 10, xx = t * 1080, ph = (t * 2) % 1;
      const yy = y + 70 * 2 * ph * (1 - ph) * 2 * 0.5;
      return <circle key={i} cx={xx} cy={yy + 14} r={11} fill={['#E5484D', '#FFD43B', '#4DABF7'][i % 3]} stroke={OL} strokeWidth={3} />;
    })}
  </g>
);

export const Bunting: React.FC<{y?: number; colors?: string[]}> = ({y = 130, colors = ['#FF8FA3', '#FFD43B', '#74C0FC', '#8CE99A', '#B197FC']}) => (
  <g>
    <path d={`M -10 ${y} Q 540 ${y + 60} 1090 ${y}`} fill="none" stroke={OL} strokeWidth={4} />
    {Array.from({length: 12}).map((_, i) => {
      const xx = 20 + i * 90, t = xx / 1080, yy = y + 60 * 4 * t * (1 - t) * 0.5;
      return <path key={i} d={`M ${xx} ${yy} L ${xx + 70} ${yy + 2} L ${xx + 35} ${yy + 70} Z`} fill={colors[i % colors.length]} stroke={OL} strokeWidth={3} />;
    })}
  </g>
);

export const ChristmasTree: React.FC<{x: number; y: number; s?: number; lit?: boolean}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-28} y={-60} width={56} height={60} fill="#8A5A3B" {...st} />
    <path d="M -230 -60 L 0 -340 L 230 -60 Z" fill="#3E9B5E" {...st} />
    <path d="M -190 -230 L 0 -470 L 190 -230 Z" fill="#45A867" {...st} />
    <path d="M -140 -380 L 0 -580 L 140 -380 Z" fill="#4DB672" {...st} />
    <path d="M -150 -120 Q 0 -60 160 -150 M -120 -290 Q 0 -240 130 -310 M -80 -430 Q 0 -400 90 -450" fill="none" stroke="#FFD43B" strokeWidth={8} strokeLinecap="round" />
    {[[-110, -150, '#E5484D'], [90, -110, '#4DABF7'], [-60, -270, '#FFD43B'], [70, -250, '#E5484D'], [-30, -400, '#4DABF7'], [40, -470, '#FFD43B'], [130, -200, '#FF8FA3'], [-150, -95, '#FFD43B']].map(([cx, cy, c], i) => (
      <circle key={i} cx={cx as number} cy={cy as number} r={18} fill={c as string} stroke={OL} strokeWidth={4} />
    ))}
    <path d="M 0 -640 L 16 -605 L 54 -602 L 25 -578 L 34 -540 L 0 -560 L -34 -540 L -25 -578 L -54 -602 L -16 -605 Z" fill="#FFD43B" {...st} />
  </g>
);

export const WallCalendar: React.FC<{x: number; y: number; s?: number; month: string; day?: string; icons?: boolean; holly?: boolean}> = ({x, y, s = 1, month, day, icons, holly}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-10} width={220} height={250} rx={10} fill="#fff" {...st} />
    <rect x={-110} y={-10} width={220} height={62} rx={10} fill="#D94848" {...st} />
    <circle cx={-60} cy={-10} r={9} fill="#9AA" stroke={OL} strokeWidth={3} />
    <circle cx={60} cy={-10} r={9} fill="#9AA" stroke={OL} strokeWidth={3} />
    <text x={0} y={34} fontSize={month.length > 9 ? 26 : 32} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito">{month}</text>
    {day ? (
      <text x={0} y={190} fontSize={130} fontWeight={900} textAnchor="middle" fill="#2B2B2B" fontFamily="Nunito">{day}</text>
    ) : (
      <g>
        {Array.from({length: 35}).map((_, i) => (
          <rect key={i} x={-95 + (i % 7) * 27} y={66 + Math.floor(i / 7) * 33} width={22} height={27} rx={3} fill={i === 24 && icons ? '#FFE3E3' : '#F1F3F5'} />
        ))}
        {icons && <g transform="translate(-6 228)">
          <path d="M -10 -22 L -2 -40 L 6 -22 Z" fill={C.green} />
          <rect x={-14} y={-22} width={12} height={8} fill="#F5A3B5" />
        </g>}
      </g>
    )}
    {holly && <g transform="translate(80 210)">
      <ellipse cx={-16} cy={0} rx={22} ry={11} fill={C.green} transform="rotate(-25 -16 0)" stroke={OL} strokeWidth={3} />
      <ellipse cx={16} cy={0} rx={22} ry={11} fill={C.green} transform="rotate(25 16 0)" stroke={OL} strokeWidth={3} />
      <circle cx={0} cy={-6} r={8} fill="#E5484D" stroke={OL} strokeWidth={3} />
    </g>}
  </g>
);

const Plant: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <path d={`M ${x - 10} ${y - 60} q -40 -50 -10 -100 M ${x} ${y - 60} q 0 -70 30 -110 M ${x + 10} ${y - 60} q 50 -30 60 -80`} stroke="#4C9A5B" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d={`M ${x - 40} ${y - 70} L ${x + 40} ${y - 70} L ${x + 30} ${y} L ${x - 30} ${y} Z`} fill="#E07A5F" {...st} />
  </g>
);

const Door: React.FC<{x: number; y: number; open?: boolean; snow?: boolean}> = ({x, y, open, snow}) => (
  <g>
    <rect x={x - 20} y={y - 20} width={300} height={FLOOR_Y - y + 20} fill="#FFF8EE" {...st} />
    {open ? (
      <g>
        <rect x={x} y={y} width={260} height={FLOOR_Y - y} fill={snow ? '#CFE6F5' : '#BCE5FC'} />
        {snow && Array.from({length: 14}).map((_, i) => <circle key={i} cx={x + 15 + ((i * 53) % 240)} cy={y + 20 + ((i * 89) % (FLOOR_Y - y - 60))} r={6} fill="#fff" />)}
        <rect x={x} y={FLOOR_Y - 70} width={260} height={70} fill="#fff" />
        <path d={`M ${x} ${y} L ${x - 90} ${y + 40} L ${x - 90} ${FLOOR_Y + 30} L ${x} ${FLOOR_Y}`} fill="#C0503F" {...st} />
      </g>
    ) : (
      <g>
        <rect x={x} y={y} width={260} height={FLOOR_Y - y} fill="#C0503F" {...st} />
        <rect x={x + 30} y={y + 40} width={200} height={190} rx={8} fill="none" stroke="#9E3F31" strokeWidth={6} />
        <rect x={x + 30} y={y + 280} width={200} height={190} rx={8} fill="none" stroke="#9E3F31" strokeWidth={6} />
        <circle cx={x + 225} cy={y + 270} r={12} fill="#FFD43B" stroke={OL} strokeWidth={3} />
      </g>
    )}
  </g>
);

// ------------------------------------------------------------------ sets
export type SetName =
  | 'living_room_tree' | 'living_room_doorway' | 'party_room' | 'classroom' | 'kitchen_table' | 'kitchen_table_top'
  | 'backyard_summer' | 'living_room_couch' | 'phone_screen' | 'plain_wall' | 'school_hallway' | 'bedroom_night'
  | 'infographic' | 'hospital_exterior' | 'grandma_living_room' | 'endcard_navy';

export const SetArt: React.FC<{name: SetName; counter?: boolean; calendar?: 'december' | 'july' | null; tree?: boolean}> = ({name, counter, calendar, tree = true}) => {
  let body: React.ReactNode = null;
  switch (name) {
    case 'living_room_tree':
      body = (
        <g>
          <Wallpaper />
          <Garland y={70} />
          <Window x={90} y={420} w={420} h={430} scene="snow" />
          <Clock x={640} y={330} />
          {calendar !== null && <WallCalendar x={640} y={470} s={0.9} month={calendar === 'july' ? 'JULY' : 'DECEMBER'} />}
          <WoodFloor />
          {tree && <ChristmasTree x={900} y={FLOOR_Y + 10} s={0.95} />}
        </g>
      );
      break;
    case 'living_room_doorway':
      body = (
        <g>
          <Wallpaper />
          <Garland y={70} />
          <Door x={110} y={420} open snow />
          <Frame x={600} y={420} w={180} h={220} fill="#FCE3C2">
            <circle cx={690} cy={510} r={40} fill={C.skinLight} stroke={OL} strokeWidth={3} />
          </Frame>
          <Clock x={880} y={350} />
          <WoodFloor />
          <rect x={80} y={FLOOR_Y - 10} width={300} height={30} rx={10} fill="#8C6B9E" opacity={0.6} />
        </g>
      );
      break;
    case 'party_room':
      body = (
        <g>
          <Wallpaper base="#F6E3D3" stripe="#F1D9C5" />
          <Bunting y={250} />
          <g transform="translate(540 470)">
            <rect x={-330} y={-50} width={660} height={100} rx={14} fill="#FF8FA3" {...st} />
            <text x={0} y={22} fontSize={62} fontWeight={900} textAnchor="middle" fill="#fff" stroke={OL} strokeWidth={6} paintOrder="stroke" fontFamily="Nunito">HAPPY BIRTHDAY</text>
          </g>
          <Window x={720} y={600} w={260} h={300} scene="snow" curtains={false} />
          <WoodFloor color="#C9A27F" />
        </g>
      );
      break;
    case 'classroom':
      body = (
        <g>
          <Wallpaper base="#F3E7D3" stripe="#EEDFC7" />
          <rect x={150} y={300} width={780} height={420} rx={12} fill="#2F5D4E" stroke="#8F6B57" strokeWidth={22} />
          <text x={540} y={540} fontSize={84} fontWeight={900} textAnchor="middle" fill="#fff" fontFamily="Nunito" opacity={0.92}>WINTER BREAK!</text>
          <path d="M 300 600 q 30 -30 60 0 M 720 600 l 14 -24 l 14 24" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} />
          <Clock x={980} y={250} />
          <WoodFloor color="#C9A27F" />
        </g>
      );
      break;
    case 'kitchen_table':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="#F2E6CF" />
          {Array.from({length: 8 * 6}).map((_, i) => <rect key={i} x={(i % 8) * 140 + 2} y={700 + Math.floor(i / 8) * 90} width={136} height={86} fill="#E7F2EE" stroke="#CFE0DA" strokeWidth={3} />)}
          <Window x={300} y={260} w={480} h={340} scene="snow" />
          <Clock x={900} y={220} />
          <WoodFloor />
        </g>
      );
      break;
    case 'kitchen_table_top':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={H} fill="#C79B74" />
          {Array.from({length: 9}).map((_, i) => <rect key={i} x={0} y={i * 230} width={W} height={6} fill="#A9805E" />)}
          {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${(i * 173) % W} ${(i * 311) % H} q 60 10 120 0`} stroke="#B58A65" strokeWidth={4} fill="none" />)}
        </g>
      );
      break;
    case 'backyard_summer':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill={C.sky} />
          <circle cx={880} cy={260} r={90} fill="#FFE066" stroke="#F5C542" strokeWidth={8} />
          {[[200, 300], [560, 210]].map(([cx, cy], i) => <g key={i} fill="#fff"><ellipse cx={cx} cy={cy} rx={110} ry={40} /><ellipse cx={cx + 50} cy={cy - 25} rx={60} ry={40} /></g>)}
          <Bunting y={420} />
          {Array.from({length: 13}).map((_, i) => <rect key={i} x={i * 85} y={860} width={60} height={300} rx={12} fill="#fff" {...st} />)}
          <rect x={0} y={950} width={W} height={26} fill="#fff" {...st} />
          <circle cx={120} cy={760} r={130} fill="#6CC070" {...st} />
          <rect x={105} y={820} width={30} height={340} fill="#8A5A3B" {...st} />
          <rect x={0} y={1120} width={W} height={H - 1120} fill="#86CF6E" />
          <rect x={0} y={1350} width={W} height={H - 1350} fill="#9ADB80" />
        </g>
      );
      break;
    case 'living_room_couch':
      body = (
        <g>
          <Wallpaper />
          <Garland y={70} />
          <Window x={620} y={330} w={340} h={380} scene="snow" />
          <Frame x={140} y={380} w={200} h={160} fill="#DDEFF7" />
          <WoodFloor />
          <g>
            <rect x={60} y={830} width={960} height={260} rx={50} fill="#5C7FBF" {...st} />
            <rect x={110} y={980} width={860} height={190} rx={30} fill="#6E90CF" {...st} />
            <rect x={30} y={930} width={120} height={260} rx={40} fill="#5C7FBF" {...st} />
            <rect x={930} y={930} width={120} height={260} rx={40} fill="#5C7FBF" {...st} />
          </g>
        </g>
      );
      break;
    case 'phone_screen':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={H} fill="#2A1F4A" />
          {Array.from({length: 30}).map((_, i) => <line key={'h' + i} x1={0} y1={i * 70} x2={W} y2={i * 70} stroke="#3A2E63" strokeWidth={3} />)}
          {Array.from({length: 17}).map((_, i) => <line key={'v' + i} x1={i * 70} y1={0} x2={i * 70} y2={H} stroke="#3A2E63" strokeWidth={3} />)}
          <circle cx={540} cy={860} r={520} fill="#fff" opacity={0.07} />
        </g>
      );
      break;
    case 'plain_wall':
      body = (
        <g>
          <Wallpaper />
          <Garland y={70} />
          <WoodFloor />
        </g>
      );
      break;
    case 'school_hallway':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="#EEF1F4" />
          <rect x={0} y={250} width={W} height={20} fill="#D3DAE2" />
          {Array.from({length: 7}).map((_, i) => (
            <g key={i}>
              <rect x={20 + i * 150} y={420} width={140} height={830} fill="#3F7BD6" {...st} />
              {[0, 1, 2].map((k) => <rect key={k} x={60 + i * 150} y={470 + k * 18} width={60} height={8} rx={4} fill="#2C5CA8" />)}
              <rect x={130 + i * 150} y={760} width={12} height={50} rx={5} fill="#D3DAE2" stroke={OL} strokeWidth={3} />
            </g>
          ))}
          <g transform="translate(540 330)">
            <rect x={-230} y={-45} width={460} height={90} rx={10} fill="#fff" {...st} />
            <text x={0} y={16} fontSize={44} fontWeight={900} textAnchor="middle" fill="#3F7BD6" fontFamily="Nunito">HAPPY HOLIDAYS</text>
          </g>
          <WoodFloor color="#C2C8CF" light="#DCE1E6" />
        </g>
      );
      break;
    case 'bedroom_night':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={FLOOR_Y} fill="#2C3768" />
          {Array.from({length: 14}).map((_, i) => <rect key={i} x={i * 80} y={0} width={40} height={FLOOR_Y} fill="#303C70" />)}
          <Window x={560} y={300} w={400} h={420} scene="night" curtains />
          <rect x={0} y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#3A3F66" />
          <rect x={0} y={FLOOR_Y} width={W} height={110} fill="#4A4F7A" />
        </g>
      );
      break;
    case 'infographic':
      body = <rect x={0} y={0} width={W} height={H} fill={C.mint} />;
      break;
    case 'hospital_exterior':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={H} fill="#BFD9EE" />
          {Array.from({length: 24}).map((_, i) => <circle key={i} cx={(i * 131) % W} cy={(i * 197) % 1200} r={6} fill="#fff" />)}
          <rect x={90} y={300} width={900} height={950} fill="#F3EEE6" {...st} />
          <rect x={300} y={380} width={480} height={100} rx={14} fill="#fff" {...st} />
          <text x={540} y={453} fontSize={70} fontWeight={900} textAnchor="middle" fill="#D94848" fontFamily="Nunito">HOSPITAL</text>
          <g transform="translate(160 390)"><rect x={0} y={20} width={90} height={30} fill="#D94848" /><rect x={30} y={-10} width={30} height={90} fill="#D94848" /></g>
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (c === 1 || c === 2) && r >= 2 ? null : (
            <rect key={`${r}${c}`} x={150 + c * 205} y={510 + r * 130} width={150} height={100} fill="#BCE5FC" stroke={OL} strokeWidth={4} />
          )))}
          <rect x={360} y={760} width={360} height={490} fill="#9FC8E8" {...st} />
          <line x1={540} y1={760} x2={540} y2={1250} stroke={OL} strokeWidth={5} />
          <rect x={0} y={1250} width={W} height={H - 1250} fill="#F7FAFC" />
          <path d={`M 90 1250 q 450 -40 900 0`} fill="#fff" stroke="#E3EAF0" strokeWidth={4} />
        </g>
      );
      break;
    case 'grandma_living_room':
      body = (
        <g>
          <Wallpaper base="#F7E4E4" floral />
          <Window x={120} y={420} w={360} h={400} scene="snow" />
          <Frame x={640} y={360} w={170} h={210} fill="#F3E0C8"><circle cx={725} cy={445} r={42} fill={C.skinLight} stroke={OL} strokeWidth={3} /><circle cx={725} cy={410} r={26} fill={C.hairGray} /></Frame>
          <Frame x={840} y={420} w={150} h={150} fill="#DDEFF7" />
          <Clock x={760} y={260} />
          <WoodFloor color="#A9806B" />
          <Plant x={980} y={FLOOR_Y} />
        </g>
      );
      break;
    case 'endcard_navy':
      body = (
        <g>
          <rect x={0} y={0} width={W} height={H} fill="#1E2346" />
          {Array.from({length: 40}).map((_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 347) % H} r={i % 3 === 0 ? 4 : 2.5} fill="#fff" opacity={0.6} />)}
        </g>
      );
      break;
  }
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
      {body}
      {counter && <Counter />}
    </svg>
  );
};
