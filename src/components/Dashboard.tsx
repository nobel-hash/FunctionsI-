import { RotateCcw } from 'lucide-react';
import type { Exercise, LearningProgress, ModuleId } from '../types/mathplay';
import { MODULES } from '../data';
import { t, UI_STRINGS, type Language } from '../i18n/translations';
import { getModuleStats } from '../utils/progress';
import {
  calculateScorePercent,
  getLevelInfo,
  getMaxPossiblePoints,
  PASSING_SCORE_PERCENT,
} from '../utils/scoring';
import { ModuleCard } from './ModuleCard';
import { ProgressBar } from './ProgressBar';

interface DashboardProps {
  lang: Language;
  progress: LearningProgress;
  allExercises: Exercise[];
  onOpenModule: (moduleId: ModuleId) => void;
  onResetProgress: () => void;
}

export function Dashboard({
  lang,
  progress,
  allExercises,
  onOpenModule,
  onResetProgress,
}: DashboardProps) {
  const copy = UI_STRINGS[lang].dashboard;
  const levelInfo = getLevelInfo(progress.points);
  const scorePercent = calculateScorePercent(progress.solvedIds, allExercises);
  const maxPoints = getMaxPossiblePoints(allExercises);
  const passingPoints = Math.ceil((maxPoints * PASSING_SCORE_PERCENT) / 100);
  const hasStarted = progress.attemptedIds.length > 0 || progress.points > 0;

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Clean 4-Column Progress Strip */}
      <section
        aria-label={copy.progressAriaLabel}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-3">
          <p className="text-xs font-medium text-slate-400">{copy.overallProgress}</p>
          <p className="font-mono text-2xl font-semibold tabular-nums text-slate-50">
            {progress.solvedIds.length}{' '}
            <span className="text-sm font-normal text-slate-400">/ {allExercises.length}</span>
          </p>
          <ProgressBar
            value={progress.solvedIds.length}
            max={allExercises.length}
            fillClass="bg-slate-100"
            showPercent={false}
          />
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-1.5">
          <p className="text-xs font-medium text-slate-400">{copy.pointsAndLevel}</p>
          <p className="font-mono text-2xl font-semibold tabular-nums text-slate-50">
            {progress.points}{' '}
            <span className="text-sm font-normal text-slate-400">
              / {maxPoints} {copy.ptsShort}
            </span>
          </p>
          <p className="text-xs text-slate-300">
            {copy.levelPrefix} {levelInfo.level} · {t(levelInfo.title, lang)}
            {levelInfo.nextPoints !== null && (
              <span className="font-mono tabular-nums text-slate-500">
                {' '}
                {copy.nextFrom(levelInfo.nextPoints)}
              </span>
            )}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-1.5">
          <p className="text-xs font-medium text-slate-400">{copy.answeredTasks}</p>
          <div className="flex items-baseline gap-4 font-mono text-2xl font-semibold tabular-nums">
            <span className="text-emerald-400">{progress.correctCount}</span>
            <span className="text-sm font-normal text-slate-600">/</span>
            <span className="text-rose-400">{progress.wrongCount}</span>
          </div>
          <p className="text-xs text-slate-400">{copy.correctWrongSub}</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-1.5">
          <p className="text-xs font-medium text-slate-400">{copy.overallScore}</p>
          <p className="font-mono text-2xl font-semibold tabular-nums text-slate-50">
            {scorePercent} %
          </p>
          <p className="text-xs text-slate-400">
            {copy.completedAreas(progress.completedModules.length, passingPoints)}
          </p>
        </div>
      </section>

      {/* Three Topic Modules — Clean Overview without Hero Text or Milestones */}
      <section aria-labelledby="modules-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 id="modules-heading" className="text-xl font-semibold tracking-tight text-slate-50">
              {copy.topicAreas}
            </h1>
            <p className="text-xs text-slate-400">
              {copy.topicAreasSummary(allExercises.length, maxPoints)}
            </p>
          </div>

          {hasStarted && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-100 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.resetProgress}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MODULES.map((mod) => {
            const stats = getModuleStats(mod.id, progress, allExercises);
            return (
              <ModuleCard
                key={mod.id}
                lang={lang}
                module={mod}
                solvedCount={stats.solved}
                totalCount={stats.total}
                earnedPoints={stats.earnedPoints}
                maxPoints={stats.maxPoints}
                isCompleted={progress.completedModules.includes(mod.id)}
                onOpen={() => onOpenModule(mod.id)}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
