import type { Exercise, LearningProgress, ModuleId } from '../types/mathplay';
import { createInitialProgress } from '../utils/progress';
import {
  calculateEarnedPoints,
  computeCompletedModules,
  getLevelInfo,
} from '../utils/scoring';

export const SCORM_SUSPEND_DATA_MAX_LENGTH = 4096;

const MODULE_CODE: Record<ModuleId, number> = {
  functions: 0,
  shifting: 1,
  reflection: 2,
};
const CODE_MODULE: ModuleId[] = ['functions', 'shifting', 'reflection'];

interface CompactSuspendPayload {
  v: number;
  m: number;
  i: number;
  p: number;
  ok: number;
  err: number;
  lv: number;
  cm: number[];
  /** Hex bitmask encoding solved exercise indices relative to allExercises */
  s: string;
  /** Hex bitmask encoding attempted exercise indices relative to allExercises */
  a: string;
}

export function encodeBitmask(ids: string[], allExercises: Exercise[]): string {
  const idSet = new Set(ids);
  const total = allExercises.length;
  const nibbles: string[] = [];

  for (let i = 0; i < total; i += 4) {
    let val = 0;
    for (let bit = 0; bit < 4 && i + bit < total; bit++) {
      if (idSet.has(allExercises[i + bit].id)) {
        val |= 1 << bit;
      }
    }
    nibbles.push(val.toString(16));
  }
  return nibbles.join('');
}

export function decodeBitmask(hex: string, allExercises: Exercise[]): string[] {
  if (!hex || typeof hex !== 'string') return [];
  const ids: string[] = [];
  for (let nibbleIdx = 0; nibbleIdx < hex.length; nibbleIdx++) {
    const val = parseInt(hex[nibbleIdx], 16);
    if (Number.isNaN(val)) continue;
    for (let bit = 0; bit < 4; bit++) {
      const exIndex = nibbleIdx * 4 + bit;
      if (exIndex < allExercises.length && (val & (1 << bit)) !== 0) {
        ids.push(allExercises[exIndex].id);
      }
    }
  }
  return ids;
}

/**
 * Serializes LearningProgress into compact SCORM 1.2 suspend_data JSON (strictly <= 4096 chars).
 */
export function serializeSuspendData(
  progress: LearningProgress,
  allExercises: Exercise[]
): string {
  const payload: CompactSuspendPayload = {
    v: 2,
    m: MODULE_CODE[progress.currentModule] ?? 0,
    i: Math.max(0, progress.currentExerciseIndex),
    p: Math.max(0, Math.round(progress.points)),
    ok: Math.max(0, Math.round(progress.correctCount)),
    err: Math.max(0, Math.round(progress.wrongCount)),
    lv: Math.max(1, progress.level),
    cm: progress.completedModules.map((mod) => MODULE_CODE[mod]),
    s: encodeBitmask(progress.solvedIds, allExercises),
    a: encodeBitmask(progress.attemptedIds, allExercises),
  };

  const json = JSON.stringify(payload);
  if (json.length <= SCORM_SUSPEND_DATA_MAX_LENGTH) {
    return json;
  }

  const trimmed: CompactSuspendPayload = { ...payload, a: '' };
  return JSON.stringify(trimmed).slice(0, SCORM_SUSPEND_DATA_MAX_LENGTH);
}

/**
 * Restores LearningProgress from compact SCORM 1.2 suspend_data JSON.
 * Automatically migrates older v1 payloads to the 40-point sequential schema.
 */
export function deserializeSuspendData(
  raw: string | null | undefined,
  allExercises: Exercise[]
): LearningProgress | null {
  if (!raw || typeof raw !== 'string' || raw.trim() === '') {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<CompactSuspendPayload>;
    if (typeof parsed !== 'object' || parsed === null) return null;

    const base = createInitialProgress();
    const solvedIds = decodeBitmask(parsed.s ?? '', allExercises);
    const decodedAttempted = decodeBitmask(parsed.a ?? '', allExercises);
    const attemptedSet = new Set([...decodedAttempted, ...solvedIds]);
    const attemptedIds = Array.from(attemptedSet);

    // Derive points strictly from solved exercises on the 40-point scale
    const points = calculateEarnedPoints(solvedIds, allExercises);
    const computedCompleted = computeCompletedModules(attemptedIds, allExercises);
    const savedCompleted = Array.isArray(parsed.cm)
      ? parsed.cm
          .map((code) => CODE_MODULE[code])
          .filter((id): id is ModuleId => Boolean(id))
      : [];
    const mergedCompleted = Array.from(new Set([...computedCompleted, ...savedCompleted]));

    const currentModule = CODE_MODULE[parsed.m ?? 0] ?? 'functions';
    const modCount = allExercises.filter((ex) => ex.moduleId === currentModule).length;
    const rawIdx = typeof parsed.i === 'number' && parsed.i >= 0 ? Math.floor(parsed.i) : 0;
    const currentExerciseIndex = modCount > 0 ? Math.min(rawIdx, modCount - 1) : 0;

    return {
      ...base,
      currentModule,
      currentExerciseIndex,
      points,
      correctCount: typeof parsed.ok === 'number' && parsed.ok >= 0 ? parsed.ok : solvedIds.length,
      wrongCount: typeof parsed.err === 'number' && parsed.err >= 0 ? parsed.err : 0,
      level: getLevelInfo(points).level,
      solvedIds,
      attemptedIds,
      completedModules: mergedCompleted,
      lastUpdated: Date.now(),
    };
  } catch {
    return null;
  }
}

export function formatLessonLocation(progress: LearningProgress): string {
  return `${progress.currentModule}/${progress.currentExerciseIndex + 1}`;
}
