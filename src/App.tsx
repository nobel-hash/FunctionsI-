import { useCallback, useEffect, useRef, useState } from 'react';
import type { Exercise, LearningProgress, ModuleId } from './types/mathplay';
import { ALL_EXERCISES, getExercisesForModule } from './data';
import { UI_STRINGS, type Language } from './i18n/translations';
import {
  initializeSCORM,
  resetSavedProgress,
  restoreProgress,
  saveProgress,
  terminateSCORM,
} from './scorm/scormService';
import {
  createInitialProgress,
  recordExerciseAttempt,
  updateCurrentLocation,
} from './utils/progress';
import { Navbar, type AppView } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ExerciseCard } from './components/ExerciseCard';

export default function App() {
  // Default language on app start is English ('en')
  const [lang, setLang] = useState<Language>('en');
  const [progress, setProgress] = useState<LearningProgress>(() => createInitialProgress());
  const [view, setView] = useState<AppView>({ kind: 'dashboard' });
  const [confirmReset, setConfirmReset] = useState(false);

  const progressRef = useRef<LearningProgress>(progress);
  progressRef.current = progress;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // SCORM 1.2 lifecycle: initialize once (Strict Mode safe), restore progress, persist & terminate on page exit
  useEffect(() => {
    initializeSCORM();
    const restored = restoreProgress(ALL_EXERCISES);
    setProgress(restored);
    progressRef.current = restored;

    const handleUnload = () => {
      saveProgress(progressRef.current, ALL_EXERCISES);
      terminateSCORM();
    };

    window.addEventListener('beforeunload', handleUnload);
    window.addEventListener('pagehide', handleUnload);

    return () => {
      window.removeEventListener('beforeunload', handleUnload);
      window.removeEventListener('pagehide', handleUnload);
      // Do NOT call terminateSCORM() in React cleanup to remain React Strict Mode safe
    };
  }, []);

  const persistProgress = useCallback((next: LearningProgress) => {
    setProgress(next);
    progressRef.current = next;
    saveProgress(next, ALL_EXERCISES);
  }, []);

  const handleNavigateDashboard = useCallback(() => {
    saveProgress(progressRef.current, ALL_EXERCISES);
    setView({ kind: 'dashboard' });
  }, []);

  // Entering any module starts its sequential exercise run directly at the first unsolved task
  const handleNavigateModule = useCallback(
    (moduleId: ModuleId) => {
      const moduleExercises = getExercisesForModule(moduleId);
      const firstUnsolved = moduleExercises.findIndex(
        (ex) => !progressRef.current.solvedIds.includes(ex.id)
      );
      const startIndex = firstUnsolved >= 0 ? firstUnsolved : 0;
      const next = updateCurrentLocation(progressRef.current, moduleId, startIndex);
      persistProgress(next);
      setView({ kind: 'exercise', moduleId });
    },
    [persistProgress]
  );

  const handleResume = useCallback(() => {
    const p = progressRef.current;
    const moduleExercises = getExercisesForModule(p.currentModule);
    const clampedIndex = Math.min(
      Math.max(0, p.currentExerciseIndex),
      Math.max(0, moduleExercises.length - 1)
    );
    if (clampedIndex !== p.currentExerciseIndex) {
      persistProgress(updateCurrentLocation(p, p.currentModule, clampedIndex));
    }
    setView({ kind: 'exercise', moduleId: p.currentModule });
  }, [persistProgress]);

  const handleSelectExerciseIndex = useCallback(
    (index: number) => {
      const p = progressRef.current;
      const next = updateCurrentLocation(p, p.currentModule, index);
      persistProgress(next);
    },
    [persistProgress]
  );

  const handleRecordAnswer = useCallback(
    (exercise: Exercise, isCorrect: boolean) => {
      const { nextProgress, awardedPoints, leveledUp } = recordExerciseAttempt(
        progressRef.current,
        exercise,
        isCorrect,
        ALL_EXERCISES
      );
      persistProgress(nextProgress);
      return { awardedPoints, leveledUp, newLevel: nextProgress.level };
    },
    [persistProgress]
  );

  const handleCompleteModule = useCallback(() => {
    saveProgress(progressRef.current, ALL_EXERCISES);
  }, []);

  const handleConfirmReset = useCallback(() => {
    const fresh = resetSavedProgress(ALL_EXERCISES);
    setProgress(fresh);
    progressRef.current = fresh;
    setConfirmReset(false);
    setView({ kind: 'dashboard' });
  }, []);

  const currentModuleExercises = getExercisesForModule(progress.currentModule);
  const resetCopy = UI_STRINGS[lang].resetDialog;
  const footerCopy = UI_STRINGS[lang].footer;

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <Navbar
        lang={lang}
        activeView={view}
        onChangeLanguage={setLang}
        onNavigateDashboard={handleNavigateDashboard}
        onNavigateModule={handleNavigateModule}
        onResume={handleResume}
      />

      <main className="flex-1">
        {view.kind === 'dashboard' && (
          <Dashboard
            lang={lang}
            progress={progress}
            allExercises={ALL_EXERCISES}
            onOpenModule={handleNavigateModule}
            onResetProgress={() => setConfirmReset(true)}
          />
        )}

        {view.kind === 'exercise' && (
          <ExerciseCard
            lang={lang}
            moduleId={progress.currentModule}
            exercises={currentModuleExercises}
            currentIndex={progress.currentExerciseIndex}
            progress={progress}
            onSelectIndex={handleSelectExerciseIndex}
            onRecordAnswer={handleRecordAnswer}
            onCompleteModule={handleCompleteModule}
            onBackToDashboard={handleNavigateDashboard}
            onStartNextModule={handleNavigateModule}
          />
        )}
      </main>

      {/* Clean inline confirmation dialog for resetting progress (no window.confirm) */}
      {confirmReset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4">
            <h2 id="reset-dialog-title" className="text-lg font-semibold text-slate-50">
              {resetCopy.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-400">{resetCopy.body}</p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800"
              >
                {resetCopy.cancel}
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-500"
              >
                {resetCopy.confirm}
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-slate-800/80 bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span>{footerCopy.brand}</span>
          <span>{footerCopy.topics}</span>
        </div>
      </footer>
    </div>
  );
}
