import type {
  Exercise,
  LearningProgress,
  LevelInfo,
  ModuleId,
} from '../types/mathplay';

export const TOTAL_MAX_POINTS = 40;
export const PASSING_SCORE_PERCENT = 60;

export const LEVEL_TABLE: LevelInfo[] = [
  {
    level: 1,
    title: { en: 'Foundations Start', de: 'Grundlagen-Start' },
    minPoints: 0,
    nextPoints: 6,
  },
  {
    level: 2,
    title: { en: 'Function Explorer', de: 'Funktionen-Kenner' },
    minPoints: 6,
    nextPoints: 14,
  },
  {
    level: 3,
    title: { en: 'Graph Analyst', de: 'Graphen-Analyst' },
    minPoints: 14,
    nextPoints: 22,
  },
  {
    level: 4,
    title: { en: 'Transformation Pro', de: 'Transformations-Profi' },
    minPoints: 22,
    nextPoints: 30,
  },
  {
    level: 5,
    title: { en: 'Function Master', de: 'Funktions-Meister' },
    minPoints: 30,
    nextPoints: 38,
  },
  {
    level: 6,
    title: { en: 'Calculus Expert', de: 'Analysis-Experte' },
    minPoints: 38,
    nextPoints: null,
  },
];

/**
 * Points per task across the 26-exercise curriculum (total = exactly 40 points):
 * - Graph Matching (13 tasks): 1 point each (2 points for quadratic standard form) -> 14 points
 * - Graph Drawing & Drag & Drop (13 tasks): 2 points each -> 26 points
 */
export function getPointsForExercise(exercise: Exercise): number {
  if (typeof exercise.points === 'number') {
    return exercise.points;
  }
  return exercise.type === 'graph-matching' ? 1 : 2;
}

export function getMaxPossiblePoints(exercises: Exercise[]): number {
  return exercises.reduce((sum, ex) => sum + getPointsForExercise(ex), 0);
}

export function calculateEarnedPoints(solvedIds: string[], exercises: Exercise[]): number {
  const solvedSet = new Set(solvedIds);
  return exercises.reduce(
    (sum, ex) => (solvedSet.has(ex.id) ? sum + getPointsForExercise(ex) : sum),
    0
  );
}

export function calculateScorePercent(solvedIds: string[], exercises: Exercise[]): number {
  if (exercises.length === 0) return 0;
  const maxPoints = getMaxPossiblePoints(exercises);
  if (maxPoints === 0) return 0;
  const earned = calculateEarnedPoints(solvedIds, exercises);
  return Math.min(100, Math.round((earned * 100) / maxPoints));
}

export function getLevelInfo(points: number): LevelInfo {
  let current = LEVEL_TABLE[0];
  for (const entry of LEVEL_TABLE) {
    if (points >= entry.minPoints) {
      current = entry;
    }
  }
  return current;
}

export function computeCompletedModules(
  attemptedIds: string[],
  exercises: Exercise[]
): ModuleId[] {
  const attemptedSet = new Set(attemptedIds);
  const moduleIds: ModuleId[] = ['functions', 'shifting', 'reflection'];
  return moduleIds.filter((modId) => {
    const modExercises = exercises.filter((ex) => ex.moduleId === modId);
    return modExercises.length > 0 && modExercises.every((ex) => attemptedSet.has(ex.id));
  });
}

export function evaluateScormLessonStatus(
  progress: LearningProgress,
  exercises: Exercise[]
): 'incomplete' | 'completed' | 'passed' {
  const allThreeDone =
    progress.completedModules.includes('functions') &&
    progress.completedModules.includes('shifting') &&
    progress.completedModules.includes('reflection');

  if (!allThreeDone) {
    return 'incomplete';
  }

  const scorePercent = calculateScorePercent(progress.solvedIds, exercises);
  return scorePercent >= PASSING_SCORE_PERCENT ? 'passed' : 'completed';
}
