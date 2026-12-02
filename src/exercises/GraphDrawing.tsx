import { useEffect, useId, useRef, useState } from 'react';
import JXG from 'jsxgraph';
import { Minus, Plus, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { GraphDrawingExercise, Point2D } from '../types/mathplay';
import {
  GRAPH_VALIDATION_REASONS,
  t,
  UI_STRINGS,
  type Language,
} from '../i18n/translations';
import {
  buildSpecFromControlPoints,
  plotFunctionOnBoard,
  roundHalf,
} from '../graph/functionPlotter';
import { validateDrawnGraph } from '../graph/graphValidation';
import { MathFormula } from '../components/MathFormula';

interface GraphDrawingProps {
  exercise: GraphDrawingExercise;
  lang: Language;
  curveColor: string;
  accentBgClass: string;
  submitted: boolean;
  onSubmit: (isCorrect: boolean, detailMessage?: string) => void;
  onAllowRetry: () => void;
}

const DEFAULT_BOX: [number, number, number, number] = [-6, 6, 6, -6];

export function GraphDrawing({
  exercise,
  lang,
  curveColor,
  accentBgClass,
  submitted,
  onSubmit,
  onAllowRetry,
}: GraphDrawingProps) {
  const copy = UI_STRINGS[lang].graphDrawing;
  const reactId = useId();
  const containerId = `jxg-draw-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const containerRef = useRef<HTMLDivElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const boardRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jxgPointsRef = useRef<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const studentElementsRef = useRef<any[]>([]);

  const boundingBox = exercise.boundingBox ?? DEFAULT_BOX;

  const [points, setPoints] = useState<Point2D[]>(() =>
    exercise.initialPoints.map((p) => ({ ...p }))
  );

  const submittedRef = useRef(submitted);
  submittedRef.current = submitted;

  // Redraw student curve on JSXGraph board whenever control points change
  const redrawStudentCurve = (currentPoints: Point2D[]) => {
    const board = boardRef.current;
    if (!board) return;
    board.suspendUpdate();
    try {
      for (const el of studentElementsRef.current) {
        try {
          board.removeObject(el);
        } catch {
          // already removed
        }
      }
      studentElementsRef.current = [];
      const studentSpec = buildSpecFromControlPoints(exercise.drawMode, currentPoints);
      studentElementsRef.current = plotFunctionOnBoard(board, studentSpec, {
        strokeColor: curveColor,
        strokeWidth: 3,
        boundingBox: [
          boundingBox[0] - 8,
          boundingBox[1] + 8,
          boundingBox[2] + 8,
          boundingBox[3] - 8,
        ],
        showAsymptotes: true,
        asymptoteColor: '#64748b',
      });
    } finally {
      board.unsuspendUpdate();
    }
  };

  // Initialize JSXGraph interactive board
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let board: any = null;
    const initialPts = exercise.initialPoints.map((p) => ({ ...p }));
    setPoints(initialPts);

    try {
      board = JXG.JSXGraph.initBoard(containerId, {
        boundingbox: boundingBox,
        axis: true,
        grid: true,
        showCopyright: false,
        showNavigation: false,
        pan: { enabled: true, needShift: false },
        zoom: {
          wheel: true,
          pinchHorizontal: true,
          pinchVertical: true,
        },
        keepAspectRatio: false,
        defaultAxes: {
          x: {
            strokeColor: '#64748b',
            strokeWidth: 1.6,
            ticks: {
              strokeColor: '#1e293b',
              minorTicks: 0,
              label: { fontSize: 11, strokeColor: '#94a3b8' },
            },
          },
          y: {
            strokeColor: '#64748b',
            strokeWidth: 1.6,
            ticks: {
              strokeColor: '#1e293b',
              minorTicks: 0,
              label: { fontSize: 11, strokeColor: '#94a3b8' },
            },
          },
        },
      });
      boardRef.current = board;

      // Optional dashed reference curve f(x) for shifting/reflection exercises
      if (exercise.referenceSpec) {
        plotFunctionOnBoard(board, exercise.referenceSpec, {
          strokeColor: '#64748b',
          strokeWidth: 2,
          dash: 2,
          boundingBox: [
            boundingBox[0] - 8,
            boundingBox[1] + 8,
            boundingBox[2] + 8,
            boundingBox[3] - 8,
          ],
          showAsymptotes: false,
        });
      }

      // Draw initial student curve
      studentElementsRef.current = plotFunctionOnBoard(
        board,
        buildSpecFromControlPoints(exercise.drawMode, initialPts),
        {
          strokeColor: curveColor,
          strokeWidth: 3,
          boundingBox: [
            boundingBox[0] - 8,
            boundingBox[1] + 8,
            boundingBox[2] + 8,
            boundingBox[3] - 8,
          ],
          showAsymptotes: true,
          asymptoteColor: '#64748b',
        }
      );

      // Create draggable control points
      const createdPoints = initialPts.map((pt, idx) => {
        const shortName = idx === 0 ? 'S' : 'P';
        const labelText = exercise.pointLabels[idx]
          ? t(exercise.pointLabels[idx], lang)
          : shortName;
        const pointEl = board.create('point', [pt.x, pt.y], {
          name: labelText.split(' ').pop() ?? shortName,
          size: 5.5,
          fillColor: '#0b1220',
          strokeColor: curveColor,
          strokeWidth: 3,
          snapToGrid: true,
          snapSizeX: 0.5,
          snapSizeY: 0.5,
          showInfobox: false,
          label: {
            offset: [10, 10],
            fontSize: 12,
            strokeColor: '#f1f5f9',
          },
        });

        pointEl.on('drag', () => {
          if (submittedRef.current) return;
          const updated = jxgPointsRef.current.map((jp) => ({
            x: roundHalf(jp.X()),
            y: roundHalf(jp.Y()),
          }));
          setPoints(updated);
          redrawStudentCurve(updated);
        });

        return pointEl;
      });

      jxgPointsRef.current = createdPoints;
    } catch (err) {
      console.error('JSXGraph drawing board error:', err);
    }

    return () => {
      studentElementsRef.current = [];
      jxgPointsRef.current = [];
      boardRef.current = null;
      if (board) {
        try {
          JXG.JSXGraph.freeBoard(board);
        } catch {
          // ignore cleanup
        }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerId, exercise.id, curveColor]);

  // Freeze/unfreeze control points based on submitted state (NEVER overlay the target answer on wrong attempt!)
  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;

    board.suspendUpdate();
    try {
      for (const pt of jxgPointsRef.current) {
        pt.setAttribute({ fixed: submitted });
      }
    } finally {
      board.unsuspendUpdate();
    }
  }, [submitted]);

  const nudgePoint = (idx: number, axis: 'x' | 'y', delta: number) => {
    if (submitted) return;
    const next = points.map((p, i) =>
      i === idx
        ? {
            x: axis === 'x' ? roundHalf(p.x + delta) : p.x,
            y: axis === 'y' ? roundHalf(p.y + delta) : p.y,
          }
        : p
    );
    setPoints(next);
    const jxgPt = jxgPointsRef.current[idx];
    if (jxgPt) {
      jxgPt.setPosition(JXG.COORDS_BY_USER, [next[idx].x, next[idx].y]);
    }
    redrawStudentCurve(next);
  };

  const handleResetPoints = () => {
    const fresh = exercise.initialPoints.map((p) => ({ ...p }));
    setPoints(fresh);
    fresh.forEach((p, idx) => {
      const jxgPt = jxgPointsRef.current[idx];
      if (jxgPt) {
        jxgPt.setPosition(JXG.COORDS_BY_USER, [p.x, p.y]);
      }
    });
    redrawStudentCurve(fresh);
    if (submitted) {
      onAllowRetry();
    }
  };

  const handleZoom = (factor: number) => {
    const board = boardRef.current;
    if (!board) return;
    if (factor > 1) {
      board.zoomIn();
    } else {
      board.zoomOut();
    }
  };

  const handleConfirm = () => {
    if (submitted) return;
    const studentSpec = buildSpecFromControlPoints(exercise.drawMode, points);
    const result = validateDrawnGraph(studentSpec, exercise.targetSpec, boundingBox);
    const localizedReason = result.reasonKey
      ? t(GRAPH_VALIDATION_REASONS[result.reasonKey], lang)
      : undefined;
    onSubmit(result.isCorrect, localizedReason);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Interactive Coordinate Stage (7/12) */}
      <div className="lg:col-span-7 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-0.5 w-4 rounded"
                style={{ backgroundColor: curveColor }}
              />
              {copy.yourGraph}
            </span>
            {exercise.referenceSpec && (
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-slate-500" />
                {copy.referenceGraph}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleZoom(1.2)}
              aria-label={copy.zoomIn}
              title={copy.zoomIn}
              className="rounded-md border border-slate-800 bg-slate-900 p-1.5 text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(0.8)}
              aria-label={copy.zoomOut}
              title={copy.zoomOut}
              className="rounded-md border border-slate-800 bg-slate-900 p-1.5 text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          id={containerId}
          ref={containerRef}
          className="jxgbox w-full"
          style={{ height: '380px' }}
          aria-label={copy.boardAria}
        />
      </div>

      {/* Right Control Deck (5/12) */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-xl border border-slate-800 bg-slate-950/70 p-5">
        <div className="space-y-5">
          <div>
            <p className="text-xs font-medium text-slate-400">{copy.targetGraph}</p>
            <div className="mt-1.5 overflow-x-auto rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100">
              <MathFormula latex={exercise.targetLatex} displayMode />
            </div>
            {exercise.referenceLatex && (
              <p className="mt-2 text-xs text-slate-400">
                {copy.originalFunction} <MathFormula latex={exercise.referenceLatex} />
              </p>
            )}
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-300">{copy.controlPoints}</p>
            {points.map((pt, idx) => {
              const pointLabel = exercise.pointLabels[idx]
                ? t(exercise.pointLabels[idx], lang)
                : copy.pointFallback(idx);
              return (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-800 bg-slate-900 p-3 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-200">{pointLabel}</span>
                    <span className="font-mono text-xs tabular-nums text-slate-300">
                      ({pt.x.toFixed(1).replace('.0', '')} | {pt.y.toFixed(1).replace('.0', '')})
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {exercise.drawMode !== 'constant' && (
                      <div className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950/70 px-2 py-1">
                        <span className="font-mono text-xs text-slate-400">x</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={submitted}
                            onClick={() => nudgePoint(idx, 'x', -0.5)}
                            aria-label={copy.decreaseAxis(pointLabel, 'x')}
                            className="rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={submitted}
                            onClick={() => nudgePoint(idx, 'x', 0.5)}
                            aria-label={copy.increaseAxis(pointLabel, 'x')}
                            className="rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                    <div
                      className={`flex items-center justify-between rounded-md border border-slate-800 bg-slate-950/70 px-2 py-1 ${
                        exercise.drawMode === 'constant' ? 'col-span-2' : ''
                      }`}
                    >
                      <span className="font-mono text-xs text-slate-400">y</span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={submitted}
                          onClick={() => nudgePoint(idx, 'y', -0.5)}
                          aria-label={copy.decreaseAxis(pointLabel, 'y')}
                          className="rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={submitted}
                          onClick={() => nudgePoint(idx, 'y', 0.5)}
                          aria-label={copy.increaseAxis(pointLabel, 'y')}
                          className="rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-800">
          {!submitted && (
            <>
              <button
                type="button"
                onClick={handleConfirm}
                className={`flex-1 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200 ${accentBgClass}`}
              >
                {copy.checkGraph}
              </button>
              <button
                type="button"
                onClick={handleResetPoints}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {copy.reset}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
