import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { UI_STRINGS, type Language } from '../i18n/translations';
import { MathText } from './MathFormula';

interface FeedbackProps {
  lang: Language;
  isCorrect: boolean;
  hint: string;
  explanation: string;
  detailMessage?: string;
  awardedPoints: number;
  leveledUp: boolean;
  newLevelTitle?: string;
  hasNext: boolean;
  onRetry: () => void;
  onNext: () => void;
}

export function Feedback({
  lang,
  isCorrect,
  hint,
  explanation,
  detailMessage,
  awardedPoints,
  leveledUp,
  newLevelTitle,
  hasNext,
  onRetry,
  onNext,
}: FeedbackProps) {
  const copy = UI_STRINGS[lang].feedback;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-xl border p-5 space-y-3 ${
        isCorrect
          ? 'border-emerald-500/35 bg-emerald-950/40 text-emerald-100'
          : 'border-rose-500/35 bg-rose-950/40 text-rose-100'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {isCorrect ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
          )}
          <h3 className="text-base font-semibold">
            {isCorrect ? copy.correctTitle : copy.wrongTitle}
          </h3>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
          {isCorrect && awardedPoints > 0 && (
            <span className="font-semibold text-emerald-300">
              {copy.awardedPoints(awardedPoints)}
            </span>
          )}
          {leveledUp && newLevelTitle && (
            <span className="font-sans font-semibold text-slate-100">
              {copy.newLevel(newLevelTitle)}
            </span>
          )}
        </div>
      </div>

      {/* On wrong answer: NEVER reveal the solution or explanation — show only a non-spoiler hint + Try Again */}
      {!isCorrect ? (
        <>
          {detailMessage && (
            <p className="text-sm font-medium text-rose-300">{detailMessage}</p>
          )}
          <div className="text-sm leading-relaxed text-slate-200">
            <span className="font-semibold text-slate-50">{copy.hintLabel} </span>
            <MathText text={hint} />
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{copy.tryAgain}</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{hasNext ? copy.skipNext : copy.finishArea}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="text-sm leading-relaxed text-slate-200">
            <span className="font-semibold text-slate-50">{copy.explanationLabel} </span>
            <MathText text={explanation} />
          </div>
          <div className="pt-1">
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200"
            >
              <span>{hasNext ? copy.nextTask : copy.finishArea}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
