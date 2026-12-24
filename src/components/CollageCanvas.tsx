import type {
  HostTier,
  OutlineFit,
  PaperConfig,
  PieceCount,
  SceneId,
  ThemeId,
} from '../types/print';
import { COLLAGE_PALETTES, THEME_OPTIONS } from '../data/collageThemes';
import { SCENES_BY_ID, getCutoutOrder } from '../data/collageScenes';

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

interface OutlineSpec {
  dashArray: string;
  strokeWidth: number;
  haloWidth: number;
  artScale: number;
  useEasyContour: boolean;
}

const OUTLINE_SPECS: Record<OutlineFit, OutlineSpec> = {
  easy: {
    dashArray: '6 4',
    strokeWidth: 1.75,
    haloWidth: 4.5,
    artScale: 0.88,
    useEasyContour: true,
  },
  standard: {
    dashArray: '4.4 3.2',
    strokeWidth: 1.5,
    haloWidth: 3.6,
    artScale: 0.92,
    useEasyContour: false,
  },
  precise: {
    dashArray: '3 2.2',
    strokeWidth: 1.25,
    haloWidth: 2.8,
    artScale: 0.96,
    useEasyContour: false,
  },
};

function renderScissorsIcon(x: number, y: number, stroke: string, handleFill: string) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Upper Blade */}
      <path
        d="M 10 0 L 27 -5.5 C 25.5 -1.5 21 0.5 14 1.2 Z"
        fill="#CBD5E1"
        stroke={stroke}
        strokeWidth={1.15}
        strokeLinejoin="round"
      />
      {/* Lower Blade */}
      <path
        d="M 10 0 L 27 5.5 C 25.5 1.5 21 -0.5 14 -1.2 Z"
        fill="#E2E8F0"
        stroke={stroke}
        strokeWidth={1.15}
        strokeLinejoin="round"
      />
      {/* Handle Stems */}
      <line x1={12} y1={0} x2={5.5} y2={-4.8} stroke={stroke} strokeWidth={1.5} strokeLinecap="round" />
      <line x1={12} y1={0} x2={5.5} y2={4.8} stroke={stroke} strokeWidth={1.5} strokeLinecap="round" />
      {/* Finger Loops */}
      <circle cx={2.5} cy={-6.2} r={4.2} fill={handleFill} stroke={stroke} strokeWidth={1.5} />
      <circle cx={2.5} cy={-6.2} r={2.2} fill="#FFFFFF" stroke={stroke} strokeWidth={0.9} />
      <circle cx={2.5} cy={6.2} r={4.2} fill={handleFill} stroke={stroke} strokeWidth={1.5} />
      <circle cx={2.5} cy={6.2} r={2.2} fill="#FFFFFF" stroke={stroke} strokeWidth={0.9} />
      {/* Pivot Pin */}
      <circle cx={12.8} cy={0} r={1.3} fill={stroke} />
    </g>
  );
}

export interface CollageCanvasProps {
  title: string;
  instruction: string;
  sceneId: SceneId;
  pieceCount: PieceCount;
  outlineFit: OutlineFit;
  shuffleCutouts: boolean;
  shuffleSeed: number;
  showNameLine: boolean;
  showLabels: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function CollageCanvas({
  title,
  instruction,
  sceneId,
  pieceCount,
  outlineFit,
  shuffleCutouts,
  shuffleSeed,
  showNameLine,
  showLabels,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: CollageCanvasProps) {
  const palette = COLLAGE_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const scene = SCENES_BY_ID[sceneId];
  const outlineSpec = OUTLINE_SPECS[outlineFit];

  const activePieces = scene.pieces.slice(0, pieceCount);
  const bottomOrder = getCutoutOrder(pieceCount, shuffleCutouts, shuffleSeed);

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const displayTitle = clampText(title || scene.defaultTitle, 64);
  const displayInstruction = clampText(instruction, 96);

  // Vertical Layout Math (100% deterministic for both US Letter and A4)
  const nameBarY = innerY + 12;
  const headerTopY = showNameLine ? innerY + 34 : innerY + 10;
  const titleY = headerTopY + 18;
  const instructionY = titleY + 18;
  const sceneTopY = displayInstruction ? instructionY + 16 : titleY + 18;

  const footerY = innerY + innerH - 6;
  const contentBottomY = footerY - 22;
  const usableH = contentBottomY - sceneTopY;

  const dividerBandH = 34;
  const sceneH = Math.round(usableH * 0.51);
  const dividerY = sceneTopY + sceneH + dividerBandH / 2;
  const lowerAreaTop = sceneTopY + sceneH + dividerBandH;
  const lowerAreaH = contentBottomY - lowerAreaTop;

  // 1:1 Scale Math shared identically between Upper Silhouettes & Lower Cutouts
  const sidePad = pieceCount === 5 ? 10 : pieceCount === 4 ? 16 : 24;
  const slotGap = pieceCount === 5 ? 6 : pieceCount === 4 ? 14 : 24;
  const availW = innerW - sidePad * 2;
  const maxPieceW = (availW - slotGap * (pieceCount - 1)) / pieceCount;
  const scaleFromW = maxPieceW / 120;

  const labelReserve = showLabels ? 20 : 4;
  const maxPieceH = Math.min(sceneH * 0.64, lowerAreaH - labelReserve - 16);
  const scaleFromH = maxPieceH / 150;
  const pieceScale = Math.min(scaleFromW, scaleFromH, 1.08);

  const pieceW = 120 * pieceScale;
  const pieceH = 150 * pieceScale;
  const rowW = pieceCount * pieceW + (pieceCount - 1) * slotGap;
  const rowStartX = innerX + (innerW - rowW) / 2;

  // Upper silhouette slots sit naturally near the foreground floor of the scene
  const upperPieceY = sceneTopY + sceneH - pieceH - 12;

  // Lower cutout pieces center cleanly in the bottom strip
  const lowerBlockH = pieceH + (showLabels ? 16 : 0);
  const lowerPieceY = lowerAreaTop + Math.max(8, (lowerAreaH - lowerBlockH) / 2);

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const outlineLabel =
    outlineFit === 'easy'
      ? 'Easy Cut'
      : outlineFit === 'precise'
        ? 'Precise Cut'
        : 'Standard Cut';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayTitle} - ${scene.name} printable collage worksheet`}
      >
        {/* Flat Printable Page Background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Optional Classroom Name & Date Header */}
        {showNameLine ? (
          <g>
            <text
              x={innerX}
              y={nameBarY}
              fill={palette.subtitleFill}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={600}
              dominantBaseline="alphabetic"
            >
              Name:
            </text>
            <line
              x1={innerX + 34}
              y1={nameBarY + 2}
              x2={innerX + 230}
              y2={nameBarY + 2}
              stroke={palette.nameLineStroke}
              strokeWidth={0.9}
            />
            <text
              x={innerX + innerW - 142}
              y={nameBarY}
              fill={palette.subtitleFill}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={600}
              dominantBaseline="alphabetic"
            >
              Date:
            </text>
            <line
              x1={innerX + innerW - 112}
              y1={nameBarY + 2}
              x2={innerX + innerW}
              y2={nameBarY + 2}
              stroke={palette.nameLineStroke}
              strokeWidth={0.9}
            />
          </g>
        ) : null}

        {/* Centered Activity Title & Instruction */}
        <text
          x={centerX}
          y={titleY}
          fill={palette.titleFill}
          fontFamily={palette.titleFont}
          fontSize={themeId === 'classic-classroom' ? 21 : 19.5}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displayTitle}
        </text>

        {displayInstruction ? (
          <text
            x={centerX}
            y={instructionY}
            fill={palette.subtitleFill}
            fontFamily={palette.bodyFont}
            fontSize={9.8}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayInstruction}
          </text>
        ) : null}

        {/* ============================================================
            UPPER ZONE: ILLUSTRATED VECTOR SCENE + WHITE SILHOUETTE SLOTS
           ============================================================ */}
        <g transform={`translate(${innerX}, ${sceneTopY})`}>
          {scene.renderBackdrop(innerW, sceneH, palette)}
        </g>

        {/* Clean Crisp Border Framing the Scene */}
        <rect
          x={innerX}
          y={sceneTopY}
          width={innerW}
          height={sceneH}
          fill="none"
          stroke={palette.sceneBorderStroke}
          strokeWidth={1.25}
        />

        {/* White Silhouette Cutout Slots Overlaid on Scene */}
        <g>
          {activePieces.map((piece, idx) => {
            const sx = rowStartX + idx * (pieceW + slotGap);
            const contour = outlineSpec.useEasyContour
              ? piece.easyContourPath
              : piece.contourPath;

            return (
              <g
                key={`slot-${piece.id}`}
                transform={`translate(${sx.toFixed(2)}, ${upperPieceY.toFixed(2)}) scale(${pieceScale.toFixed(4)})`}
              >
                {/* Crisp white outer rim ensures dashed silhouette pops on any backdrop */}
                <path
                  d={contour}
                  fill="#FFFFFF"
                  stroke="#FFFFFF"
                  strokeWidth={outlineSpec.haloWidth}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {/* Matching dashed silhouette outline */}
                <path
                  d={contour}
                  fill="#FFFFFF"
                  stroke={palette.dashStroke}
                  strokeWidth={outlineSpec.strokeWidth}
                  strokeDasharray={outlineSpec.dashArray}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </g>

        {/* ============================================================
            MIDDLE DIVIDER: SCISSOR ICON + HORIZONTAL CUT-OFF DASHED LINE
           ============================================================ */}
        <g>
          {renderScissorsIcon(
            innerX + 2,
            dividerY,
            palette.scissorStroke,
            palette.scissorHandleFill
          )}
          <line
            x1={innerX + 34}
            y1={dividerY}
            x2={innerX + innerW}
            y2={dividerY}
            stroke={palette.dividerStroke}
            strokeWidth={1.5}
            strokeDasharray="6 4.5"
            strokeLinecap="round"
          />
        </g>

        {/* ============================================================
            LOWER ZONE: MATCHING CUTOUT PIECES WITH 1:1 DASHED CONTOURS
           ============================================================ */}
        <g>
          {bottomOrder.map((pieceIndex, slotIdx) => {
            const piece = activePieces[pieceIndex];
            const px = rowStartX + slotIdx * (pieceW + slotGap);
            const contour = outlineSpec.useEasyContour
              ? piece.easyContourPath
              : piece.contourPath;
            const artOffset = (1 - outlineSpec.artScale) * 60;
            const artOffsetY = (1 - outlineSpec.artScale) * 75;

            return (
              <g key={`cutout-${piece.id}`}>
                <g
                  transform={`translate(${px.toFixed(2)}, ${lowerPieceY.toFixed(2)}) scale(${pieceScale.toFixed(4)})`}
                >
                  {/* Clean white backing behind piece */}
                  <path
                    d={contour}
                    fill="#FFFFFF"
                    stroke="none"
                  />
                  {/* Vector Illustration centered inside contour */}
                  <g
                    transform={
                      outlineSpec.artScale === 1
                        ? undefined
                        : `translate(${artOffset.toFixed(2)}, ${artOffsetY.toFixed(2)}) scale(${outlineSpec.artScale})`
                    }
                  >
                    {piece.renderArtwork(palette)}
                  </g>
                  {/* Matching 1:1 Dashed Cutout Outline */}
                  <path
                    d={contour}
                    fill="none"
                    stroke={palette.dashStroke}
                    strokeWidth={outlineSpec.strokeWidth}
                    strokeDasharray={outlineSpec.dashArray}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </g>

                {showLabels ? (
                  <text
                    x={px + pieceW / 2}
                    y={lowerPieceY + pieceH + 13}
                    fill={palette.subtitleFill}
                    fontFamily={palette.bodyFont}
                    fontSize={9}
                    fontWeight={600}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {piece.label}
                  </text>
                ) : null}
              </g>
            );
          })}
        </g>

        {/* ============================================================
            FOOTER METADATA & CONDITIONAL CENTERED WATERMARK
           ============================================================ */}
        <text
          x={innerX}
          y={footerY}
          fill={palette.mutedFill}
          fontFamily={palette.metaFont}
          fontSize={7.8}
          dominantBaseline="alphabetic"
        >
          {`${paper.shortLabel} (${widthPt} × ${heightPt} pt)`}
        </text>

        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerY}
            fill="#94A3B8"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}

        <text
          x={innerX + innerW}
          y={footerY}
          fill={palette.mutedFill}
          fontFamily={palette.metaFont}
          fontSize={7.8}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          {`${scene.name} · ${pieceCount} Cutouts · ${outlineLabel}`}
        </text>
      </svg>
    </div>
  );
}
