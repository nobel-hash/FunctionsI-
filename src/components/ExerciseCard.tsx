import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { Exercise, LearningProgress, ModuleId } from '../types/mathplay';
import {
  EXERCISE_TYPES,
  getModuleById,
  getNextModuleId,
  MODULE_FORMULAS,
} from '../data';
import { t, UI_STRINGS, type Language } from '../i18n/translations';
import { MODULE_THEMES } from '../utils/theme';
import { MultipleChoice } from '../exercises/MultipleChoice';
import { GraphMatching } from '../exercises/GraphMatching';
import { DragAndDrop } from '../exercises/DragAndDrop';
import { GraphDrawing } from '../exercises/GraphDrawing';
import { Feedback } from './Feedback';
import { MathFormula, MathText } from './MathFormula';
import { ProgressBar } from './ProgressBar';
import { getLevelInfo, getPointsForExercise, TOTAL_MAX_POINTS } from '../utils/scoring';

interface ExerciseCardProps {
  lang: Language;
  moduleId: ModuleId;
  exercises: Exercise[];
  currentIndex: number;
  progress: LearningProgress;
  onSelectIndex: (index: number) => void;
  onRecordAnswer: (
    exercise: Exercise,
    isCorrect: boolean
  ) => { awardedPoints: number; leveledUp: boolean; newLevel: number };
  onCompleteModule: () => void;
  onBackToDashboard: () => void;
  onStartNextModule: (nextModuleId: ModuleId) => void;
}

export function ExerciseCard({
  lang,
  moduleId,
  exercises,
  currentIndex,
  progress,
  onSelectIndex,
  onRecordAnswer,
  onCompleteModule,
  onBackToDashboard,
  onStartNextModule,
}: ExerciseCardProps) {
  const copy = UI_STRINGS[lang].exerciseCard;
  const mod = getModuleById(moduleId);
  const theme = MODULE_THEMES[moduleId];
  const formulas = MODULE_FORMULAS[moduleId];

  const safeIndex = Math.min(Math.max(0, currentIndex), Math.max(0, exercises.length - 1));
  const exercise = exercises[safeIndex];
  const typeMeta = EXERCISE_TYPES.find((et) => et.id === exercise?.type);

  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [detailMessage, setDetailMessage] = useState<string | undefined>(undefined);
  const [awardedPoints, setAwardedPoints] = useState(0);
  const [leveledUp, setLeveledUp] = useState(false);
  const [newLevelTitle, setNewLevelTitle] = useState<string | undefined>(undefined);
  const [moduleFinished, setModuleFinished] = useState(false);
  const [showFormulas, setShowFormulas] = useState(false);
  const [retryVersion, setRetryVersion] = useState(0);

  // Reset per-exercise interaction state whenever exercise changes
  useEffect(() => {
    setSubmitted(false);
    setIsCorrect(null);
    setDetailMessage(undefined);
    setAwardedPoints(0);
    setLeveledUp(false);
    setNewLevelTitle(undefined);
    setRetryVersion(0);
  }, [exercise?.id]);

  useEffect(() => {
    setModuleFinished(false);
    setShowFormulas(false);
  }, [moduleId]);

  if (!exercise) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center space-y-4">
        <p className="text-slate-400">{copy.emptyMessage}</p>
        <button
          type="button"
          onClick={onBackToDashboard}
          className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-white"
        >
          {copy.backOverview}
        </button>
      </div>
    );
  }

  const exercisePoints = getPointsForExercise(exercise);

  const handleSubmit = (correct: boolean, detail?: string) => {
    setSubmitted(true);
    setIsCorrect(correct);
    setDetailMessage(detail);
    const outcome = onRecordAnswer(exercise, correct);
    setAwardedPoints(outcome.awardedPoints);
    setLeveledUp(outcome.leveledUp);
    if (outcome.leveledUp) {
      setNewLevelTitle(t(getLevelInfo(progress.points + outcome.awardedPoints).title, lang));
    }
  };

  const handleAllowRetry = () => {
    setSubmitted(false);
    setIsCorrect(null);
    setDetailMessage(undefined);
  };

  const handleRetryFromFeedback = () => {
    setSubmitted(false);
    setIsCorrect(null);
    setDetailMessage(undefined);
    setRetryVersion((v) => v + 1);
  };

  const handleNext = () => {
    if (safeIndex < exercises.length - 1) {
      onSelectIndex(safeIndex + 1);
    } else {
      onCompleteModule();
      setModuleFinished(true);
    }
  };

  const solvedInModule = exercises.filter((e) => progress.solvedIds.includes(e.id)).length;
  const isCurrentSolved = progress.solvedIds.includes(exercise.id);
  const nextModuleId = getNextModuleId(moduleId);
  const nextModule = nextModuleId ? getModuleById(nextModuleId) : null;

  if (moduleFinished) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 space-y-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-7 w-7 text-emerald-400 shrink-0" aria-hidden="true" />
            <div>
              <p className={`text-xs font-semibold ${theme.text}`}>
                {copy.areaPrefix} {mod.number} · {t(mod.title, lang)}
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-slate-50">
                {copy.areaCompletedTitle}
              </h1>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-300">
            {copy.areaCompletedSummary(
              solvedInModule,
              exercises.length,
              progress.points,
              TOTAL_MAX_POINTS
            )}
          </p>

          <ProgressBar
            value={solvedInModule}
            max={exercises.length}
            fillClass={theme.barFill}
            label={copy.areaResultLabel}
          />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {nextModule && (
              <button
                type="button"
                onClick={() => onStartNextModule(nextModule.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 ${theme.bg}`}
              >
                <span>{copy.continueWith(t(nextModule.shortTitle, lang))}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {copy.backOverview}
            </button>
            <button
              type="button"
              onClick={() => {
                setModuleFinished(false);
                onSelectIndex(0);
              }}
              className="text-sm font-medium text-slate-400 hover:text-slate-100 px-2 py-2"
            >
              {copy.repeatArea}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-5 px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Navigation & Formula Toggle Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {copy.backOverview}
        </button>

        <div className="flex items-center gap-4">
          <span className="font-mono text-xs tabular-nums text-slate-400">
            {copy.totalPoints(progress.points, TOTAL_MAX_POINTS)}
          </span>
          <button
            type="button"
            onClick={() => setShowFormulas((prev) => !prev)}
            aria-expanded={showFormulas}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.formulasButton}</span>
            {showFormulas ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Formula Reference */}
      {showFormulas && (
        <section
          aria-label={copy.formulasAria}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {formulas.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 space-y-1"
            >
              <p className="text-xs text-slate-400">{t(item.label, lang)}</p>
              <div className="overflow-x-auto text-sm text-slate-100">
                <MathFormula latex={item.latex} />
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Sequential Task Switcher Strip */}
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="navigation"
        aria-label={copy.taskNavAria}
      >
        {exercises.map((ex, idx) => {
          const isCurrent = idx === safeIndex;
          const isSolved = progress.solvedIds.includes(ex.id);
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => onSelectIndex(idx)}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={copy.taskAria(idx + 1, isSolved)}
              className={`flex h-8 w-8 items-center justify-center rounded-md border font-mono text-xs font-medium transition-colors ${
                isCurrent
                  ? 'border-slate-100 bg-slate-100 text-slate-950'
                  : isSolved
                    ? 'border-emerald-500/40 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-900/50'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-100'
              }`}
            >
              {isSolved && !isCurrent ? <Check className="h-3.5 w-3.5" /> : idx + 1}
            </button>
          );
        })}
      </div>

      {/* Main Exercise Card */}
      <article className="rounded-xl border border-slate-800 bg-slate-900 p-6 sm:p-8 space-y-6">
        {/* Clean Unboxed Metadata Header */}
        <div className="space-y-4 border-b border-slate-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-slate-400">
              <span className={`font-semibold ${theme.text}`}>
                {copy.areaPrefix} {mod.number} · {t(mod.title, lang)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{typeMeta ? t(typeMeta.label, lang) : ''}</span>
            </div>
            <div className="flex items-center gap-3 font-mono tabular-nums text-slate-400">
              <span>{copy.taskCounter(safeIndex + 1, exercises.length)}</span>
              <span aria-hidden="true" className="text-slate-700">
                |
              </span>
              <span className={isCurrentSolved ? 'text-emerald-400 font-semibold' : ''}>
                {isCurrentSolved
                  ? copy.pointsEarned(exercisePoints)
                  : copy.pointsValue(exercisePoints)}
              </span>
            </div>
          </div>

          <ProgressBar
            value={safeIndex + (submitted && isCorrect ? 1 : 0)}
            max={exercises.length}
            fillClass={theme.barFill}
            showPercent={false}
          />

          <div className="space-y-2 pt-1">
            <h1 className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
              {t(exercise.title, lang)}
            </h1>
            <p className="text-base leading-relaxed text-slate-300">
              <MathText text={t(exercise.prompt, lang)} />
            </p>
          </div>
        </div>

        {/* Interactive Exercise Body */}
        <div>
          {exercise.type === 'multiple-choice' && (
            <MultipleChoice
              key={exercise.id}
              exercise={exercise}
              lang={lang}
              curveColor={theme.curveColor}
              accentBgClass={theme.bg}
              accentBorderClass={theme.activeBorder}
              submitted={submitted}
              isCorrect={isCorrect}
              retryVersion={retryVersion}
              onSubmit={(ok) => handleSubmit(ok)}
              onAllowRetry={handleAllowRetry}
            />
          )}

          {exercise.type === 'graph-matching' && (
            <GraphMatching
              key={exercise.id}
              exercise={exercise}
              lang={lang}
              curveColor={theme.curveColor}
              accentBgClass={theme.bg}
              accentBorderClass={theme.activeBorder}
              submitted={submitted}
              isCorrect={isCorrect}
              retryVersion={retryVersion}
              onSubmit={(ok) => handleSubmit(ok)}
              onAllowRetry={handleAllowRetry}
            />
          )}

          {exercise.type === 'drag-and-drop' && (
            <DragAndDrop
              key={exercise.id}
              exercise={exercise}
              lang={lang}
              curveColor={theme.curveColor}
              accentBgClass={theme.bg}
              accentBorderClass={theme.activeBorder}
              submitted={submitted}
              retryVersion={retryVersion}
              onSubmit={(ok) => handleSubmit(ok)}
            />
          )}

          {exercise.type === 'graph-drawing' && (
            <GraphDrawing
              key={exercise.id}
              exercise={exercise}
              lang={lang}
              curveColor={theme.curveColor}
              accentBgClass={theme.bg}
              submitted={submitted}
              onSubmit={(ok, detail) => handleSubmit(ok, detail)}
              onAllowRetry={handleAllowRetry}
            />
          )}
        </div>

        {/* Automatic Evaluation Feedback (Hint + Retry on wrong, Explanation + Next on correct) */}
        {submitted && isCorrect !== null && (
          <Feedback
            lang={lang}
            isCorrect={isCorrect}
            hint={t(exercise.hint, lang)}
            explanation={t(exercise.explanation, lang)}
            detailMessage={detailMessage}
            awardedPoints={awardedPoints}
            leveledUp={leveledUp}
            newLevelTitle={newLevelTitle}
            hasNext={safeIndex < exercises.length - 1}
            onRetry={handleRetryFromFeedback}
            onNext={handleNext}
          />
        )}
      </article>
    </div>
  );
}
