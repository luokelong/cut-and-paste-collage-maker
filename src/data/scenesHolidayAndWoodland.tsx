import React from 'react';
import type { CollagePalette } from './collageThemes';

export interface CutoutPiece {
  id: string;
  label: string;
  /** Accurate silhouette contour in 120x150 local coordinates */
  contourPath: string;
  /** Smoother, wider beginner-friendly contour in 120x150 local coordinates */
  easyContourPath: string;
  /** Optional vertical anchor offset in scene (relative to baseline) */
  sceneYOffset?: number;
  renderArtwork: (p: CollagePalette) => React.ReactNode;
}

export interface CollageSceneDef {
  id: 'holiday-stage' | 'woodland-forest' | 'under-the-sea' | 'space-adventure';
  name: string;
  shortDesc: string;
  defaultTitle: string;
  pieces: CutoutPiece[];
  renderBackdrop: (w: number, h: number, p: CollagePalette) => React.ReactNode;
}

function renderSnowflake(cx: number, cy: number, r: number, stroke: string) {
  const d = r * 0.7;
  return (
    <g stroke={stroke} strokeWidth={1.2} strokeLinecap="round">
      <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} />
      <line x1={cx - d} y1={cy - d} x2={cx + d} y2={cy + d} />
      <line x1={cx + d} y1={cy - d} x2={cx - d} y2={cy + d} />
      <circle cx={cx} cy={cy} r={r * 0.22} fill={stroke} stroke="none" />
    </g>
  );
}

function renderFiveStar(cx: number, cy: number, outerR: number, innerR: number, fill: string, stroke: string, sw = 1) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${(cx + Math.cos(angle) * r).toFixed(1)},${(cy + Math.sin(angle) * r).toFixed(1)}`);
  }
  return (
    <polygon
      points={pts.join(' ')}
      fill={fill}
      stroke={stroke}
      strokeWidth={sw}
      strokeLinejoin="round"
    />
  );
}

/* ============================================================================
 * SCENE 1: HOLIDAY STAGE (Inspired by the reference worksheet)
 * ========================================================================== */
const HOLIDAY_PIECES: CutoutPiece[] = [
  {
    id: 'santa',
    label: 'Santa',
    // Hugs star staff on left, hat & rounded shoulders, waving mitten on right, wide fur coat & boots
    contourPath:
      'M 21 20 C 12 20 6 28 7 39 C 8 44 11 47 12 51 L 12 76 C 8 80 8 89 12 93 L 12 136 C 12 143 19 147 29 147 L 89 147 C 100 147 106 139 103 128 L 97 95 C 101 89 109 84 114 77 C 119 69 117 57 107 53 C 100 50 94 54 89 57 C 89 48 87 40 89 32 C 91 20 82 10 64 10 C 48 10 38 18 35 28 C 31 23 26 20 21 20 Z',
    easyContourPath:
      'M 21 15 C 9 16 4 28 6 48 L 6 132 C 6 144 16 149 32 149 L 88 149 C 102 149 109 140 107 124 L 103 94 C 115 86 120 71 117 57 C 113 46 102 44 95 46 C 95 24 85 8 62 8 C 44 8 36 16 21 15 Z',
    renderArtwork: (p) => (
      <g>
        {/* Star Staff on Left */}
        <rect x={19} y={42} width={4.5} height={92} rx={2} fill={p.blueLight} stroke={p.ink} strokeWidth={1.3} />
        {renderFiveStar(21.2, 37, 10, 4.8, p.goldLight, p.ink, 1.3)}
        {/* Boots */}
        <ellipse cx={45} cy={135} rx={12} ry={5.5} fill={p.hairBrown} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={74} cy={135} rx={12} ry={5.5} fill={p.hairBrown} stroke={p.ink} strokeWidth={1.3} />
        {/* Red Coat Body */}
        <path
          d="M 39 67 L 80 67 L 94 127 C 94 131 89 133 84 133 L 35 133 C 30 133 25 131 25 127 Z"
          fill={p.red}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* Left & Right Sleeves */}
        <path
          d="M 39 70 L 21 79 L 26 91 L 41 85 Z"
          fill={p.red}
          stroke={p.ink}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        <path
          d="M 79 70 L 99 63 L 103 75 L 82 84 Z"
          fill={p.red}
          stroke={p.ink}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        {/* Waving Mitten & Staff Hand */}
        <circle cx={21} cy={84} r={6} fill={p.redDark} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={104} cy={67} rx={7} ry={6} fill={p.redDark} stroke={p.ink} strokeWidth={1.3} />
        {/* White Fur Trim Center & Hem */}
        <rect x={54} y={76} width={11} height={54} rx={4} fill={p.furWhite} stroke={p.ink} strokeWidth={1.2} />
        <rect x={24} y={124} width={71} height={10} rx={5} fill={p.furWhite} stroke={p.ink} strokeWidth={1.3} />
        {/* Decorative Gold Coat Motifs */}
        <circle cx={42} cy={104} r={3.2} fill={p.gold} stroke={p.ink} strokeWidth={0.9} />
        <circle cx={77} cy={104} r={3.2} fill={p.gold} stroke={p.ink} strokeWidth={0.9} />
        <circle cx={38} cy={114} r={2.2} fill={p.goldLight} stroke={p.ink} strokeWidth={0.8} />
        <circle cx={81} cy={114} r={2.2} fill={p.goldLight} stroke={p.ink} strokeWidth={0.8} />
        {/* Head & Face */}
        <circle cx={60} cy={46} r={16} fill={p.skin} stroke={p.ink} strokeWidth={1.4} />
        {/* Fluffy Beard */}
        <path
          d="M 43 49 C 40 62 47 78 60 79 C 73 78 80 62 77 49 C 72 54 66 56 60 56 C 54 56 48 54 43 49 Z"
          fill={p.furWhite}
          stroke={p.ink}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        {/* Mustache */}
        <path
          d="M 60 51 C 54 49 48 52 46 56 C 52 58 57 56 60 54 C 63 56 68 58 74 56 C 72 52 66 49 60 51 Z"
          fill={p.white}
          stroke={p.ink}
          strokeWidth={1.1}
        />
        {/* Rosy Cheeks, Nose, Eyes */}
        <circle cx={50} cy={47} r={2.7} fill={p.pink} />
        <circle cx={70} cy={47} r={2.7} fill={p.pink} />
        <circle cx={60} cy={47} r={2.8} fill={p.skinWarm} stroke={p.ink} strokeWidth={1} />
        <circle cx={54} cy={42} r={2} fill={p.ink} />
        <circle cx={66} cy={42} r={2} fill={p.ink} />
        {/* Santa Hat */}
        <path
          d="M 42 35 C 44 21 53 16 64 17 C 75 18 81 26 80 35 Z"
          fill={p.red}
          stroke={p.ink}
          strokeWidth={1.4}
        />
        <rect x={40} y={31} width={41} height={8.5} rx={4.2} fill={p.furWhite} stroke={p.ink} strokeWidth={1.3} />
        <circle cx={79} cy={27} r={5} fill={p.furWhite} stroke={p.ink} strokeWidth={1.2} />
      </g>
    ),
  },
  {
    id: 'snow-princess',
    label: 'Snow Princess',
    contourPath:
      'M 60 11 C 46 15 31 28 30 47 C 30 56 32 63 33 70 L 12 84 C 6 89 7 100 15 104 C 19 106 23 105 27 104 L 20 127 C 18 136 25 147 41 147 L 79 147 C 95 147 102 136 100 127 L 93 104 C 97 105 101 106 105 104 C 113 100 114 89 108 84 L 87 70 C 88 63 90 56 90 47 C 89 28 74 15 60 11 Z',
    easyContourPath:
      'M 60 9 C 39 12 26 30 26 54 C 14 68 5 84 8 99 C 11 109 18 113 17 128 C 16 143 32 149 60 149 C 88 149 104 143 103 128 C 102 113 109 109 112 99 C 115 84 106 68 94 54 C 94 30 81 12 60 9 Z',
    renderArtwork: (p) => (
      <g>
        {/* Boots */}
        <ellipse cx={49} cy={135} rx={9} ry={5} fill={p.blue} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={71} cy={135} rx={9} ry={5} fill={p.blue} stroke={p.ink} strokeWidth={1.3} />
        {/* Outstretched Arms */}
        <path d="M 43 76 L 20 90 L 26 98 L 46 88 Z" fill={p.blue} stroke={p.ink} strokeWidth={1.3} strokeLinejoin="round" />
        <path d="M 77 76 L 100 90 L 94 98 L 74 88 Z" fill={p.blue} stroke={p.ink} strokeWidth={1.3} strokeLinejoin="round" />
        <circle cx={20} cy={94} r={5} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={100} cy={94} r={5} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        {/* Flared Winter Dress */}
        <path
          d="M 45 73 L 75 73 L 91 128 C 91 131 86 133 81 133 L 39 133 C 34 133 29 131 29 128 Z"
          fill={p.blue}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* White Fur Collar, Center Panel & Hem */}
        <rect x={55} y={77} width={10} height={51} rx={3} fill={p.furWhite} stroke={p.ink} strokeWidth={1.1} />
        <rect x={28} y={124} width={64} height={9} rx={4.5} fill={p.furWhite} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={60} cy={76} rx={16} ry={5} fill={p.furWhite} stroke={p.ink} strokeWidth={1.2} />
        {/* Snowflake accents on skirt */}
        <circle cx={43} cy={110} r={3} fill={p.blueLight} stroke={p.ink} strokeWidth={0.8} />
        <circle cx={77} cy={110} r={3} fill={p.blueLight} stroke={p.ink} strokeWidth={0.8} />
        {/* Kokoshnik Snowflake Crown */}
        <path
          d="M 38 50 C 37 33 48 22 60 19 C 72 22 83 33 82 50 Z"
          fill={p.blue}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <path
          d="M 43 48 C 43 37 51 28 60 26 C 69 28 77 37 77 48"
          fill="none"
          stroke={p.furWhite}
          strokeWidth={2}
        />
        <circle cx={60} cy={27} r={3} fill={p.furWhite} stroke={p.ink} strokeWidth={0.9} />
        {/* Blonde Braid */}
        <circle cx={43} cy={66} r={5} fill={p.hairBlonde} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={41} cy={74} r={4.8} fill={p.hairBlonde} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={40} cy={82} r={4.4} fill={p.hairBlonde} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={40} cy={89} r={3.5} fill={p.blueLight} stroke={p.ink} strokeWidth={1} />
        {/* Head & Hair Bangs */}
        <circle cx={60} cy={54} r={16} fill={p.skin} stroke={p.ink} strokeWidth={1.4} />
        <path
          d="M 44 51 C 46 39 55 37 60 38 C 66 37 74 40 76 51 C 70 46 65 44 60 44 C 54 44 49 46 44 51 Z"
          fill={p.hairBlonde}
          stroke={p.ink}
          strokeWidth={1.2}
        />
        {/* Face */}
        <circle cx={54} cy={54} r={2} fill={p.ink} />
        <circle cx={66} cy={54} r={2} fill={p.ink} />
        <circle cx={49} cy={58} r={2.5} fill={p.pink} />
        <circle cx={71} cy={58} r={2.5} fill={p.pink} />
        <path d="M 55 61 Q 60 66 65 61" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'bunny-kid',
    label: 'Bunny Boy',
    contourPath:
      'M 39 10 C 30 12 26 26 30 44 C 31 48 32 52 34 56 C 32 63 33 70 36 76 L 14 90 C 9 94 10 105 18 109 C 23 111 29 109 34 107 L 34 136 C 34 143 42 147 52 147 L 68 147 C 78 147 86 143 86 136 L 86 107 C 91 109 97 111 102 109 C 110 105 111 94 106 90 L 84 76 C 87 70 88 63 86 56 C 88 52 89 48 90 44 C 94 26 90 12 81 10 C 71 8 64 21 62 36 L 58 36 C 56 21 49 8 39 10 Z',
    easyContourPath:
      'M 37 8 C 24 12 22 36 26 58 C 14 71 7 88 11 103 C 15 113 26 115 29 126 L 31 138 C 33 146 45 149 60 149 C 75 149 87 146 89 138 L 91 126 C 94 115 105 113 109 103 C 113 88 106 71 94 58 C 98 36 96 12 83 8 C 72 6 66 20 60 25 C 54 20 48 6 37 8 Z',
    renderArtwork: (p) => (
      <g>
        {/* Bunny Ears */}
        <ellipse cx={45} cy={35} rx={8} ry={18} transform="rotate(-12 45 35)" fill={p.furWhite} stroke={p.ink} strokeWidth={1.4} />
        <ellipse cx={45} cy={36} rx={4} ry={11} transform="rotate(-12 45 36)" fill={p.pink} stroke={p.ink} strokeWidth={0.9} />
        <ellipse cx={75} cy={35} rx={8} ry={18} transform="rotate(12 75 35)" fill={p.furWhite} stroke={p.ink} strokeWidth={1.4} />
        <ellipse cx={75} cy={36} rx={4} ry={11} transform="rotate(12 75 36)" fill={p.pink} stroke={p.ink} strokeWidth={0.9} />
        {/* Shoes */}
        <ellipse cx={49} cy={135} rx={9} ry={5} fill={p.blueLight} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={71} cy={135} rx={9} ry={5} fill={p.blueLight} stroke={p.ink} strokeWidth={1.3} />
        {/* Cozy Jumpsuit Legs & Arms */}
        <path
          d="M 43 82 L 22 95 L 28 103 L 45 95 L 44 132 L 56 132 L 58 112 L 62 112 L 64 132 L 76 132 L 75 95 L 92 103 L 98 95 L 77 82 Z"
          fill={p.cream}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <ellipse cx={60} cy={101} rx={10} ry={12} fill={p.white} stroke={p.ink} strokeWidth={1} />
        {/* Hands */}
        <circle cx={23} cy={99} r={4.8} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={97} cy={99} r={4.8} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        {/* Bunny Hood & Face */}
        <circle cx={60} cy={62} r={19} fill={p.furWhite} stroke={p.ink} strokeWidth={1.4} />
        <circle cx={60} cy={64} r={14} fill={p.skin} stroke={p.ink} strokeWidth={1.3} />
        {/* Hair Tuft */}
        <path d="M 48 58 C 51 50 69 50 72 58 C 66 55 54 55 48 58 Z" fill={p.hairBrown} stroke={p.ink} strokeWidth={1.1} />
        {/* Face */}
        <circle cx={55} cy={64} r={2} fill={p.ink} />
        <circle cx={65} cy={64} r={2} fill={p.ink} />
        <circle cx={50} cy={67} r={2.3} fill={p.pink} />
        <circle cx={70} cy={67} r={2.3} fill={p.pink} />
        <path d="M 55 70 Q 60 75 65 70" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
        {/* Blue Bow Tie */}
        <polygon points="60,82 51,77 51,87" fill={p.blue} stroke={p.ink} strokeWidth={1.1} strokeLinejoin="round" />
        <polygon points="60,82 69,77 69,87" fill={p.blue} stroke={p.ink} strokeWidth={1.1} strokeLinejoin="round" />
        <circle cx={60} cy={82} r={2.5} fill={p.blueLight} stroke={p.ink} strokeWidth={1} />
      </g>
    ),
  },
  {
    id: 'star-child',
    label: 'Star Girl',
    contourPath:
      'M 60 11 C 53 11 49 18 45 24 C 39 27 38 35 41 42 C 32 45 27 54 29 64 L 15 68 C 8 71 8 83 15 89 L 29 101 L 25 117 C 24 126 32 132 40 131 L 40 138 C 40 144 46 147 54 147 L 66 147 C 74 147 80 144 80 138 L 80 131 C 88 132 96 126 95 117 L 91 101 L 105 89 C 112 83 112 71 105 68 L 91 64 C 93 54 88 45 79 42 C 82 35 81 27 75 24 C 71 18 67 11 60 11 Z',
    easyContourPath:
      'M 60 9 C 43 11 32 26 28 46 C 14 55 6 70 9 86 C 12 99 20 108 22 124 C 24 140 39 149 60 149 C 81 149 96 140 98 124 C 100 108 108 99 111 86 C 114 70 106 55 92 46 C 88 26 77 11 60 9 Z',
    renderArtwork: (p) => (
      <g>
        {/* Legs & Shoes */}
        <rect x={49} y={114} width={6} height={18} rx={2.5} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        <rect x={65} y={114} width={6} height={18} rx={2.5} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        <ellipse cx={51} cy={135} rx={8} ry={4.5} fill={p.gold} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={69} cy={135} rx={8} ry={4.5} fill={p.gold} stroke={p.ink} strokeWidth={1.3} />
        {/* Pleated Skirt under Star */}
        <polygon points="44,104 76,104 82,120 38,120" fill={p.goldLight} stroke={p.ink} strokeWidth={1.2} strokeLinejoin="round" />
        {/* Fluffy Brown Hair behind head */}
        <circle cx={43} cy={57} r={8.5} fill={p.hairBrown} stroke={p.ink} strokeWidth={1.3} />
        <circle cx={77} cy={57} r={8.5} fill={p.hairBrown} stroke={p.ink} strokeWidth={1.3} />
        {/* Giant 5-Point Star Costume */}
        {renderFiveStar(60, 91, 38, 19, p.gold, p.ink, 1.5)}
        {renderFiveStar(60, 91, 21, 10, p.goldLight, p.ink, 1)}
        {/* Little Hands peeking out */}
        <circle cx={22} cy={78} r={4.5} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={98} cy={78} r={4.5} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        {/* Mini Star Crown */}
        {renderFiveStar(60, 28, 10.5, 5, p.goldLight, p.ink, 1.3)}
        {/* Head */}
        <circle cx={60} cy={54} r={15} fill={p.skin} stroke={p.ink} strokeWidth={1.4} />
        <path
          d="M 45 50 C 48 39 72 39 75 50 C 69 45 64 44 60 44 C 55 44 50 46 45 50 Z"
          fill={p.hairBrown}
          stroke={p.ink}
          strokeWidth={1.2}
        />
        {/* Face */}
        <circle cx={54} cy={54} r={2} fill={p.ink} />
        <circle cx={66} cy={54} r={2} fill={p.ink} />
        <circle cx={49} cy={58} r={2.5} fill={p.pink} />
        <circle cx={71} cy={58} r={2.5} fill={p.pink} />
        <path d="M 55 61 Q 60 66 65 61" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'music-teacher',
    label: 'Music Teacher',
    contourPath:
      'M 55 9 C 39 9 25 22 25 38 C 25 46 29 53 34 58 L 12 78 C 6 84 9 95 18 96 C 23 97 27 94 31 91 L 19 124 C 17 134 25 140 37 140 L 40 146 L 76 146 L 79 140 C 91 140 98 133 95 123 L 83 80 L 96 67 C 108 67 116 58 116 47 C 116 34 106 25 94 27 C 89 28 85 31 83 34 C 84 20 71 9 55 9 Z',
    easyContourPath:
      'M 54 7 C 33 9 21 26 22 48 C 12 62 5 78 8 94 C 11 104 19 106 16 125 C 14 141 31 149 57 149 C 84 149 100 141 98 123 C 95 105 91 93 97 76 C 111 72 118 60 118 46 C 118 30 105 20 89 23 C 82 12 70 6 54 7 Z',
    renderArtwork: (p) => (
      <g>
        {/* Legs & Shoes */}
        <rect x={47} y={118} width={5.5} height={15} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        <rect x={63} y={118} width={5.5} height={15} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        <ellipse cx={49} cy={136} rx={8} ry={4.5} fill={p.purple} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={66} cy={136} rx={8} ry={4.5} fill={p.purple} stroke={p.ink} strokeWidth={1.3} />
        {/* Wavy Hair Back */}
        <circle cx={42} cy={37} r={11} fill={p.hairBrown} stroke={p.ink} strokeWidth={1.3} />
        <circle cx={68} cy={35} r={11} fill={p.hairBrown} stroke={p.ink} strokeWidth={1.3} />
        <circle cx={55} cy={27} r={12} fill={p.hairBrown} stroke={p.ink} strokeWidth={1.3} />
        {/* Left Outstretched Arm */}
        <path d="M 45 64 L 21 82 L 26 88 L 48 74 Z" fill={p.skin} stroke={p.ink} strokeWidth={1.2} strokeLinejoin="round" />
        <circle cx={20} cy={85} r={4.5} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        {/* Right Raised Arm Holding Tambourine */}
        <path d="M 67 64 L 88 51 L 92 58 L 71 73 Z" fill={p.skin} stroke={p.ink} strokeWidth={1.2} strokeLinejoin="round" />
        {/* Tambourine */}
        <circle cx={96} cy={47} r={11.5} fill={p.cream} stroke={p.hairBrown} strokeWidth={3} />
        <circle cx={96} cy={47} r={11.5} fill="none" stroke={p.ink} strokeWidth={1.2} />
        <circle cx={96} cy={36} r={2} fill={p.gold} stroke={p.ink} strokeWidth={0.8} />
        <circle cx={106} cy={47} r={2} fill={p.gold} stroke={p.ink} strokeWidth={0.8} />
        <circle cx={96} cy={58} r={2} fill={p.gold} stroke={p.ink} strokeWidth={0.8} />
        <circle cx={86} cy={52} r={4.5} fill={p.skin} stroke={p.ink} strokeWidth={1.2} />
        {/* Festive Purple Dress */}
        <path
          d="M 46 61 L 68 61 L 70 81 L 87 126 C 87 129 81 131 75 131 L 39 131 C 33 131 27 129 27 126 L 44 81 Z"
          fill={p.purple}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* Waist Ribbon */}
        <rect x={44} y={78} width={26} height={6} rx={2.5} fill={p.purpleLight} stroke={p.ink} strokeWidth={1.1} />
        {/* Subtle Skirt Pleat Lines */}
        <line x1={52} y1={85} x2={46} y2={129} stroke={p.ink} strokeWidth={0.8} />
        <line x1={62} y1={85} x2={68} y2={129} stroke={p.ink} strokeWidth={0.8} />
        {/* Head & Face */}
        <circle cx={56} cy={42} r={15} fill={p.skin} stroke={p.ink} strokeWidth={1.4} />
        <path
          d="M 41 39 C 43 26 68 26 71 39 C 65 34 55 34 41 39 Z"
          fill={p.hairBrown}
          stroke={p.ink}
          strokeWidth={1.2}
        />
        <circle cx={51} cy={42} r={2} fill={p.ink} />
        <circle cx={61} cy={42} r={2} fill={p.ink} />
        <circle cx={46} cy={46} r={2.4} fill={p.pink} />
        <circle cx={66} cy={46} r={2.4} fill={p.pink} />
        <path d="M 52 49 Q 56 53 61 49" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
      </g>
    ),
  },
];

export const HOLIDAY_STAGE_SCENE: CollageSceneDef = {
  id: 'holiday-stage',
  name: 'Holiday Stage',
  shortDesc: 'Festive tree, curtains & 5 stage characters',
  defaultTitle: 'Cut and Paste Along the Outlines',
  pieces: HOLIDAY_PIECES,
  renderBackdrop: (w, h, p) => {
    const floorY = h * 0.68;
    const cx = w / 2;
    const treeBaseY = floorY + 8;
    return (
      <g>
        {/* Wall Background */}
        <rect x={0} y={0} width={w} height={floorY} fill={p.stageWall} />
        {/* Subtle Vertical Wall Drapery Stripes */}
        {Array.from({ length: 11 }, (_, i) => {
          const sx = (w / 11) * i;
          return (
            <rect
              key={i}
              x={sx}
              y={0}
              width={w / 22}
              height={floorY}
              fill={p.stageWallBand}
            />
          );
        })}

        {/* Distant Snowy Castle Silhouette on Left Backstage */}
        <g fill={p.white} stroke={p.ink} strokeWidth={p.isInkSaver ? 0.9 : 0.7}>
          <rect x={w * 0.21} y={floorY - 56} width={22} height={56} />
          <polygon points={`${w * 0.21 - 3},${floorY - 56} ${w * 0.21 + 11},${floorY - 76} ${w * 0.21 + 25},${floorY - 56}`} />
          <rect x={w * 0.25} y={floorY - 40} width={28} height={40} />
          <polygon points={`${w * 0.25 - 2},${floorY - 40} ${w * 0.25 + 14},${floorY - 58} ${w * 0.25 + 30},${floorY - 40}`} />
        </g>

        {/* Left & Right Stage Curtains */}
        <path
          d={`M 0 0 L ${w * 0.19} 0 C ${w * 0.17} ${floorY * 0.45} ${w * 0.11} ${floorY * 0.62} ${w * 0.04} ${floorY * 0.72} L ${w * 0.12} ${floorY} L 0 ${floorY} Z`}
          fill={p.stageCurtain}
          stroke={p.ink}
          strokeWidth={1.1}
        />
        <path
          d={`M 0 0 L ${w * 0.1} 0 C ${w * 0.09} ${floorY * 0.42} ${w * 0.05} ${floorY * 0.6} 0 ${floorY * 0.74} Z`}
          fill={p.stageCurtainDark}
        />
        <path
          d={`M ${w} 0 L ${w * 0.81} 0 C ${w * 0.83} ${floorY * 0.45} ${w * 0.89} ${floorY * 0.62} ${w * 0.96} ${floorY * 0.72} L ${w * 0.88} ${floorY} L ${w} ${floorY} Z`}
          fill={p.stageCurtain}
          stroke={p.ink}
          strokeWidth={1.1}
        />
        <path
          d={`M ${w} 0 L ${w * 0.9} 0 C ${w * 0.91} ${floorY * 0.42} ${w * 0.95} ${floorY * 0.6} ${w} ${floorY * 0.74} Z`}
          fill={p.stageCurtainDark}
        />

        {/* String Lights Garland across Top */}
        <path
          d={`M 0 10 Q ${w * 0.25} 30 ${cx} 12 Q ${w * 0.75} 30 ${w} 10`}
          fill="none"
          stroke={p.ink}
          strokeWidth={1.1}
        />
        {Array.from({ length: 13 }, (_, i) => {
          const t = (i + 0.5) / 13;
          const lx = w * t;
          const sag = Math.sin(t * Math.PI * 2) * 8;
          const ly = 14 + Math.abs(sag) + 3;
          return (
            <circle
              key={i}
              cx={lx}
              cy={ly}
              r={3.5}
              fill={p.goldLight}
              stroke={p.ink}
              strokeWidth={0.9}
            />
          );
        })}

        {/* Hanging Snowflakes */}
        <line x1={w * 0.24} y1={0} x2={w * 0.24} y2={38} stroke={p.ink} strokeWidth={0.7} />
        {renderSnowflake(w * 0.24, 46, 9, p.isInkSaver ? p.ink : p.white)}
        <line x1={w * 0.74} y1={0} x2={w * 0.74} y2={42} stroke={p.ink} strokeWidth={0.7} />
        {renderSnowflake(w * 0.74, 51, 10, p.isInkSaver ? p.ink : p.white)}
        <line x1={w * 0.65} y1={0} x2={w * 0.65} y2={32} stroke={p.ink} strokeWidth={0.7} />
        {renderFiveStar(w * 0.65, 40, 6.5, 3, p.goldLight, p.ink, 0.9)}
        <line x1={w * 0.34} y1={0} x2={w * 0.34} y2={30} stroke={p.ink} strokeWidth={0.7} />
        {renderFiveStar(w * 0.34, 37, 6, 2.8, p.goldLight, p.ink, 0.9)}

        {/* Wooden Stage Floor */}
        <rect x={0} y={floorY} width={w} height={h - floorY} fill={p.stageFloor} />
        <line x1={0} y1={floorY} x2={w} y2={floorY} stroke={p.ink} strokeWidth={1.1} />
        {/* Floor Plank Perspective Lines */}
        {[-0.4, -0.22, -0.08, 0.08, 0.22, 0.4].map((offset, idx) => (
          <line
            key={idx}
            x1={cx + w * offset * 0.85}
            y1={floorY}
            x2={cx + w * offset * 1.3}
            y2={h}
            stroke={p.stageFloorLine}
            strokeWidth={1}
          />
        ))}
        <line x1={0} y1={floorY + (h - floorY) * 0.38} x2={w} y2={floorY + (h - floorY) * 0.38} stroke={p.stageFloorLine} strokeWidth={0.9} />
        <line x1={0} y1={floorY + (h - floorY) * 0.72} x2={w} y2={floorY + (h - floorY) * 0.72} stroke={p.stageFloorLine} strokeWidth={0.9} />

        {/* Center Decorated Christmas Tree */}
        <rect x={cx - 10} y={treeBaseY - 22} width={20} height={24} fill={p.treeTrunk} stroke={p.ink} strokeWidth={1.1} />
        <polygon
          points={`${cx},${treeBaseY - 120} ${cx - 64},${treeBaseY - 22} ${cx + 64},${treeBaseY - 22}`}
          fill={p.treeGreen}
          stroke={p.ink}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
        <polygon
          points={`${cx},${treeBaseY - 148} ${cx - 50},${treeBaseY - 62} ${cx + 50},${treeBaseY - 62}`}
          fill={p.treeGreenLight}
          stroke={p.ink}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
        <polygon
          points={`${cx},${treeBaseY - 172} ${cx - 34},${treeBaseY - 104} ${cx + 34},${treeBaseY - 104}`}
          fill={p.treeGreen}
          stroke={p.ink}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
        {/* Tree Ornaments */}
        {[
          [-14, -120, p.red],
          [12, -116, p.gold],
          [-26, -80, p.gold],
          [0, -88, p.red],
          [24, -76, p.blueLight],
          [-38, -42, p.red],
          [-10, -48, p.goldLight],
          [18, -44, p.red],
          [40, -38, p.gold],
        ].map(([dx, dy, fill], idx) => (
          <circle
            key={idx}
            cx={cx + (dx as number)}
            cy={treeBaseY + (dy as number)}
            r={4.8}
            fill={fill as string}
            stroke={p.ink}
            strokeWidth={0.9}
          />
        ))}
        {/* Tree Star Topper */}
        {renderFiveStar(cx, treeBaseY - 176, 13, 5.8, p.goldLight, p.ink, 1.2)}
      </g>
    );
  },
};

/* ============================================================================
 * SCENE 2: WOODLAND FOREST
 * ========================================================================== */
const WOODLAND_PIECES: CutoutPiece[] = [
  {
    id: 'fox',
    label: 'Red Fox',
    contourPath:
      'M 36 14 C 29 15 26 28 29 44 C 26 53 28 65 34 73 C 23 73 12 78 9 93 C 6 113 17 134 36 142 L 85 142 C 94 142 98 134 95 123 L 88 85 C 86 78 83 74 81 71 C 88 64 90 53 87 44 C 90 28 87 15 80 14 C 72 13 66 23 63 29 L 53 29 C 50 23 44 13 36 14 Z',
    easyContourPath:
      'M 35 11 C 22 15 20 42 23 62 C 10 70 4 86 6 107 C 9 130 25 145 53 145 L 85 145 C 98 145 103 134 99 116 L 93 66 C 95 40 93 15 81 11 C 70 9 64 22 58 23 C 52 22 46 9 35 11 Z',
    renderArtwork: (p) => (
      <g>
        {/* Fluffy Tail */}
        <path
          d="M 44 126 C 22 128 14 112 17 92 C 20 79 30 82 32 94 C 34 105 41 111 49 114 Z"
          fill={p.foxOrange}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <path
          d="M 17 92 C 19 83 26 82 29 88 C 25 93 22 96 17 98 Z"
          fill={p.furWhite}
          stroke={p.ink}
          strokeWidth={1.1}
        />
        {/* Sitting Fox Body */}
        <path
          d="M 44 74 C 37 92 36 116 42 132 L 84 132 C 88 116 83 90 73 74 Z"
          fill={p.foxOrange}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <ellipse cx={60} cy={104} rx={12} ry={18} fill={p.furWhite} stroke={p.ink} strokeWidth={1.1} />
        {/* Paws */}
        <ellipse cx={50} cy={132} rx={7} ry={4.5} fill={p.ink} />
        <ellipse cx={72} cy={132} rx={7} ry={4.5} fill={p.ink} />
        {/* Pointy Ears */}
        <polygon points="36,46 37,22 52,38" fill={p.foxOrange} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        <polygon points="40,42 40,29 48,38" fill={p.furWhite} stroke={p.ink} strokeWidth={0.9} />
        <polygon points="80,46 79,22 64,38" fill={p.foxOrange} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        <polygon points="76,42 76,29 68,38" fill={p.furWhite} stroke={p.ink} strokeWidth={0.9} />
        {/* Fox Head */}
        <path
          d="M 35 55 C 35 41 46 35 58 35 C 70 35 81 41 81 55 C 81 66 68 74 58 75 C 48 74 35 66 35 55 Z"
          fill={p.foxOrange}
          stroke={p.ink}
          strokeWidth={1.4}
        />
        {/* White Cheek Fur */}
        <path
          d="M 36 57 C 44 58 50 63 58 74 C 46 73 37 66 36 57 Z"
          fill={p.furWhite}
          stroke={p.ink}
          strokeWidth={1.1}
        />
        <path
          d="M 80 57 C 72 58 66 63 58 74 C 70 73 79 66 80 57 Z"
          fill={p.furWhite}
          stroke={p.ink}
          strokeWidth={1.1}
        />
        {/* Eyes & Nose */}
        <circle cx={49} cy={53} r={2.3} fill={p.ink} />
        <circle cx={67} cy={53} r={2.3} fill={p.ink} />
        <circle cx={58} cy={66} r={3.5} fill={p.ink} />
      </g>
    ),
  },
  {
    id: 'bear',
    label: 'Brown Bear',
    contourPath:
      'M 36 15 C 26 16 21 26 24 37 C 21 46 23 58 28 66 C 16 76 13 94 16 113 C 19 131 30 144 47 144 L 73 144 C 90 144 101 131 104 113 C 107 94 104 76 92 66 C 97 58 99 46 96 37 C 99 26 94 16 84 15 C 76 14 70 18 67 22 C 62 20 58 20 53 22 C 50 18 44 14 36 15 Z',
    easyContourPath:
      'M 60 12 C 30 12 16 32 18 56 C 10 76 10 108 20 129 C 29 144 43 147 60 147 C 77 147 91 144 100 129 C 110 108 110 76 102 56 C 104 32 90 12 60 12 Z',
    renderArtwork: (p) => (
      <g>
        {/* Round Ears */}
        <circle cx={38} cy={31} r={9} fill={p.bearBrown} stroke={p.ink} strokeWidth={1.4} />
        <circle cx={38} cy={31} r={4.5} fill={p.bearLight} stroke={p.ink} strokeWidth={0.9} />
        <circle cx={82} cy={31} r={9} fill={p.bearBrown} stroke={p.ink} strokeWidth={1.4} />
        <circle cx={82} cy={31} r={4.5} fill={p.bearLight} stroke={p.ink} strokeWidth={0.9} />
        {/* Cozy Sitting Body */}
        <ellipse cx={60} cy={100} rx={32} ry={35} fill={p.bearBrown} stroke={p.ink} strokeWidth={1.4} />
        <ellipse cx={60} cy={102} rx={19} ry={22} fill={p.bearLight} stroke={p.ink} strokeWidth={1.1} />
        {/* Arms */}
        <ellipse cx={33} cy={92} rx={9} ry={15} transform="rotate(18 33 92)" fill={p.bearBrown} stroke={p.ink} strokeWidth={1.4} />
        <ellipse cx={87} cy={92} rx={9} ry={15} transform="rotate(-18 87 92)" fill={p.bearBrown} stroke={p.ink} strokeWidth={1.4} />
        {/* Feet Pads */}
        <ellipse cx={41} cy={127} rx={11} ry={8.5} fill={p.bearBrown} stroke={p.ink} strokeWidth={1.4} />
        <ellipse cx={41} cy={127} rx={6} ry={4.5} fill={p.bearLight} />
        <ellipse cx={79} cy={127} rx={11} ry={8.5} fill={p.bearBrown} stroke={p.ink} strokeWidth={1.4} />
        <ellipse cx={79} cy={127} rx={6} ry={4.5} fill={p.bearLight} />
        {/* Head */}
        <circle cx={60} cy={51} r={23} fill={p.bearBrown} stroke={p.ink} strokeWidth={1.4} />
        <ellipse cx={60} cy={57} rx={11} ry={8.5} fill={p.bearLight} stroke={p.ink} strokeWidth={1.1} />
        <ellipse cx={60} cy={54} rx={4.5} ry={3.2} fill={p.ink} />
        <path d="M 55 60 Q 60 64 65 60" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
        <circle cx={50} cy={46} r={2.3} fill={p.ink} />
        <circle cx={70} cy={46} r={2.3} fill={p.ink} />
      </g>
    ),
  },
  {
    id: 'owl',
    label: 'Woodland Owl',
    contourPath:
      'M 33 15 C 26 18 25 31 28 43 C 16 56 12 75 16 98 C 20 116 30 130 40 137 L 38 144 L 82 144 L 80 137 C 90 130 100 116 104 98 C 108 75 104 56 92 43 C 95 31 94 18 87 15 C 79 14 72 21 68 26 L 52 26 C 48 21 41 14 33 15 Z',
    easyContourPath:
      'M 60 12 C 28 12 12 40 12 79 C 12 118 29 146 60 146 C 91 146 108 118 108 79 C 108 40 92 12 60 12 Z',
    renderArtwork: (p) => (
      <g>
        {/* Feet */}
        <path d="M 46 127 L 42 135 M 49 127 L 49 136 M 52 127 L 55 135" stroke={p.gold} strokeWidth={2.6} strokeLinecap="round" />
        <path d="M 68 127 L 65 135 M 71 127 L 71 136 M 74 127 L 78 135" stroke={p.gold} strokeWidth={2.6} strokeLinecap="round" />
        {/* Ear Tufts */}
        <polygon points="34,43 35,23 49,35" fill={p.owlBrown} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        <polygon points="86,43 85,23 71,35" fill={p.owlBrown} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
        {/* Owl Oval Body */}
        <ellipse cx={60} cy={82} rx={32} ry={46} fill={p.owlBrown} stroke={p.ink} strokeWidth={1.4} />
        {/* Wings */}
        <path d="M 32 66 C 19 78 19 102 33 112 C 36 100 36 80 32 66 Z" fill={p.bearBrown} stroke={p.ink} strokeWidth={1.3} />
        <path d="M 88 66 C 101 78 101 102 87 112 C 84 100 84 80 88 66 Z" fill={p.bearBrown} stroke={p.ink} strokeWidth={1.3} />
        {/* Cream Belly with Feather Scallops */}
        <ellipse cx={60} cy={96} rx={20} ry={25} fill={p.cream} stroke={p.ink} strokeWidth={1.1} />
        <path d="M 49 87 Q 53 91 57 87 M 63 87 Q 67 91 71 87 M 55 98 Q 60 103 65 98 M 48 108 Q 53 112 58 108 M 62 108 Q 67 112 72 108" fill="none" stroke={p.ink} strokeWidth={1.1} strokeLinecap="round" />
        {/* Big Expressive Owl Eyes */}
        <circle cx={48} cy={56} r={12.5} fill={p.white} stroke={p.ink} strokeWidth={1.3} />
        <circle cx={72} cy={56} r={12.5} fill={p.white} stroke={p.ink} strokeWidth={1.3} />
        <circle cx={49} cy={56} r={5.5} fill={p.ink} />
        <circle cx={71} cy={56} r={5.5} fill={p.ink} />
        <circle cx={51} cy={54} r={1.8} fill={p.white} />
        <circle cx={73} cy={54} r={1.8} fill={p.white} />
        {/* Beak */}
        <polygon points="55,63 65,63 60,73" fill={p.gold} stroke={p.ink} strokeWidth={1.2} strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'fawn',
    label: 'Forest Fawn',
    contourPath:
      'M 39 11 C 29 12 24 24 30 37 C 29 44 31 53 36 59 L 36 72 C 25 76 19 86 20 100 L 23 136 C 24 143 30 146 39 146 L 89 146 C 98 146 102 139 102 131 L 102 101 C 109 97 112 87 105 80 C 99 74 88 71 74 71 L 72 58 C 77 52 79 44 77 37 C 83 24 78 12 68 11 C 60 10 56 18 54 24 C 52 18 47 10 39 11 Z',
    easyContourPath:
      'M 54 9 C 32 9 23 26 26 52 C 16 70 15 96 19 128 C 21 143 32 148 59 148 L 88 148 C 103 148 111 136 111 110 C 111 82 102 68 83 64 C 86 34 78 9 54 9 Z',
    renderArtwork: (p) => (
      <g>
        {/* Little White Tail */}
        <ellipse cx={97} cy={88} rx={6} ry={4.5} transform="rotate(-25 97 88)" fill={p.furWhite} stroke={p.ink} strokeWidth={1.2} />
        {/* Slender Legs */}
        <rect x={34} y={102} width={7} height={33} rx={3} fill={p.deerTan} stroke={p.ink} strokeWidth={1.3} />
        <rect x={47} y={104} width={7} height={31} rx={3} fill={p.deerTan} stroke={p.ink} strokeWidth={1.3} />
        <rect x={72} y={104} width={7} height={31} rx={3} fill={p.deerTan} stroke={p.ink} strokeWidth={1.3} />
        <rect x={85} y={102} width={7} height={33} rx={3} fill={p.deerTan} stroke={p.ink} strokeWidth={1.3} />
        {/* Hooves */}
        <rect x={34} y={130} width={7} height={6} rx={2} fill={p.ink} />
        <rect x={47} y={130} width={7} height={6} rx={2} fill={p.ink} />
        <rect x={72} y={130} width={7} height={6} rx={2} fill={p.ink} />
        <rect x={85} y={130} width={7} height={6} rx={2} fill={p.ink} />
        {/* Body */}
        <ellipse cx={63} cy={94} rx={32} ry={17} fill={p.deerTan} stroke={p.ink} strokeWidth={1.4} />
        {/* Fawn White Spots */}
        <circle cx={60} cy={88} r={3} fill={p.furWhite} />
        <circle cx={71} cy={85} r={2.6} fill={p.furWhite} />
        <circle cx={80} cy={91} r={3} fill={p.furWhite} />
        <circle cx={69} cy={94} r={2.2} fill={p.furWhite} />
        {/* Neck */}
        <rect x={44} y={53} width={17} height={34} rx={7} fill={p.deerTan} stroke={p.ink} strokeWidth={1.4} />
        {/* Tall Ears */}
        <ellipse cx={41} cy={29} rx={6.5} ry={12} transform="rotate(-24 41 29)" fill={p.deerTan} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={41} cy={30} rx={3.2} ry={7} transform="rotate(-24 41 30)" fill={p.pink} />
        <ellipse cx={66} cy={29} rx={6.5} ry={12} transform="rotate(24 66 29)" fill={p.deerTan} stroke={p.ink} strokeWidth={1.3} />
        <ellipse cx={66} cy={30} rx={3.2} ry={7} transform="rotate(24 66 30)" fill={p.pink} />
        {/* Head */}
        <ellipse cx={53} cy={45} rx={15} ry={13.5} fill={p.deerTan} stroke={p.ink} strokeWidth={1.4} />
        <ellipse cx={53} cy={50} rx={7.5} ry={5.5} fill={p.cream} />
        <circle cx={47} cy={43} r={2.1} fill={p.ink} />
        <circle cx={59} cy={43} r={2.1} fill={p.ink} />
        <ellipse cx={53} cy={49} rx={3.2} ry={2.2} fill={p.ink} />
      </g>
    ),
  },
  {
    id: 'hedgehog',
    label: 'Hedgehog',
    contourPath:
      'M 68 38 C 56 38 48 43 41 47 C 26 52 14 66 10 85 C 8 98 9 112 15 123 C 20 133 30 142 44 142 L 94 142 C 106 142 114 132 113 120 C 112 109 105 101 99 95 C 102 82 99 66 90 55 C 88 44 79 38 68 38 Z',
    easyContourPath:
      'M 65 35 C 32 35 7 62 7 97 C 7 131 26 145 62 145 C 98 145 115 134 115 114 C 115 96 106 85 102 69 C 98 47 84 35 65 35 Z',
    renderArtwork: (p) => (
      <g>
        {/* Red Apple sitting on back */}
        <circle cx={68} cy={61} r={10} fill={p.red} stroke={p.ink} strokeWidth={1.3} />
        <path d="M 68 51 Q 71 45 76 47" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
        <ellipse cx={74} cy={49} rx={4.5} ry={2.4} transform="rotate(-25 74 49)" fill={p.treeGreenLight} stroke={p.ink} strokeWidth={0.9} />
        {/* Spiky Hedgehog Back */}
        <path
          d="M 22 114 L 18 98 L 26 88 L 23 75 L 36 70 L 39 58 L 52 60 L 62 52 L 73 61 L 84 62 L 88 76 L 94 88 L 88 114 Z"
          fill={p.hedgehogSpine}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* Tan Face & Belly */}
        <path
          d="M 46 128 L 88 128 C 97 128 103 121 101 115 C 97 104 86 91 72 88 C 56 85 45 99 46 128 Z"
          fill={p.bearLight}
          stroke={p.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* Little Feet */}
        <ellipse cx={42} cy={130} rx={7} ry={4} fill={p.bearBrown} stroke={p.ink} strokeWidth={1.2} />
        <ellipse cx={74} cy={130} rx={7} ry={4} fill={p.bearBrown} stroke={p.ink} strokeWidth={1.2} />
        {/* Ear, Eye, Nose & Smile */}
        <circle cx={66} cy={97} r={5} fill={p.bearLight} stroke={p.ink} strokeWidth={1.2} />
        <circle cx={82} cy={107} r={2.2} fill={p.ink} />
        <circle cx={101} cy={116} r={3.5} fill={p.ink} />
        <path d="M 86 118 Q 91 122 96 118" fill="none" stroke={p.ink} strokeWidth={1.2} strokeLinecap="round" />
      </g>
    ),
  },
];

export const WOODLAND_FOREST_SCENE: CollageSceneDef = {
  id: 'woodland-forest',
  name: 'Woodland Forest',
  shortDesc: 'Pine meadow clearing & 5 forest animals',
  defaultTitle: 'Cut and Paste the Forest Friends',
  pieces: WOODLAND_PIECES,
  renderBackdrop: (w, h, p) => {
    const horizonY = h * 0.54;
    return (
      <g>
        {/* Sky Band */}
        <rect x={0} y={0} width={w} height={horizonY} fill={p.skyTop} />
        <rect x={0} y={horizonY * 0.55} width={w} height={horizonY * 0.45} fill={p.skyMid} />

        {/* Sun */}
        <circle cx={w * 0.84} cy={36} r={18} fill={p.goldLight} stroke={p.ink} strokeWidth={1.1} />

        {/* Fluffy Clouds */}
        <g fill={p.cloudFill} stroke={p.ink} strokeWidth={1}>
          <path d={`M ${w * 0.14} 42 L ${w * 0.28} 42 C ${w * 0.31} 42 ${w * 0.31} 31 ${w * 0.26} 31 C ${w * 0.25} 22 ${w * 0.16} 22 ${w * 0.15} 32 C ${w * 0.11} 32 ${w * 0.11} 42 ${w * 0.14} 42 Z`} />
          <path d={`M ${w * 0.52} 34 L ${w * 0.64} 34 C ${w * 0.67} 34 ${w * 0.67} 25 ${w * 0.62} 25 C ${w * 0.61} 17 ${w * 0.54} 17 ${w * 0.53} 25 C ${w * 0.49} 25 ${w * 0.49} 34 ${w * 0.52} 34 Z`} />
        </g>

        {/* Distant Rolling Hills */}
        <path
          d={`M 0 ${horizonY + 14} Q ${w * 0.25} ${horizonY - 34} ${w * 0.52} ${horizonY + 4} Q ${w * 0.78} ${horizonY - 26} ${w} ${horizonY + 10} L ${w} ${h} L 0 ${h} Z`}
          fill={p.hillBack}
          stroke={p.ink}
          strokeWidth={1}
        />

        {/* Evergreen Pine Trees in Background */}
        {[
          [w * 0.08, horizonY + 16, 1.0],
          [w * 0.18, horizonY + 10, 0.82],
          [w * 0.41, horizonY + 6, 0.92],
          [w * 0.58, horizonY + 8, 0.85],
          [w * 0.78, horizonY + 12, 0.95],
          [w * 0.92, horizonY + 18, 1.05],
        ].map(([tx, ty, sc], idx) => (
          <g key={idx} transform={`translate(${tx}, ${ty}) scale(${sc})`}>
            <rect x={-5} y={-8} width={10} height={18} fill={p.treeTrunk} stroke={p.ink} strokeWidth={1} />
            <polygon points="0,-54 -24,-10 24,-10" fill={idx % 2 === 0 ? p.pineDark : p.pineMid} stroke={p.ink} strokeWidth={1.1} strokeLinejoin="round" />
            <polygon points="0,-74 -18,-34 18,-34" fill={idx % 2 === 0 ? p.pineMid : p.pineDark} stroke={p.ink} strokeWidth={1.1} strokeLinejoin="round" />
          </g>
        ))}

        {/* Mid & Front Meadow Hills */}
        <path
          d={`M 0 ${h * 0.66} Q ${w * 0.35} ${h * 0.56} ${w * 0.7} ${h * 0.66} Q ${w * 0.88} ${h * 0.71} ${w} ${h * 0.64} L ${w} ${h} L 0 ${h} Z`}
          fill={p.hillMid}
          stroke={p.ink}
          strokeWidth={1}
        />
        <path
          d={`M 0 ${h * 0.78} Q ${w * 0.5} ${h * 0.7} ${w} ${h * 0.78} L ${w} ${h} L 0 ${h} Z`}
          fill={p.hillFront}
          stroke={p.ink}
          strokeWidth={1}
        />

        {/* Winding Forest Path */}
        <path
          d={`M ${w * 0.45} ${h * 0.62} Q ${w * 0.56} ${h * 0.78} ${w * 0.38} ${h} L ${w * 0.62} ${h} Q ${w * 0.68} ${h * 0.78} ${w * 0.53} ${h * 0.62} Z`}
          fill={p.pathTan}
          stroke={p.ink}
          strokeWidth={0.9}
        />

        {/* Tiny Forest Mushrooms */}
        <g transform={`translate(${w * 0.1}, ${h * 0.9})`}>
          <rect x={-3} y={-8} width={6} height={10} rx={2} fill={p.cream} stroke={p.ink} strokeWidth={0.9} />
          <path d="M -9 -7 C -9 -16 9 -16 9 -7 Z" fill={p.red} stroke={p.ink} strokeWidth={0.9} />
          <circle cx={-3} cy={-11} r={1.4} fill={p.white} />
          <circle cx={3} cy={-10} r={1.2} fill={p.white} />
        </g>
        <g transform={`translate(${w * 0.91}, ${h * 0.91})`}>
          <rect x={-2.5} y={-7} width={5} height={9} rx={2} fill={p.cream} stroke={p.ink} strokeWidth={0.9} />
          <path d="M -8 -6 C -8 -14 8 -14 8 -6 Z" fill={p.red} stroke={p.ink} strokeWidth={0.9} />
          <circle cx={0} cy={-10} r={1.3} fill={p.white} />
        </g>
      </g>
    );
  },
};
