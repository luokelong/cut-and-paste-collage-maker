import type { ThemeId, ThemeOption } from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white coloring-friendly outlines',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1F2937]', 'bg-[#D1D5DB]'],
  },
  {
    id: 'storybook-color',
    name: 'Storybook Color',
    description: 'Vibrant picture-book flat vector illustration colors',
    isPro: true,
    swatchClasses: ['bg-[#6D4C9E]', 'bg-[#D94645]', 'bg-[#F2B84B]'],
  },
  {
    id: 'pastel-nursery',
    name: 'Pastel Nursery',
    description: 'Soft Montessori pastel tones with gentle ink lines',
    isPro: true,
    swatchClasses: ['bg-[#B8D4E3]', 'bg-[#E8B4BC]', 'bg-[#C4D9B0]'],
  },
  {
    id: 'classic-classroom',
    name: 'Classic Classroom',
    description: 'Warm ivory paper, heritage colors & serif title',
    isPro: true,
    swatchClasses: ['bg-[#FAF6EE]', 'bg-[#1E3A5F]', 'bg-[#B85042]'],
  },
];

export interface CollagePalette {
  isInkSaver: boolean;
  pageFill: string;
  titleFill: string;
  subtitleFill: string;
  mutedFill: string;
  nameLineStroke: string;
  sceneBorderStroke: string;
  dividerStroke: string;
  scissorStroke: string;
  scissorHandleFill: string;
  dashStroke: string;
  ink: string;
  white: string;
  titleFont: string;
  bodyFont: string;
  metaFont: string;

  // Holiday Stage
  stageWall: string;
  stageWallBand: string;
  stageCurtain: string;
  stageCurtainDark: string;
  stageFloor: string;
  stageFloorLine: string;
  treeGreen: string;
  treeGreenLight: string;
  treeTrunk: string;
  gold: string;
  goldLight: string;
  red: string;
  redDark: string;
  blue: string;
  blueLight: string;
  purple: string;
  purpleLight: string;
  skin: string;
  skinWarm: string;
  hairBrown: string;
  hairBlonde: string;
  cream: string;
  furWhite: string;
  pink: string;

  // Woodland Forest
  skyTop: string;
  skyMid: string;
  cloudFill: string;
  hillBack: string;
  hillMid: string;
  hillFront: string;
  pathTan: string;
  pineDark: string;
  pineMid: string;
  foxOrange: string;
  bearBrown: string;
  bearLight: string;
  owlBrown: string;
  deerTan: string;
  hedgehogSpine: string;

  // Under the Sea
  waterTop: string;
  waterMid: string;
  waterDeep: string;
  sunbeam: string;
  sandFill: string;
  sandDark: string;
  kelpGreen: string;
  coralPink: string;
  coralOrange: string;
  whaleBlue: string;
  whaleBelly: string;
  turtleGreen: string;
  turtleShell: string;
  octopusPurple: string;
  fishOrange: string;
  starCoral: string;

  // Space Adventure
  spaceDeep: string;
  spaceMid: string;
  nebulaTint: string;
  moonSurface: string;
  moonCrater: string;
  rocketBody: string;
  rocketRed: string;
  visorBlue: string;
  planetGold: string;
  planetRing: string;
  alienGreen: string;
  ufoSilver: string;
  ufoGlow: string;
}

export const COLLAGE_PALETTES: Record<ThemeId, CollagePalette> = {
  'ink-saver': {
    isInkSaver: true,
    pageFill: '#FFFFFF',
    titleFill: '#111827',
    subtitleFill: '#4B5563',
    mutedFill: '#6B7280',
    nameLineStroke: '#9CA3AF',
    sceneBorderStroke: '#1F2937',
    dividerStroke: '#374151',
    scissorStroke: '#111827',
    scissorHandleFill: '#FFFFFF',
    dashStroke: '#111827',
    ink: '#1F2937',
    white: '#FFFFFF',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',

    // Soft light-gray background layers so white silhouette cutouts remain unmistakable
    stageWall: '#F1F5F9',
    stageWallBand: '#E5E7EB',
    stageCurtain: '#D1D5DB',
    stageCurtainDark: '#BCC3CE',
    stageFloor: '#E5E7EB',
    stageFloorLine: '#CBD5E1',
    treeGreen: '#D1D5DB',
    treeGreenLight: '#E5E7EB',
    treeTrunk: '#CBD5E1',
    gold: '#FFFFFF',
    goldLight: '#F8FAFC',
    red: '#FFFFFF',
    redDark: '#F3F4F6',
    blue: '#FFFFFF',
    blueLight: '#F3F4F6',
    purple: '#FFFFFF',
    purpleLight: '#F3F4F6',
    skin: '#FFFFFF',
    skinWarm: '#FFFFFF',
    hairBrown: '#E5E7EB',
    hairBlonde: '#F3F4F6',
    cream: '#FFFFFF',
    furWhite: '#FFFFFF',
    pink: '#F3F4F6',

    skyTop: '#EDF2F7',
    skyMid: '#F4F7FA',
    cloudFill: '#FFFFFF',
    hillBack: '#DCE3EB',
    hillMid: '#E5EBF1',
    hillFront: '#D1D9E2',
    pathTan: '#EEF2F6',
    pineDark: '#C8D1DC',
    pineMid: '#D8E0E8',
    foxOrange: '#FFFFFF',
    bearBrown: '#F3F4F6',
    bearLight: '#FFFFFF',
    owlBrown: '#F3F4F6',
    deerTan: '#FFFFFF',
    hedgehogSpine: '#E5E7EB',

    waterTop: '#EDF2F7',
    waterMid: '#E2E8F0',
    waterDeep: '#D5DDE7',
    sunbeam: '#F8FAFC',
    sandFill: '#E5E7EB',
    sandDark: '#D1D5DB',
    kelpGreen: '#CBD5E1',
    coralPink: '#D8DEE6',
    coralOrange: '#E2E8F0',
    whaleBlue: '#FFFFFF',
    whaleBelly: '#F8FAFC',
    turtleGreen: '#FFFFFF',
    turtleShell: '#F3F4F6',
    octopusPurple: '#FFFFFF',
    fishOrange: '#FFFFFF',
    starCoral: '#FFFFFF',

    spaceDeep: '#D8DEE9',
    spaceMid: '#E5E9F0',
    nebulaTint: '#ECEFF4',
    moonSurface: '#CBD5E1',
    moonCrater: '#B8C4D4',
    rocketBody: '#FFFFFF',
    rocketRed: '#E5E7EB',
    visorBlue: '#E5E7EB',
    planetGold: '#FFFFFF',
    planetRing: '#F3F4F6',
    alienGreen: '#FFFFFF',
    ufoSilver: '#F3F4F6',
    ufoGlow: '#FFFFFF',
  },

  'storybook-color': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    titleFill: '#1E293B',
    subtitleFill: '#475569',
    mutedFill: '#64748B',
    nameLineStroke: '#94A3B8',
    sceneBorderStroke: '#334155',
    dividerStroke: '#334155',
    scissorStroke: '#1E293B',
    scissorHandleFill: '#EF4444',
    dashStroke: '#1E293B',
    ink: '#242938',
    white: '#FFFFFF',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',

    stageWall: '#DCD2EC',
    stageWallBand: '#EDE6F6',
    stageCurtain: '#7B529E',
    stageCurtainDark: '#5B397A',
    stageFloor: '#D89B62',
    stageFloorLine: '#B87A42',
    treeGreen: '#2F7D4A',
    treeGreenLight: '#469A61',
    treeTrunk: '#7C4D2B',
    gold: '#F2B84B',
    goldLight: '#FDE18E',
    red: '#D63D41',
    redDark: '#A8262B',
    blue: '#4B82C4',
    blueLight: '#8CB9EB',
    purple: '#8D63B6',
    purpleLight: '#B998DB',
    skin: '#FCD5B5',
    skinWarm: '#F5C29B',
    hairBrown: '#6E452C',
    hairBlonde: '#E6B655',
    cream: '#F8F2E7',
    furWhite: '#F7F9FC',
    pink: '#F29CB0',

    skyTop: '#AEE1F9',
    skyMid: '#D8F1FD',
    cloudFill: '#FFFFFF',
    hillBack: '#8AC985',
    hillMid: '#6BB46D',
    hillFront: '#539B5A',
    pathTan: '#E3C391',
    pineDark: '#2E6B47',
    pineMid: '#3E865B',
    foxOrange: '#E67335',
    bearBrown: '#8E5A38',
    bearLight: '#D5A77B',
    owlBrown: '#9C6C49',
    deerTan: '#D99E66',
    hedgehogSpine: '#6E4E3B',

    waterTop: '#72CBE3',
    waterMid: '#48A9CA',
    waterDeep: '#2C82A8',
    sunbeam: '#9AE0F0',
    sandFill: '#F0D399',
    sandDark: '#DBB774',
    kelpGreen: '#3C9E6C',
    coralPink: '#EB728C',
    coralOrange: '#F2935C',
    whaleBlue: '#3A79B8',
    whaleBelly: '#CBE4F7',
    turtleGreen: '#55A868',
    turtleShell: '#2E7047',
    octopusPurple: '#9B65BF',
    fishOrange: '#F48236',
    starCoral: '#F26B6B',

    spaceDeep: '#22284E',
    spaceMid: '#333C70',
    nebulaTint: '#484E8C',
    moonSurface: '#B9C2D6',
    moonCrater: '#93A0BA',
    rocketBody: '#F4F6FA',
    rocketRed: '#E34B4B',
    visorBlue: '#76C7EC',
    planetGold: '#F2B950',
    planetRing: '#E37C58',
    alienGreen: '#6DC468',
    ufoSilver: '#C7D1E0',
    ufoGlow: '#82E0CE',
  },

  'pastel-nursery': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    titleFill: '#334155',
    subtitleFill: '#64748B',
    mutedFill: '#7C8B9E',
    nameLineStroke: '#CBD5E1',
    sceneBorderStroke: '#64748B',
    dividerStroke: '#64748B',
    scissorStroke: '#334155',
    scissorHandleFill: '#E6A4B4',
    dashStroke: '#334155',
    ink: '#3F4A59',
    white: '#FFFFFF',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',

    stageWall: '#EDE7F3',
    stageWallBand: '#F6F2FA',
    stageCurtain: '#B89FC9',
    stageCurtainDark: '#9B80B0',
    stageFloor: '#E8CCA8',
    stageFloorLine: '#D4B48C',
    treeGreen: '#8BB89A',
    treeGreenLight: '#A8CEB5',
    treeTrunk: '#B08D72',
    gold: '#F2D28B',
    goldLight: '#FAF0C8',
    red: '#DF8B8E',
    redDark: '#C26E72',
    blue: '#8FB5D8',
    blueLight: '#BDD6EC',
    purple: '#B79ECD',
    purpleLight: '#D5C3E5',
    skin: '#FBE0CA',
    skinWarm: '#F4CEB3',
    hairBrown: '#9C7861',
    hairBlonde: '#EBD08A',
    cream: '#FAF6F0',
    furWhite: '#FAFBFD',
    pink: '#F2BDC9',

    skyTop: '#CFE8F5',
    skyMid: '#E6F4FB',
    cloudFill: '#FFFFFF',
    hillBack: '#BBD8B3',
    hillMid: '#A5C99E',
    hillFront: '#90B88A',
    pathTan: '#EDD9BC',
    pineDark: '#749E82',
    pineMid: '#8CB499',
    foxOrange: '#E8A27A',
    bearBrown: '#B68E72',
    bearLight: '#E3CBB4',
    owlBrown: '#BCA088',
    deerTan: '#E3BC93',
    hedgehogSpine: '#9A8272',

    waterTop: '#B5DFEB',
    waterMid: '#98CEDF',
    waterDeep: '#7DB8CE',
    sunbeam: '#D3EEF5',
    sandFill: '#F3E1BD',
    sandDark: '#E2CCA0',
    kelpGreen: '#88BFA1',
    coralPink: '#ECACB9',
    coralOrange: '#F2BC9B',
    whaleBlue: '#84AFD4',
    whaleBelly: '#DDECF7',
    turtleGreen: '#95C49E',
    turtleShell: '#6E9E7D',
    octopusPurple: '#C1A3D6',
    fishOrange: '#F3B082',
    starCoral: '#EE9E9E',

    spaceDeep: '#566287',
    spaceMid: '#6E7BA0',
    nebulaTint: '#8490B5',
    moonSurface: '#D6DCE8',
    moonCrater: '#B7C1D4',
    rocketBody: '#F8F9FC',
    rocketRed: '#E39191',
    visorBlue: '#AED9EE',
    planetGold: '#F0D395',
    planetRing: '#E6A792',
    alienGreen: '#A2D49F',
    ufoSilver: '#D4DCE8',
    ufoGlow: '#B2E6DC',
  },

  'classic-classroom': {
    isInkSaver: false,
    pageFill: '#FCF9F2',
    titleFill: '#1B365D',
    subtitleFill: '#495D7A',
    mutedFill: '#64748B',
    nameLineStroke: '#94A3B8',
    sceneBorderStroke: '#1B365D',
    dividerStroke: '#1B365D',
    scissorStroke: '#1B365D',
    scissorHandleFill: '#A6864B',
    dashStroke: '#1B365D',
    ink: '#1E2D45',
    white: '#FFFFFF',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',

    stageWall: '#E6DFD3',
    stageWallBand: '#F0EBE1',
    stageCurtain: '#7D3542',
    stageCurtainDark: '#5E2430',
    stageFloor: '#C99B66',
    stageFloorLine: '#A97B48',
    treeGreen: '#2C5E43',
    treeGreenLight: '#3E7A5A',
    treeTrunk: '#6B4429',
    gold: '#D4A548',
    goldLight: '#ECD08A',
    red: '#A83238',
    redDark: '#822228',
    blue: '#2F5B8C',
    blueLight: '#6F98C4',
    purple: '#6B4E7A',
    purpleLight: '#9C80AB',
    skin: '#F7D2B2',
    skinWarm: '#EBBF98',
    hairBrown: '#5B3A24',
    hairBlonde: '#CFA148',
    cream: '#F5EFE2',
    furWhite: '#F9F7F2',
    pink: '#D98E9A',

    skyTop: '#BDD6E6',
    skyMid: '#DCEAF2',
    cloudFill: '#FCFBF8',
    hillBack: '#7EA67B',
    hillMid: '#5E8C62',
    hillFront: '#46734D',
    pathTan: '#D9BC8C',
    pineDark: '#23523B',
    pineMid: '#326B4F',
    foxOrange: '#C96534',
    bearBrown: '#784D30',
    bearLight: '#C49A72',
    owlBrown: '#855E40',
    deerTan: '#C48D5A',
    hedgehogSpine: '#5C4334',

    waterTop: '#7BAFC2',
    waterMid: '#528CA6',
    waterDeep: '#2E627D',
    sunbeam: '#A0C9D8',
    sandFill: '#DFC38D',
    sandDark: '#C4A56B',
    kelpGreen: '#3A7D5C',
    coralPink: '#C96978',
    coralOrange: '#D48252',
    whaleBlue: '#2E5B88',
    whaleBelly: '#C2D7E8',
    turtleGreen: '#4B8A5C',
    turtleShell: '#2B5B3B',
    octopusPurple: '#7E5496',
    fishOrange: '#D97336',
    starCoral: '#CC5E5A',

    spaceDeep: '#1B2A4A',
    spaceMid: '#293D66',
    nebulaTint: '#3D5280',
    moonSurface: '#C4C2B8',
    moonCrater: '#9F9D92',
    rocketBody: '#F5F2EA',
    rocketRed: '#B53D3D',
    visorBlue: '#7BAEC7',
    planetGold: '#D6A44B',
    planetRing: '#BA6B49',
    alienGreen: '#5D9E5C',
    ufoSilver: '#B8C2CF',
    ufoGlow: '#7CC2B5',
  },
};
