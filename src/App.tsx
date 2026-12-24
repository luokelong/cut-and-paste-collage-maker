import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock, Shuffle } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { CollageCanvas } from './components/CollageCanvas';
import { THEME_OPTIONS } from './data/collageThemes';
import { SCENE_LIST, SCENES_BY_ID } from './data/collageScenes';
import type {
  HostContext,
  HostTier,
  OutlineFit,
  PaperSize,
  PieceCount,
  SceneId,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface CollageFormState extends Record<string, unknown> {
  title: string;
  instruction: string;
  sceneId: SceneId;
  pieceCount: PieceCount;
  outlineFit: OutlineFit;
  shuffleCutouts: boolean;
  shuffleSeed: number;
  showNameLine: boolean;
  showLabels: boolean;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'cut-and-paste-collage-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const DEFAULT_FORM_STATE: CollageFormState = {
  title: 'Cut and Paste Along the Outlines',
  instruction:
    'Cut out each picture below along the dashed line and glue it onto its matching shape.',
  sceneId: 'holiday-stage',
  pieceCount: 5,
  outlineFit: 'standard',
  shuffleCutouts: true,
  shuffleSeed: 0,
  showNameLine: false,
  showLabels: false,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_SCENE_IDS = new Set<SceneId>(SCENE_LIST.map((scene) => scene.id));
const VALID_OUTLINE_FITS = new Set<OutlineFit>(['easy', 'standard', 'precise']);
const VALID_PIECE_COUNTS = new Set<PieceCount>([3, 4, 5]);

const OUTLINE_FIT_HELP: Record<OutlineFit, string> = {
  easy: 'Wider smooth contour and bold dashes for beginners (ages 3–4).',
  standard: 'Balanced silhouette hug and clear dashes for preschoolers (ages 4–5).',
  precise: 'Closer contour outline with finer dashes for scissor precision (ages 5–7).',
};

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: CollageFormState
): CollageFormState {
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 70) : defaults.title;
  const instruction =
    typeof raw.instruction === 'string'
      ? raw.instruction.slice(0, 100)
      : defaults.instruction;
  const sceneId: SceneId =
    typeof raw.sceneId === 'string' && VALID_SCENE_IDS.has(raw.sceneId as SceneId)
      ? (raw.sceneId as SceneId)
      : defaults.sceneId;
  const pieceCount: PieceCount =
    typeof raw.pieceCount === 'number' &&
    VALID_PIECE_COUNTS.has(raw.pieceCount as PieceCount)
      ? (raw.pieceCount as PieceCount)
      : defaults.pieceCount;
  const outlineFit: OutlineFit =
    typeof raw.outlineFit === 'string' &&
    VALID_OUTLINE_FITS.has(raw.outlineFit as OutlineFit)
      ? (raw.outlineFit as OutlineFit)
      : defaults.outlineFit;
  const shuffleCutouts =
    typeof raw.shuffleCutouts === 'boolean'
      ? raw.shuffleCutouts
      : defaults.shuffleCutouts;
  const shuffleSeed =
    typeof raw.shuffleSeed === 'number' && Number.isFinite(raw.shuffleSeed)
      ? Math.max(0, Math.floor(raw.shuffleSeed) % 1000)
      : defaults.shuffleSeed;
  const showNameLine =
    typeof raw.showNameLine === 'boolean'
      ? raw.showNameLine
      : defaults.showNameLine;
  const showLabels =
    typeof raw.showLabels === 'boolean' ? raw.showLabels : defaults.showLabels;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    title,
    instruction,
    sceneId,
    pieceCount,
    outlineFit,
    shuffleCutouts,
    shuffleSeed,
    showNameLine,
    showLabels,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    title,
    instruction,
    sceneId,
    pieceCount,
    outlineFit,
    shuffleCutouts,
    shuffleSeed,
    showNameLine,
    showLabels,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof CollageFormState>(field: K, value: CollageFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const handleSelectScene = useCallback(
    (nextSceneId: SceneId) => {
      setFormState((prev) => {
        if (prev.sceneId === nextSceneId) {
          return prev;
        }
        const prevDefaultTitle = SCENES_BY_ID[prev.sceneId].defaultTitle;
        const shouldSyncTitle =
          prev.title.trim() === '' || prev.title === prevDefaultTitle;
        return {
          ...prev,
          sceneId: nextSceneId,
          title: shouldSyncTitle ? SCENES_BY_ID[nextSceneId].defaultTitle : prev.title,
        };
      });
    },
    [setFormState]
  );

  const handleReshuffle = useCallback(() => {
    setFormState((prev) => ({
      ...prev,
      shuffleCutouts: true,
      shuffleSeed: (prev.shuffleSeed + 1) % 1000,
    }));
  }, [setFormState]);

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored Holiday Stage scene, 5 cutouts, US Letter paper, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(title);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Sheet Header */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Sheet Header
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-title" className="text-xs font-medium text-slate-700">
              Sheet Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/70
            </span>
          </div>
          <input
            id="sheet-title"
            type="text"
            value={title}
            maxLength={70}
            onChange={(e) => updateFormField('title', e.target.value)}
            placeholder="Cut and Paste Along the Outlines"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="sheet-instruction"
              className="text-xs font-medium text-slate-700"
            >
              Instruction Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {instruction.length}/100
            </span>
          </div>
          <input
            id="sheet-instruction"
            type="text"
            value={instruction}
            maxLength={100}
            onChange={(e) => updateFormField('instruction', e.target.value)}
            placeholder="Leave blank to hide instruction line"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <label className="flex items-center justify-between gap-3 pt-0.5 cursor-pointer select-none">
          <span className="text-xs font-medium text-slate-700">
            Include Name &amp; Date Line
          </span>
          <input
            type="checkbox"
            checked={showNameLine}
            onChange={(e) => updateFormField('showNameLine', e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
          />
        </label>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Scene & Cutout Settings */}
      <section aria-labelledby="section-scene" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-scene" className="text-xs font-semibold text-slate-900">
            2. Scene &amp; Cutout Settings
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {pieceCount} pieces
          </span>
        </div>

        {/* 4 Scene Theme Cards */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Collage Scene
          </span>
          <div
            role="radiogroup"
            aria-label="Collage scene"
            className="grid grid-cols-2 gap-2"
          >
            {SCENE_LIST.map((scene) => {
              const isSelected = sceneId === scene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectScene(scene.id)}
                  className={`p-2.5 rounded-xl border-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="text-xs font-semibold text-slate-900 leading-tight truncate">
                    {scene.name}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500 leading-snug line-clamp-2">
                    {scene.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cutout Count Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Cutout Count
          </span>
          <div
            role="group"
            aria-label="Cutout count"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {([3, 4, 5] as PieceCount[]).map((count) => {
              const isSelected = pieceCount === count;
              return (
                <button
                  key={count}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('pieceCount', count)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium font-tabular whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {count} Pieces
                </button>
              );
            })}
          </div>
        </div>

        {/* Outline Fit Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Outline Fit
          </span>
          <div
            role="group"
            aria-label="Outline fit"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                ['easy', 'Easy'],
                ['standard', 'Standard'],
                ['precise', 'Precise'],
              ] as [OutlineFit, string][]
            ).map(([fitId, label]) => {
              const isSelected = outlineFit === fitId;
              return (
                <button
                  key={fitId}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('outlineFit', fitId)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 leading-snug">
            {OUTLINE_FIT_HELP[outlineFit]}
          </p>
        </div>

        {/* Shuffle Cutout Order + Reshuffle & Optional Labels */}
        <div className="space-y-2.5 pt-0.5">
          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2.5 cursor-pointer select-none min-w-0">
              <input
                type="checkbox"
                checked={shuffleCutouts}
                onChange={(e) => updateFormField('shuffleCutouts', e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer shrink-0"
              />
              <span className="text-xs font-medium text-slate-700 truncate">
                Shuffle Cutout Order
              </span>
            </label>

            <button
              type="button"
              onClick={handleReshuffle}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <Shuffle className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
              <span>Reshuffle</span>
            </button>
          </div>

          <label className="flex items-center justify-between gap-3 cursor-pointer select-none">
            <span className="text-xs font-medium text-slate-700">
              Show Word Labels Below Cutouts
            </span>
            <input
              type="checkbox"
              checked={showLabels}
              onChange={(e) => updateFormField('showLabels', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
          </label>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Scissor-Prep Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 24–65 lb (90–176 gsm) matte paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so the bottom cutout pieces match
          their top silhouettes at an exact 1:1 scale.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Snip the Scissor Line First
          </strong>
          Cut straight across the middle dashed divider first to separate the cutout strip from the
          illustrated collage scene.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Match Difficulty to Age
          </strong>
          Choose 3 pieces with Easy contours for toddlers, or 5 shuffled pieces with Precise
          contours for fine-motor practice.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Cut and Paste Collage Maker"
      toolSubtitle="Customize scenes, cutout count, outline fit & print themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <CollageCanvas
          title={title}
          instruction={instruction}
          sceneId={sceneId}
          pieceCount={pieceCount}
          outlineFit={outlineFit}
          shuffleCutouts={shuffleCutouts}
          shuffleSeed={shuffleSeed}
          showNameLine={showNameLine}
          showLabels={showLabels}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
