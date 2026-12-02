import { useEffect, useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { GraphMatchingExercise } from '../types/mathplay';
import { UI_STRINGS, type Language } from '../i18n/translations';
import { GraphCanvas } from '../graph/GraphCanvas';
import { MathFormula } from '../components/MathFormula';
import { validateGraphMatching } from '../utils/exerciseValidation';
import { deterministicShuffle } from '../utils/shuffle';

interface GraphMatchingProps {
  exercise: GraphMatchingExercise;
  lang: Language;
  curveColor: string;
  accentBgClass: string;
  accentBorderClass: string;
  submitted: boolean;
  isCorrect: boolean | null;
  retryVersion: number;
  onSubmit: (isCorrect: boolean) => void;
  onAllowRetry: () => void;
}

const LABELS = ['Graph A', 'Graph B', 'Graph C', 'Graph D'];

export function GraphMatching({
  exercise,
  lang,
  curveColor,
  accentBgClass,
  accentBorderClass,
  submitted,
  isCorrect,
  retryVersion,
  onSubmit,
  onAllowRetry,
}: GraphMatchingProps) {
  const [selectedGraphId, setSelectedGraphId] = useState<string | null>(null);
  const copy = UI_STRINGS[lang].graphMatching;

  const orderedGraphs = useMemo(
    () => deterministicShuffle(exercise.graphs, `${exercise.id}-gm`),
    [exercise.id, exercise.graphs]
  );

  // When user clicks "Try again", clear their previous wrong choice so they can pick again
  useEffect(() => {
    if (retryVersion > 0) {
      setSelectedGraphId(null);
    }
  }, [retryVersion]);

  const handleSelectGraph = (graphId: string) => {
    // Locked only once solved correctly; on wrong submission, clicking another graph immediately allows retrying
    if (submitted && isCorrect === true) return;
    if (submitted && isCorrect === false) {
      onAllowRetry();
    }
    setSelectedGraphId(graphId);
  };

  const handleConfirm = () => {
    if (!selectedGraphId || submitted) return;
    const ok = validateGraphMatching(exercise, selectedGraphId);
    onSubmit(ok);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-5 py-4">
        <p className="text-xs font-medium text-slate-400">{copy.targetFunction}</p>
        <div className="mt-1.5 overflow-x-auto text-lg text-slate-50">
          <MathFormula latex={exercise.targetLatex} displayMode />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {orderedGraphs.map((g, idx) => {
          const isSelected = selectedGraphId === g.id;
          const isLockedCorrect = submitted && isCorrect === true;

          let frameClass = 'border-slate-800 bg-slate-950/50 hover:border-slate-600';
          let stateText: string | null = null;
          let stateIsPositive = false;

          if (!submitted && isSelected) {
            frameClass = `${accentBorderClass} bg-slate-900 ring-2 ring-inset`;
          } else if (submitted && isCorrect === true) {
            if (isSelected) {
              frameClass = 'border-emerald-500/80 bg-emerald-950/35 ring-2 ring-emerald-500/25';
              stateText = copy.correctMatch;
              stateIsPositive = true;
            } else {
              frameClass = 'border-slate-800 bg-slate-950/40 opacity-55';
            }
          } else if (submitted && isCorrect === false) {
            // Never reveal which other graph is correct — only mark the student's wrong pick
            if (isSelected) {
              frameClass = 'border-rose-500/80 bg-rose-950/35 ring-2 ring-rose-500/25';
              stateText = copy.wrongMatch;
              stateIsPositive = false;
            } else {
              frameClass = 'border-slate-800 bg-slate-950/50 hover:border-slate-600';
            }
          }

          const graphLabel = LABELS[idx] ?? `Graph ${idx + 1}`;

          return (
            <button
              key={g.id}
              type="button"
              onClick={() => handleSelectGraph(g.id)}
              disabled={isLockedCorrect}
              aria-pressed={isSelected}
              className={`flex flex-col rounded-xl border p-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-300 ${frameClass}`}
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-slate-300">
                  {graphLabel}
                </span>
                {stateText && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      stateIsPositive ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {stateIsPositive ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {stateText}
                  </span>
                )}
              </div>

              <div className="pointer-events-none w-full">
                <GraphCanvas
                  spec={g.spec}
                  referenceSpec={g.referenceSpec}
                  boundingBox={g.boundingBox}
                  strokeColor={curveColor}
                  height={200}
                  ariaLabel={copy.selectAria(graphLabel)}
                />
              </div>
            </button>
          );
        })}
      </div>

      {!submitted && (
        <div className="pt-1">
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!selectedGraphId}
            className={`inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 ${accentBgClass}`}
          >
            {copy.checkSelection}
          </button>
        </div>
      )}
    </div>
  );
}
