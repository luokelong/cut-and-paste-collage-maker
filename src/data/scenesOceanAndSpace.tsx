import React from 'react';
import type { CollagePalette } from './collageThemes';
import type { CollageSceneDef, CutoutPiece } from './scenesHolidayAndWoodland';

/* ============================================================================
 * SCENE 3: UNDER THE SEA
 * ========================================================================== */
const OCEAN_PIECES: CutoutPiece[] = [
  {
    id: 'whale',
    label: 'Friendly Whale',
    contourPath:
      'M 44 19 C 30 19 22 27 26 40 C 15 49 10 65 10 85 C 10 112 27 128 53 128 C 72 128 84 120 91 107 C 102 107 113 98 113 86 C 113 76 107 70 100 69 C 100 58 93 52 84 55 C 80 56 77 54 73 48 C 68 43 63 41 58 40 C 66 29 59 19 44 19 Z',
    easyContourPath:
      'M 44 16 C 22 19 7 46 7 83 C 7 115 26 131 58 131 C 88 131 115 112 115 83 C 115 57 98 46 79 48 C 70 26 60 15 44 16 Z',
    renderArtwork: (p) => (
      <g>
        {/* Water Spout */}
        <path d="M 43 46 Q 43 32 34 29 M 44 46 Q 45 31 53 28" fill="none" stroke={p.blueLight} strokeWidth={2.5} strokeLinecap="round" />
        <circle cx={33} cy={29} r={2.2} fill={p.blueLight} stroke={p.ink} strokeWidth={0.8} />
        <circle cx={54} cy={28} r={2.2} fill={p.blueLight} stroke={p.ink} strokeWidth={0.8} />
        {/* Tail Flukes */}
        <path
          d="M 80 94 C 89 88 94 76 88 64 C 82 70 81 79 84 85 C 92 81 101 80 104 88 C 100 97 90 100 80 98 Z"
          fill={p.whaleBlue}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* Main Whale Body */}
        <path
          d="M 19 85 C 19 59 34 48 52 48 C 70 48 80 64 84 94 C 78 111 66 118 49 118 C 30 118 19 105 19 85 Z"
          fill={p.whaleBlue}
          stroke={p.ink}
          strokeWidth={1.4}
        />
        {/* Striped Belly */}
        <path
          d="M 22 96 C 32 95 45 96 58 101 C 63 108 58 117 47 117 C 33 117 24 109 22 96 Z"
          fill={p.whaleBelly}
          stroke={p.ink}
          strokeWidth={1.1}
        />
        <line x1={32} y1={97} x2={30} y2={112} stroke={p.ink} strokeWidth={0.9} />
        <line x1={42} y1={97} x2={40} y2={116} stroke={p.ink} strokeWidth={0.9} />
        <line x1={51} y1={99} x2={49} y2={116} stroke={p.ink} strokeWidth={0.9} />
        {/* Side Fin */}
        <ellipse cx={61} cy={96} rx={10} ry={5.5} transform="rotate(24 61 96)" fill={p.whaleBlue} stroke={p.ink} strokeWidth={1.3} />
        {/* Eye & Happy Smile */}
        <circle cx={34} cy={79} r={3} fill={p.ink} />
        <circle cx={35} cy={78} r={1} fill={p.white} />
        <circle cx={40} cy={85} r={2.8} fill={p.pink} />
        <path d="M 21 91 Q 32 96 42 91" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'turtle',
    label: 'Sea Turtle',
    contourPath:
      'M 67 35 C 49 35 35 45 28 55 C 15 54 6 64 7 77 C 8 88 16 95 25 97 C 21 108 26 121 38 123 C 47 125 54 118 59 112 C 67 114 76 114 84 113 C 91 121 104 121 110 112 C 114 104 111 94 106 88 C 112 79 113 66 105 58 C 100 52 94 50 88 49 C 83 40 76 35 67 35 Z',
    easyContourPath:
      'M 60 32 C 27 32 6 53 6 79 C 6 107 27 126 60 126 C 93 126 114 107 114 79 C 114 53 93 32 60 32 Z',
    renderArtwork: (p) => (
      <g>
        {/* Back & Front Flippers */}
        <ellipse cx={42} cy={104} rx={13} ry={6.5} transform="rotate(-30 42 104)" fill={p.turtleGreen} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={93} cy={102} rx={10} ry={5.5} transform="rotate(28 93 102)" fill={p.turtleGreen} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={94} cy={67} rx={9} ry={5} transform="rotate(-24 94 67)" fill={p.turtleGreen} stroke={p.ink} strokeWidth={1.3} />
        {/* Head on Left */}
        <circle cx={27} cy={74} r={12.5} fill={p.turtleGreen} stroke={p.ink} strokeWidth={1.4} />
        <circle cx={23} cy={71} r={2.3} fill={p.ink} />
        <circle cx={24} cy={70} r={0.8} fill={p.white} />
        <path d="M 18 78 Q 24 83 31 79" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
        {/* Domed Shell */}
        <path
          d="M 35 84 C 35 55 50 44 68 44 C 86 44 98 58 98 84 C 98 94 86 98 67 98 C 48 98 35 94 35 84 Z"
          fill={p.turtleShell}
          stroke={p.ink}
          strokeWidth={1.5}
        />
        {/* Shell Rim */}
        <rect x={34} y={84} width={65} height={11} rx={5.5} fill={p.turtleGreen} stroke={p.ink} strokeWidth={1.3} />
        {/* Shell Hexagon Pattern */}
        <polygon points="67,52 77,58 77,70 67,76 57,70 57,58" fill={p.turtleGreen} stroke={p.ink} strokeWidth={1.1} />
        <line x1={57} y1={58} x2={44} y2={62} stroke={p.ink} strokeWidth={1.1} />
        <line x1={77} y1={58} x2={90} y2={62} stroke={p.ink} strokeWidth={1.1} />
        <line x1={57} y1={70} x2={43} y2={82} stroke={p.ink} strokeWidth={1.1} />
        <line x1={77} y1={70} x2={91} y2={82} stroke={p.ink} strokeWidth={1.1} />
      </g>
    ),
  },
  {
    id: 'octopus',
    label: 'Octopus',
    contourPath:
      'M 60 15 C 38 15 23 32 23 56 C 23 67 27 76 31 82 C 16 88 9 101 11 115 C 14 127 25 133 35 130 C 39 140 48 145 57 142 C 60 141 60 141 63 142 C 72 145 81 140 85 130 C 95 133 106 127 109 115 C 111 101 104 88 89 82 C 93 76 97 67 97 56 C 97 32 82 15 60 15 Z',
    easyContourPath:
      'M 60 12 C 32 12 18 34 19 64 C 9 81 6 104 13 122 C 20 138 37 146 60 146 C 83 146 100 138 107 122 C 114 104 111 81 101 64 C 102 34 88 12 60 12 Z',
    renderArtwork: (p) => (
      <g>
        {/* Curling Tentacles */}
        <path
          d="M 41 80 C 26 88 18 101 21 112 C 23 119 32 120 34 113 C 36 106 39 98 46 92"
          fill={p.octopusPurple}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <path
          d="M 79 80 C 94 88 102 101 99 112 C 97 119 88 120 86 113 C 84 106 81 98 74 92"
          fill={p.octopusPurple}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <path
          d="M 52 87 C 44 102 41 124 49 131 C 55 135 60 128 58 119 C 57 111 58 102 60 95"
          fill={p.octopusPurple}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <path
          d="M 68 87 C 76 102 79 124 71 131 C 65 135 60 128 62 119 C 63 111 62 102 60 95"
          fill={p.octopusPurple}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* Domed Head */}
        <ellipse cx={60} cy={56} rx={28} ry={31} fill={p.octopusPurple} stroke={p.ink} strokeWidth={1.5} />
        {/* Cute Head Spots */}
        <circle cx={43} cy={38} r={4} fill={p.purpleLight} />
        <circle cx={51} cy={31} r={2.8} fill={p.purpleLight} />
        <circle cx={75} cy={36} r={3.5} fill={p.purpleLight} />
        {/* Big Eyes & Smile */}
        <circle cx={49} cy={60} r={6} fill={p.white} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={71} cy={60} r={6} fill={p.white} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={50} cy={60} r={2.8} fill={p.ink} />
        <circle cx={70} cy={60} r={2.8} fill={p.ink} />
        <circle cx={41} cy={68} r={2.8} fill={p.pink} />
        <circle cx={79} cy={68} r={2.8} fill={p.pink} />
        <path d="M 53 71 Q 60 77 67 71" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'clownfish',
    label: 'Clownfish',
    contourPath:
      'M 54 32 C 38 33 27 43 19 54 C 12 61 9 70 9 79 C 9 89 14 98 24 106 C 34 115 46 121 59 120 C 71 119 81 113 88 104 L 103 113 C 110 115 114 108 114 97 L 114 60 C 114 49 110 42 103 44 L 88 53 C 81 40 69 31 54 32 Z',
    easyContourPath:
      'M 54 29 C 24 29 7 52 7 78 C 7 104 26 122 56 122 C 79 122 96 117 111 108 C 116 99 116 57 111 48 C 96 39 79 29 54 29 Z',
    renderArtwork: (p) => (
      <g>
        {/* Top & Bottom Fins */}
        <path d="M 38 52 C 42 38 66 38 72 52 Z" fill={p.fishOrange} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        <path d="M 43 102 C 47 113 64 113 68 102 Z" fill={p.fishOrange} stroke={p.ink} strokeWidth={1.3} strokeLinejoin="round" />
        {/* Tail Fin */}
        <path d="M 80 78 L 104 56 C 106 68 106 88 104 100 Z" fill={p.fishOrange} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        {/* Oval Fish Body */}
        <ellipse cx={53} cy={78} rx={34} ry={25} fill={p.fishOrange} stroke={p.ink} strokeWidth={1.5} />
        {/* Clownfish White Stripes */}
        <path d="M 43 54 C 47 70 47 86 43 102 L 53 103 C 57 86 57 70 53 53 Z" fill={p.white} stroke={p.ink} strokeWidth={1.2} />
        <path d="M 67 57 C 70 71 70 85 67 99 L 75 96 C 78 84 78 72 75 60 Z" fill={p.white} stroke={p.ink} strokeWidth={1.2} />
        {/* Side Fin */}
        <ellipse cx={52} cy={84} rx={8} ry={5} transform="rotate(-18 52 84)" fill={p.fishOrange} stroke={p.ink} strokeWidth={1.2} />
        {/* Eye & Smile */}
        <circle cx={31} cy={73} r={5} fill={p.white} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={30} cy={73} r={2.4} fill={p.ink} />
        <path d="M 21 83 Q 27 88 33 84" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'starfish',
    label: 'Starfish',
    contourPath:
      'M 60 15 C 50 15 44 30 39 44 L 16 49 C 8 52 7 64 13 72 L 28 87 L 23 114 C 21 124 31 131 41 126 L 60 116 L 79 126 C 89 131 99 124 97 114 L 92 87 L 107 72 C 113 64 112 52 104 49 L 81 44 C 76 30 70 15 60 15 Z',
    easyContourPath:
      'M 60 13 C 44 13 36 32 29 43 C 13 47 5 59 8 73 C 11 86 19 96 20 115 C 21 129 37 134 60 125 C 83 134 99 129 100 115 C 101 96 109 86 112 73 C 115 59 107 47 91 43 C 84 32 76 13 60 13 Z',
    renderArtwork: (p) => (
      <g>
        {/* Plump 5-Arm Starfish */}
        <path
          d="M 60 26 C 65 26 68 42 73 53 C 84 55 99 57 101 62 C 102 67 90 77 82 84 C 84 95 88 110 84 114 C 80 118 68 109 60 103 C 52 109 40 118 36 114 C 32 110 36 95 38 84 C 30 77 18 67 19 62 C 21 57 36 55 47 53 C 52 42 55 26 60 26 Z"
          fill={p.starCoral}
          stroke={p.ink}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        {/* Decorative Arm Dots */}
        <circle cx={60} cy={41} r={2.6} fill={p.goldLight} />
        <circle cx={85} cy={66} r={2.6} fill={p.goldLight} />
        <circle cx={35} cy={66} r={2.6} fill={p.goldLight} />
        <circle cx={75} cy={99} r={2.6} fill={p.goldLight} />
        <circle cx={45} cy={99} r={2.6} fill={p.goldLight} />
        {/* Face */}
        <circle cx={52} cy={70} r={2.6} fill={p.ink} />
        <circle cx={68} cy={70} r={2.6} fill={p.ink} />
        <circle cx={46} cy={75} r={2.5} fill={p.pink} />
        <circle cx={74} cy={75} r={2.5} fill={p.pink} />
        <path d="M 54 78 Q 60 84 66 78" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    ),
  },
];

export const UNDER_THE_SEA_SCENE: CollageSceneDef = {
  id: 'under-the-sea',
  name: 'Under the Sea',
  shortDesc: 'Coral reef, swaying kelp & 5 sea creatures',
  defaultTitle: 'Cut and Paste the Ocean Friends',
  pieces: OCEAN_PIECES,
  renderBackdrop: (w, h, p) => {
    const sandY = h * 0.78;
    return (
      <g>
        {/* Layered Ocean Depths */}
        <rect x={0} y={0} width={w} height={h * 0.36} fill={p.waterTop} />
        <rect x={0} y={h * 0.36} width={w} height={h * 0.34} fill={p.waterMid} />
        <rect x={0} y={h * 0.7} width={w} height={h * 0.3} fill={p.waterDeep} />

        {/* Sunbeams from Surface */}
        <polygon points={`${w * 0.14},0 ${w * 0.24},0 ${w * 0.12},${h * 0.75} ${w * 0.02},${h * 0.75}`} fill={p.sunbeam} opacity={0.35} />
        <polygon points={`${w * 0.48},0 ${w * 0.62},0 ${w * 0.44},${h * 0.78} ${w * 0.32},${h * 0.78}`} fill={p.sunbeam} opacity={0.3} />
        <polygon points={`${w * 0.78},0 ${w * 0.88},0 ${w * 0.74},${h * 0.72} ${w * 0.66},${h * 0.72}`} fill={p.sunbeam} opacity={0.28} />

        {/* Swaying Kelp Seaweed on Left & Right */}
        <path
          d={`M ${w * 0.05} ${h} Q ${w * 0.02} ${h * 0.72} ${w * 0.07} ${h * 0.48} Q ${w * 0.1} ${h * 0.34} ${w * 0.06} ${h * 0.22} Q ${w * 0.12} ${h * 0.36} ${w * 0.1} ${h * 0.54} Q ${w * 0.07} ${h * 0.75} ${w * 0.1} ${h} Z`}
          fill={p.kelpGreen}
          stroke={p.ink}
          strokeWidth={1}
        />
        <path
          d={`M ${w * 0.92} ${h} Q ${w * 0.89} ${h * 0.72} ${w * 0.94} ${h * 0.46} Q ${w * 0.97} ${h * 0.3} ${w * 0.92} ${h * 0.18} Q ${w * 0.99} ${h * 0.34} ${w * 0.96} ${h * 0.56} Q ${w * 0.94} ${h * 0.76} ${w * 0.97} ${h} Z`}
          fill={p.kelpGreen}
          stroke={p.ink}
          strokeWidth={1}
        />

        {/* Coral Reef Clusters */}
        <path
          d={`M ${w * 0.13} ${sandY + 12} C ${w * 0.11} ${sandY - 24} ${w * 0.16} ${sandY - 36} ${w * 0.18} ${sandY - 12} C ${w * 0.2} ${sandY - 34} ${w * 0.25} ${sandY - 26} ${w * 0.23} ${sandY + 12} Z`}
          fill={p.coralPink}
          stroke={p.ink}
          strokeWidth={1}
        />
        <path
          d={`M ${w * 0.76} ${sandY + 12} C ${w * 0.75} ${sandY - 28} ${w * 0.8} ${sandY - 34} ${w * 0.82} ${sandY - 10} C ${w * 0.85} ${sandY - 28} ${w * 0.89} ${sandY - 22} ${w * 0.87} ${sandY + 12} Z`}
          fill={p.coralOrange}
          stroke={p.ink}
          strokeWidth={1}
        />

        {/* Sandy Seabed */}
        <path
          d={`M 0 ${sandY} Q ${w * 0.28} ${sandY - 14} ${w * 0.55} ${sandY + 4} Q ${w * 0.8} ${sandY + 16} ${w} ${sandY - 6} L ${w} ${h} L 0 ${h} Z`}
          fill={p.sandFill}
          stroke={p.ink}
          strokeWidth={1}
        />
        <ellipse cx={w * 0.18} cy={h * 0.92} rx={12} ry={5} fill={p.sandDark} stroke={p.ink} strokeWidth={0.8} />
        <ellipse cx={w * 0.82} cy={h * 0.93} rx={15} ry={5.5} fill={p.sandDark} stroke={p.ink} strokeWidth={0.8} />

        {/* Rising Vector Bubbles */}
        {[
          [w * 0.12, 34, 6],
          [w * 0.15, 52, 4],
          [w * 0.34, 24, 5],
          [w * 0.66, 28, 6.5],
          [w * 0.69, 46, 3.8],
          [w * 0.88, 36, 5.5],
        ].map(([bx, by, br], idx) => (
          <circle
            key={idx}
            cx={bx}
            cy={by}
            r={br}
            fill={p.white}
            fillOpacity={0.55}
            stroke={p.ink}
            strokeWidth={0.9}
          />
        ))}
      </g>
    );
  },
};

/* ============================================================================
 * SCENE 4: SPACE ADVENTURE
 * ========================================================================== */
const SPACE_PIECES: CutoutPiece[] = [
  {
    id: 'rocket',
    label: 'Space Rocket',
    contourPath:
      'M 60 9 C 46 16 34 36 32 60 L 32 82 L 14 103 C 9 109 12 120 21 121 L 36 121 C 39 132 48 145 60 147 C 72 145 81 132 84 121 L 99 121 C 108 120 111 109 106 103 L 88 82 L 88 60 C 86 36 74 16 60 9 Z',
    easyContourPath:
      'M 60 6 C 38 15 26 44 24 76 L 11 103 C 8 118 18 129 35 131 C 41 144 50 149 60 149 C 70 149 79 144 85 131 C 102 129 112 118 109 103 L 96 76 C 94 44 82 15 60 6 Z',
    renderArtwork: (p) => (
      <g>
        {/* Exhaust Flame */}
        <path
          d="M 48 112 C 46 125 52 136 60 138 C 68 136 74 125 72 112 Z"
          fill={p.fishOrange}
          stroke={p.ink}
          strokeWidth={1.3}
        />
        <path d="M 54 112 C 53 121 56 127 60 129 C 64 127 67 121 66 112 Z" fill={p.goldLight} />
        {/* Side Fins */}
        <polygon points="41,84 22,110 43,109" fill={p.rocketRed} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        <polygon points="79,84 98,110 77,109" fill={p.rocketRed} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        {/* Rocket Body */}
        <path
          d="M 60 18 C 47 28 41 48 41 78 L 44 111 L 76 111 L 79 78 C 79 48 73 28 60 18 Z"
          fill={p.rocketBody}
          stroke={p.ink}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        {/* Nose Cone */}
        <path d="M 60 18 C 52 25 46 35 44 45 L 76 45 C 74 35 68 25 60 18 Z" fill={p.rocketRed} stroke={p.ink} strokeWidth={1.4} />
        {/* Booster Band */}
        <rect x={44} y={102} width={32} height={9} rx={2} fill={p.ufoSilver} stroke={p.ink} strokeWidth={1.2} />
        {/* Round Porthole Window */}
        <circle cx={60} cy={70} r={12.5} fill={p.ufoSilver} stroke={p.ink} strokeWidth={1.3} />
        <circle cx={60} cy={70} r={8.5} fill={p.visorBlue} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={57} cy={67} r={2.3} fill={p.white} />
      </g>
    ),
  },
  {
    id: 'astronaut',
    label: 'Astronaut',
    contourPath:
      'M 60 15 C 40 15 27 29 27 48 C 27 58 30 66 34 71 L 15 84 C 9 89 10 100 19 104 C 24 106 29 105 33 103 L 32 135 C 32 143 40 146 50 146 L 70 146 C 80 146 88 143 88 135 L 88 97 L 103 87 C 111 81 111 67 102 61 C 97 58 92 59 88 61 C 91 56 93 52 93 48 C 93 29 80 15 60 15 Z',
    easyContourPath:
      'M 60 12 C 36 12 23 29 23 53 C 13 67 7 84 12 99 C 16 109 25 111 28 126 L 30 138 C 32 146 44 149 60 149 C 76 149 88 146 90 138 L 93 111 C 107 101 114 83 111 67 C 109 56 101 52 97 48 C 97 29 84 12 60 12 Z',
    renderArtwork: (p) => (
      <g>
        {/* Backpack */}
        <rect x={37} y={71} width={46} height={34} rx={8} fill={p.ufoSilver} stroke={p.ink} strokeWidth={1.3} />
        {/* Suit Arms */}
        <path d="M 43 76 L 23 89 L 28 97 L 46 88 Z" fill={p.rocketBody} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        <path d="M 77 77 L 95 69 L 99 78 L 79 88 Z" fill={p.rocketBody} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        {/* Gloves */}
        <circle cx={23} cy={93} r={5} fill={p.rocketRed} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={97} cy={73} r={5} fill={p.rocketRed} stroke={p.ink} strokeWidth={1.2} />
        {/* Torso & Legs */}
        <path
          d="M 43 73 L 77 73 L 79 131 L 65 131 L 63 111 L 57 111 L 55 131 L 41 131 Z"
          fill={p.rocketBody}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* Chest Control Pack */}
        <rect x={50} y={82} width={20} height={14} rx={3} fill={p.ufoSilver} stroke={p.ink} strokeWidth={1.1} />
        <circle cx={55} cy={89} r={2.3} fill={p.rocketRed} />
        <circle cx={62} cy={89} r={2.3} fill={p.visorBlue} />
        {/* Boots */}
        <rect x={40} y={128} width={16} height={9} rx={4} fill={p.ufoSilver} stroke={p.ink} strokeWidth={1.3} />
        <rect x={64} y={128} width={16} height={9} rx={4} fill={p.ufoSilver} stroke={p.ink} strokeWidth={1.3} />
        {/* Helmet */}
        <circle cx={60} cy={47} r={23} fill={p.rocketBody} stroke={p.ink} strokeWidth={1.5} />
        <ellipse cx={60} cy={48} rx={16.5} ry={14.5} fill={p.visorBlue} stroke={p.ink} strokeWidth={1.3} />
        {/* Visor Glint */}
        <path d="M 49 42 Q 53 37 60 37" fill="none" stroke={p.white} strokeWidth={2.5} strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'ringed-planet',
    label: 'Ringed Planet',
    contourPath:
      'M 60 36 C 42 36 28 49 25 66 C 11 76 5 88 9 98 C 14 107 28 107 43 103 C 51 110 62 112 74 109 C 88 104 97 91 97 77 C 109 67 115 55 111 45 C 106 37 92 37 78 41 C 72 37 66 36 60 36 Z',
    easyContourPath:
      'M 60 33 C 34 33 6 65 6 91 C 6 109 32 115 63 114 C 95 113 115 76 115 51 C 115 34 88 33 60 33 Z',
    renderArtwork: (p) => (
      <g>
        {/* Back Half of Ring */}
        <ellipse
          cx={60}
          cy={73}
          rx={42}
          ry={12}
          transform="rotate(-22 60 73)"
          fill="none"
          stroke={p.planetRing}
          strokeWidth={6.5}
        />
        <ellipse
          cx={60}
          cy={73}
          rx={42}
          ry={12}
          transform="rotate(-22 60 73)"
          fill="none"
          stroke={p.ink}
          strokeWidth={1.2}
        />
        {/* Planet Sphere */}
        <circle cx={60} cy={73} r={25.5} fill={p.planetGold} stroke={p.ink} strokeWidth={1.5} />
        {/* Atmospheric Bands */}
        <path d="M 36 66 Q 60 58 84 64" fill="none" stroke={p.planetRing} strokeWidth={3.8} strokeLinecap="round" />
        <path d="M 37 82 Q 60 75 83 81" fill="none" stroke={p.goldLight} strokeWidth={3.2} strokeLinecap="round" />
        {/* Front Arc of Ring overlapping Planet */}
        <path
          d="M 21 89 C 35 96 81 78 99 57"
          fill="none"
          stroke={p.planetRing}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <path
          d="M 21 89 C 35 96 81 78 99 57"
          fill="none"
          stroke={p.ink}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
      </g>
    ),
  },
  {
    id: 'alien',
    label: 'Friendly Alien',
    contourPath:
      'M 41 11 C 32 12 28 22 33 32 L 36 37 C 28 45 26 59 31 71 L 14 82 C 9 86 11 98 20 101 C 25 103 30 102 35 100 L 35 135 C 35 143 42 146 51 146 L 69 146 C 78 146 85 143 85 135 L 85 100 C 90 102 95 103 100 101 C 109 98 111 86 106 82 L 89 71 C 94 59 92 45 84 37 L 87 32 C 92 22 88 12 79 11 C 71 10 66 19 66 28 L 54 28 C 54 19 49 10 41 11 Z',
    easyContourPath:
      'M 39 9 C 25 13 23 36 25 58 C 14 70 8 86 12 100 C 16 110 26 112 30 126 L 33 138 C 35 146 46 149 60 149 C 74 149 85 146 87 138 L 90 126 C 94 112 104 110 108 100 C 112 86 106 70 95 58 C 97 36 95 13 81 9 C 71 7 66 20 60 22 C 54 20 49 7 39 9 Z',
    renderArtwork: (p) => (
      <g>
        {/* Antennae */}
        <line x1={48} y1={42} x2={42} y2={24} stroke={p.ink} strokeWidth={2} strokeLinecap="round" />
        <circle cx={42} cy={23} r={5} fill={p.alienGreen} stroke={p.ink} strokeWidth={1.3} />
        <line x1={72} y1={42} x2={78} y2={24} stroke={p.ink} strokeWidth={2} strokeLinecap="round" />
        <circle cx={78} cy={23} r={5} fill={p.alienGreen} stroke={p.ink} strokeWidth={1.3} />
        {/* Legs & Boots */}
        <rect x={46} y={108} width={9} height={24} rx={4} fill={p.alienGreen} stroke={p.ink} strokeWidth={1.3} />
        <rect x={65} y={108} width={9} height={24} rx={4} fill={p.alienGreen} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={50} cy={134} rx={8} ry={4.5} fill={p.purple} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={70} cy={134} rx={8} ry={4.5} fill={p.purple} stroke={p.ink} strokeWidth={1.3} />
        {/* Arms */}
        <path d="M 43 79 L 22 88 L 25 95 L 45 90 Z" fill={p.alienGreen} stroke={p.ink} strokeWidth={1.3} strokeLinejoin="round" />
        <path d="M 77 79 L 98 88 L 95 95 L 75 90 Z" fill={p.alienGreen} stroke={p.ink} strokeWidth={1.3} strokeLinejoin="round" />
        {/* Space Tunic */}
        <path d="M 45 77 L 75 77 L 80 114 L 40 114 Z" fill={p.purple} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        <circle cx={60} cy={95} r={5.5} fill={p.goldLight} stroke={p.ink} strokeWidth={1} />
        {/* Alien Head */}
        <ellipse cx={60} cy={57} rx={21} ry={19} fill={p.alienGreen} stroke={p.ink} strokeWidth={1.5} />
        {/* Three Cute Eyes */}
        <circle cx={49} cy={55} r={4.5} fill={p.white} stroke={p.ink} strokeWidth={1.1} />
        <circle cx={49} cy={55} r={2} fill={p.ink} />
        <circle cx={60} cy={50} r={4.5} fill={p.white} stroke={p.ink} strokeWidth={1.1} />
        <circle cx={60} cy={50} r={2} fill={p.ink} />
        <circle cx={71} cy={55} r={4.5} fill={p.white} stroke={p.ink} strokeWidth={1.1} />
        <circle cx={71} cy={55} r={2} fill={p.ink} />
        {/* Big Smile */}
        <path d="M 52 65 Q 60 72 68 65" fill="none" stroke={p.ink} strokeWidth={1.5} strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'ufo',
    label: 'Flying Saucer',
    contourPath:
      'M 60 26 C 42 26 30 39 29 54 C 14 60 7 69 7 80 C 7 92 17 101 30 105 L 24 119 C 22 127 31 132 39 127 L 48 111 L 72 111 L 81 127 C 89 132 98 127 96 119 L 90 105 C 103 101 113 92 113 80 C 113 69 106 60 91 54 C 90 39 78 26 60 26 Z',
    easyContourPath:
      'M 60 23 C 34 23 21 42 19 55 C 9 62 5 72 5 83 C 5 100 17 110 23 125 C 27 133 43 132 60 127 C 77 132 93 133 97 125 C 103 110 115 100 115 83 C 115 72 111 62 101 55 C 99 42 86 23 60 23 Z',
    renderArtwork: (p) => (
      <g>
        {/* Landing Legs */}
        <line x1={42} y1={94} x2={34} y2={116} stroke={p.ink} strokeWidth={3} strokeLinecap="round" />
        <circle cx={34} cy={117} r={3.5} fill={p.ufoSilver} stroke={p.ink} strokeWidth={1.2} />
        <line x1={78} y1={94} x2={86} y2={116} stroke={p.ink} strokeWidth={3} strokeLinecap="round" />
        <circle cx={86} cy={117} r={3.5} fill={p.ufoSilver} stroke={p.ink} strokeWidth={1.2} />
        {/* Glass Dome */}
        <path
          d="M 38 66 C 38 44 47 36 60 36 C 73 36 82 44 82 66 Z"
          fill={p.visorBlue}
          stroke={p.ink}
          strokeWidth={1.4}
        />
        <path d="M 46 53 Q 50 43 58 42" fill="none" stroke={p.white} strokeWidth={2.4} strokeLinecap="round" />
        {/* Saucer Body */}
        <ellipse cx={60} cy={78} rx={42} ry={18} fill={p.ufoSilver} stroke={p.ink} strokeWidth={1.5} />
        <ellipse cx={60} cy={73} rx={36} ry={10} fill={p.rocketBody} stroke={p.ink} strokeWidth={1.1} />
        {/* Glowing Lights */}
        <circle cx={34} cy={80} r={4} fill={p.ufoGlow} stroke={p.ink} strokeWidth={1} />
        <circle cx={51} cy={84} r={4} fill={p.goldLight} stroke={p.ink} strokeWidth={1} />
        <circle cx={69} cy={84} r={4} fill={p.ufoGlow} stroke={p.ink} strokeWidth={1} />
        <circle cx={86} cy={80} r={4} fill={p.goldLight} stroke={p.ink} strokeWidth={1} />
      </g>
    ),
  },
];

export const SPACE_ADVENTURE_SCENE: CollageSceneDef = {
  id: 'space-adventure',
  name: 'Space Adventure',
  shortDesc: 'Starry cosmos, lunar horizon & 5 space icons',
  defaultTitle: 'Cut and Paste the Space Explorers',
  pieces: SPACE_PIECES,
  renderBackdrop: (w, h, p) => {
    const moonY = h * 0.78;
    return (
      <g>
        {/* Deep Space Background */}
        <rect x={0} y={0} width={w} height={h} fill={p.spaceDeep} />
        {/* Subtle Nebula Band */}
        <path
          d={`M 0 ${h * 0.44} Q ${w * 0.3} ${h * 0.22} ${w * 0.62} ${h * 0.42} Q ${w * 0.85} ${h * 0.54} ${w} ${h * 0.34} L ${w} ${h * 0.62} Q ${w * 0.72} ${h * 0.72} ${w * 0.42} ${h * 0.56} Q ${w * 0.16} ${h * 0.46} 0 ${h * 0.66} Z`}
          fill={p.nebulaTint}
          opacity={0.55}
        />

        {/* Crescent Moon in Upper Left */}
        <circle cx={w * 0.12} cy={38} r={17} fill={p.goldLight} stroke={p.ink} strokeWidth={1} />
        <circle cx={w * 0.12 + 7} cy={34} r={14} fill={p.spaceDeep} />

        {/* Distant Small Planet in Upper Right */}
        <circle cx={w * 0.88} cy={38} r={12} fill={p.coralOrange} stroke={p.ink} strokeWidth={1} />
        <ellipse
          cx={w * 0.88}
          cy={38}
          rx={21}
          ry={4.5}
          transform={`rotate(-16 ${(w * 0.88).toFixed(1)} 38)`}
          fill="none"
          stroke={p.goldLight}
          strokeWidth={1.6}
        />

        {/* Twinkling Stars */}
        {[
          [w * 0.25, 22, 2.5],
          [w * 0.36, 44, 2],
          [w * 0.48, 18, 3],
          [w * 0.61, 32, 2.2],
          [w * 0.72, 20, 2.8],
          [w * 0.78, 52, 2],
          [w * 0.06, 84, 2.2],
          [w * 0.94, 86, 2.5],
          [w * 0.3, 18, 1.6],
          [w * 0.55, 50, 1.8],
        ].map(([sx, sy, sr], idx) => (
          <circle
            key={idx}
            cx={sx}
            cy={sy}
            r={sr}
            fill={p.isInkSaver ? p.ink : p.goldLight}
          />
        ))}

        {/* Four-Point Sparkle Stars */}
        {[
          [w * 0.29, 34, 6],
          [w * 0.66, 26, 7],
          [w * 0.82, 24, 5.5],
        ].map(([sx, sy, r], idx) => (
          <polygon
            key={idx}
            points={`${sx},${sy - r} ${sx + r * 0.28},${sy - r * 0.28} ${sx + r},${sy} ${sx + r * 0.28},${sy + r * 0.28} ${sx},${sy + r} ${sx - r * 0.28},${sy + r * 0.28} ${sx - r},${sy} ${sx - r * 0.28},${sy - r * 0.28}`}
            fill={p.isInkSaver ? p.white : p.goldLight}
            stroke={p.ink}
            strokeWidth={0.7}
          />
        ))}

        {/* Cratered Lunar Horizon */}
        <path
          d={`M 0 ${moonY} Q ${w * 0.5} ${moonY - 26} ${w} ${moonY} L ${w} ${h} L 0 ${h} Z`}
          fill={p.moonSurface}
          stroke={p.ink}
          strokeWidth={1.1}
        />
        <ellipse cx={w * 0.16} cy={h * 0.91} rx={18} ry={6.5} fill={p.moonCrater} stroke={p.ink} strokeWidth={0.8} />
        <ellipse cx={w * 0.48} cy={h * 0.94} rx={14} ry={5} fill={p.moonCrater} stroke={p.ink} strokeWidth={0.8} />
        <ellipse cx={w * 0.82} cy={h * 0.9} rx={21} ry={7.5} fill={p.moonCrater} stroke={p.ink} strokeWidth={0.8} />
      </g>
    );
  },
};
