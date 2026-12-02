import type { Exercise, LearningProgress, ModuleId } from '../types/mathplay';
import {
  computeCompletedModules,
  getLevelInfo,
  getPointsForExercise,
} from './scoring';

export function createInitialProgress(): LearningProgress {
  return {
    currentModule: 'functions',
    currentExerciseIndex: 0,
    points: 0,
    correctCount: 0,
    wrongCount: 0,
    level: 1,
    solvedIds: [],
    attemptedIds: [],
    completedModules: [],
    lastUpdated: Date.now(),
  };
}

export function recordExerciseAttempt(
  progress: LearningProgress,
  exercise: Exercise,
  isCorrect: boolean,
  allExercises: Exercise[]
): { nextProgress: LearningProgress; awardedPoints: number; leveledUp: boolean } {
  const alreadySolved = progress.solvedIds.includes(exercise.id);
  const solvedIds =
    isCorrect && !alreadySolved
      ? [...progress.solvedIds, exercise.id]
      : progress.solvedIds;

  const attemptedIds = progress.attemptedIds.includes(exercise.id)
    ? progress.attemptedIds
    : [...progress.attemptedIds, exercise.id];

  // Full points are always awarded once the exercise is solved correctly (even after prior wrong attempts)
  const awardedPoints = isCorrect && !alreadySolved ? getPointsForExercise(exercise) : 0;
  const points = progress.points + awardedPoints;
  const newLevelInfo = getLevelInfo(points);
  const leveledUp = newLevelInfo.level > progress.level;

  const completedModules = computeCompletedModules(attemptedIds, allExercises);

  const nextProgress: LearningProgress = {
    ...progress,
    points,
    correctCount: progress.correctCount + (isCorrect ? 1 : 0),
    wrongCount: progress.wrongCount + (isCorrect ? 0 : 1),
    level: newLevelInfo.level,
    solvedIds,
    attemptedIds,
    completedModules,
    lastUpdated: Date.now(),
  };

  return { nextProgress, awardedPoints, leveledUp };
}

export function updateCurrentLocation(
  progress: LearningProgress,
  moduleId: ModuleId,
  exerciseIndex: number
): LearningProgress {
  return {
    ...progress,
    currentModule: moduleId,
    currentExerciseIndex: Math.max(0, exerciseIndex),
    lastUpdated: Date.now(),
  };
}

export function getModuleStats(
  moduleId: ModuleId,
  progress: LearningProgress,
  allExercises: Exercise[]
): {
  total: number;
  solved: number;
  attempted: number;
  earnedPoints: number;
  maxPoints: number;
  percent: number;
} {
  const modExercises = allExercises.filter((ex) => ex.moduleId === moduleId);
  const solvedSet = new Set(progress.solvedIds);
  const attemptedSet = new Set(progress.attemptedIds);
  const solved = modExercises.filter((ex) => solvedSet.has(ex.id)).length;
  const attempted = modExercises.filter((ex) => attemptedSet.has(ex.id)).length;
  const maxPoints = modExercises.reduce((s, ex) => s + getPointsForExercise(ex), 0);
  const earnedPoints = modExercises.reduce(
    (s, ex) => (solvedSet.has(ex.id) ? s + getPointsForExercise(ex) : s),
    0
  );
  const total = modExercises.length;
  const percent = total > 0 ? Math.round((solved / total) * 100) : 0;
  return { total, solved, attempted, earnedPoints, maxPoints, percent };
}
