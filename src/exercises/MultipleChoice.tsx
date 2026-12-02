import { useEffect, useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { MultipleChoiceExercise } from '../types/mathplay';
import { t, type Language } from '../i18n/translations';
import { GraphCanvas } from '../graph/GraphCanvas';
import { MathFormula, MathText } from '../components/MathFormula';
import { validateMultipleChoice } from '../utils/exerciseValidation';
import { deterministicShuffle } from '../utils/shuffle';

interface MultipleChoiceProps {
  exercise: MultipleChoiceExercise;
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

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function MultipleChoice({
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
}: MultipleChoiceProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const orderedOptions = useMemo(
    () => deterministicShuffle(exercise.options, `${exercise.id}-mc`),
    [exercise.id, exercise.options]
  );

  useEffect(() => {
    if (retryVersion > 0) {
      setSelectedIds([]);
    }
  }, [retryVersion]);

  const toggleOption = (optionId: string) => {
    if (submitted && isCorrect === true) return;
    if (submitted && isCorrect === false) {
      onAllowRetry();
    }
    if (exercise.multiSelect) {
      setSelectedIds((prev) =>
        prev.includes(optionId) ? prev.filter((id) => id !== optionId) : [...prev, optionId]
      );
    } else {
      setSelectedIds([optionId]);
    }
  };

  const handleConfirm = () => {
    if (selectedIds.length === 0 || submitted) return;
    const ok = validateMultipleChoice(exercise, selectedIds);
    onSubmit(ok);
  };

  return (
    <div className="space-y-6">
      {exercise.graph && (
        <div className="max-w-lg">
          <GraphCanvas
            spec={exercise.graph.spec}
            referenceSpec={exercise.graph.referenceSpec}
            boundingBox={exercise.graph.boundingBox}
            strokeColor={curveColor}
            height={250}
            ariaLabel={t(exercise.title, lang)}
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-3">
        {orderedOptions.map((opt, idx) => {
          const isSelected = selectedIds.includes(opt.id);
          const isLockedCorrect = submitted && isCorrect === true;

          let cardClass =
            'border-slate-800 bg-slate-950/50 hover:border-slate-600 hover:bg-slate-900 text-slate-200';
          let statusLabel: string | null = null;
          let positive = false;

          if (!submitted && isSelected) {
            cardClass = `${accentBorderClass} bg-slate-900 text-slate-50 ring-1 ring-inset`;
          } else if (submitted && isCorrect === true && isSelected) {
            cardClass = 'border-emerald-500/70 bg-emerald-950/35 text-emerald-100';
            statusLabel = lang === 'en' ? 'Correct' : 'Richtig gewählt';
            positive = true;
          } else if (submitted && isCorrect === false && isSelected) {
            cardClass = 'border-rose-500/70 bg-rose-950/35 text-rose-100';
            statusLabel = lang === 'en' ? 'Not quite right' : 'Nicht korrekt';
            positive = false;
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => toggleOption(opt.id)}
              disabled={isLockedCorrect}
              aria-pressed={isSelected}
              className={`group flex w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-300 ${cardClass}`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-medium ${
                  submitted && isSelected && positive
                    ? 'border-emerald-500 bg-emerald-600 text-white'
                    : submitted && isSelected && !positive
                      ? 'border-rose-500 bg-rose-600 text-white'
                      : isSelected
                        ? `${accentBgClass} border-transparent text-white`
                        : 'border-slate-700 bg-slate-900 text-slate-400'
                }`}
              >
                {submitted && isSelected && positive ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : submitted && isSelected && !positive ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  OPTION_LETTERS[idx] ?? idx + 1
                )}
              </span>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-sm leading-relaxed sm:text-[15px]">
                  {opt.latex ? (
                    <MathFormula latex={opt.latex} />
                  ) : (
                    <MathText text={opt.text ? t(opt.text, lang) : ''} />
                  )}
                </div>
                {statusLabel && (
                  <p
                    className={`text-xs font-medium ${
                      positive ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {statusLabel}
                  </p>
                )}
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
            disabled={selectedIds.length === 0}
            className={`inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 ${accentBgClass}`}
          >
            {lang === 'en' ? 'Check answer' : 'Antwort überprüfen'}
          </button>
        </div>
      )}
    </div>
  );
}
