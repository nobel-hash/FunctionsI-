import { SCORM } from 'pipwerks-scorm-api-wrapper';
import type { Exercise, LearningProgress } from '../types/mathplay';
import { createInitialProgress } from '../utils/progress';
import {
  calculateEarnedPoints,
  evaluateScormLessonStatus,
  getMaxPossiblePoints,
  TOTAL_MAX_POINTS,
} from '../utils/scoring';
import {
  deserializeSuspendData,
  formatLessonLocation,
  SCORM_SUSPEND_DATA_MAX_LENGTH,
  serializeSuspendData,
} from './scormProgress';

const STORAGE_KEY = 'mathplay_standalone_progress_v4';

interface Scorm12RawAPI {
  LMSInitialize: (param: string) => string | boolean;
  LMSFinish: (param: string) => string | boolean;
  LMSGetValue: (param: string) => string;
  LMSSetValue: (param: string, value: string) => string | boolean;
  LMSCommit: (param: string) => string | boolean;
}

interface ScormAdapter {
  init: () => boolean;
  get: (parameter: string) => string;
  set: (parameter: string, value: string) => boolean;
  save: () => boolean;
  quit: () => boolean;
}

function findWindowScorm12API(win: Window | null): Scorm12RawAPI | null {
  if (!win) return null;
  let current: Window | null = win;
  let attempts = 0;

  while (current && attempts < 12) {
    attempts++;
    try {
      const candidate = (current as unknown as { API?: Scorm12RawAPI }).API;
      if (candidate && typeof candidate.LMSInitialize === 'function') {
        return candidate;
      }
      if (!current.parent || current.parent === current) {
        break;
      }
      current = current.parent;
    } catch {
      break;
    }
  }

  try {
    if (win.opener) {
      return findWindowScorm12API(win.opener as Window);
    }
  } catch {
    // cross-origin opener
  }
  return null;
}

function createLocalFallbackAdapter(): ScormAdapter {
  let api: Scorm12RawAPI | null = null;
  let active = false;

  return {
    init: () => {
      if (typeof window === 'undefined') return false;
      api = findWindowScorm12API(window);
      if (!api) return false;
      const result = api.LMSInitialize('');
      active = result === 'true' || result === true;
      return active;
    },
    get: (param: string) => {
      if (!api || !active) return '';
      return String(api.LMSGetValue(param) ?? '');
    },
    set: (param: string, value: string) => {
      if (!api || !active) return false;
      const result = api.LMSSetValue(param, String(value));
      return result === 'true' || result === true;
    },
    save: () => {
      if (!api || !active) return false;
      const result = api.LMSCommit('');
      return result === 'true' || result === true;
    },
    quit: () => {
      if (!api || !active) return false;
      const result = api.LMSFinish('');
      active = false;
      return result === 'true' || result === true;
    },
  };
}

function resolveAdapter(): ScormAdapter {
  if (SCORM && typeof SCORM.init === 'function') {
    return {
      init: () => {
        try {
          SCORM.version = '1.2';
          SCORM.handleCompletionStatus = false;
          SCORM.handleExitMode = false;
          if (SCORM.debug) {
            SCORM.debug.isActive = false;
          }
          return Boolean(SCORM.init());
        } catch {
          return false;
        }
      },
      get: (param: string) => {
        try {
          const val = SCORM.get(param);
          return val === null || val === undefined || val === 'null' ? '' : String(val);
        } catch {
          return '';
        }
      },
      set: (param: string, value: string) => {
        try {
          return Boolean(SCORM.set(param, String(value)));
        } catch {
          return false;
        }
      },
      save: () => {
        try {
          return Boolean(SCORM.save());
        } catch {
          return false;
        }
      },
      quit: () => {
        try {
          return Boolean(SCORM.quit());
        } catch {
          return false;
        }
      },
    };
  }
  return createLocalFallbackAdapter();
}

// Singleton state protects against React Strict Mode double-mount and duplicate termination
let activeAdapter: ScormAdapter | null = null;
let initialized = false;
let connected = false;
let terminated = false;
let customTestAdapter: ScormAdapter | null = null;

/**
 * Allows automated tests to inject a mock SCORM 1.2 adapter cleanly.
 */
export function setScormAdapterForTests(adapter: ScormAdapter | null): void {
  customTestAdapter = adapter;
  activeAdapter = null;
  initialized = false;
  connected = false;
  terminated = false;
}

export function isSCORMConnected(): boolean {
  return connected && !terminated;
}

export function getRuntimeMode(): 'scorm' | 'standalone' {
  return isSCORMConnected() ? 'scorm' : 'standalone';
}

/**
 * Initializes SCORM 1.2 session exactly once (React Strict Mode safe).
 * Falls back cleanly to standalone LocalStorage mode when no LMS API is present.
 */
export function initializeSCORM(): boolean {
  if (initialized) {
    return connected;
  }
  initialized = true;
  terminated = false;

  // Prefer injected test adapter, otherwise pipwerks with local fallback
  const primary = customTestAdapter ?? resolveAdapter();
  const hasApi = typeof window !== 'undefined' ? Boolean(findWindowScorm12API(window)) : false;

  if (customTestAdapter || hasApi) {
    if (primary.init()) {
      activeAdapter = primary;
      connected = true;
    } else if (!customTestAdapter) {
      const fallback = createLocalFallbackAdapter();
      if (fallback.init()) {
        activeAdapter = fallback;
        connected = true;
      }
    }
  }

  if (connected && activeAdapter) {
    activeAdapter.set('cmi.core.score.min', '0');
    activeAdapter.set('cmi.core.score.max', String(TOTAL_MAX_POINTS));
    const existingStatus = activeAdapter.get('cmi.core.lesson_status');
    if (!existingStatus || existingStatus === 'not attempted' || existingStatus === 'unknown') {
      activeAdapter.set('cmi.core.lesson_status', 'incomplete');
    }
    activeAdapter.save();
  }

  return connected;
}

export function getSCORMValue(parameter: string): string {
  if (!isSCORMConnected() || !activeAdapter) {
    return '';
  }
  return activeAdapter.get(parameter);
}

export function setSCORMValue(parameter: string, value: string): boolean {
  if (!isSCORMConnected() || !activeAdapter) {
    return false;
  }
  return activeAdapter.set(parameter, String(value));
}

export function saveSCORMData(): boolean {
  if (!isSCORMConnected() || !activeAdapter) {
    return false;
  }
  return activeAdapter.save();
}

export function terminateSCORM(): boolean {
  if (!connected || terminated || !activeAdapter) {
    return false;
  }
  terminated = true;
  try {
    activeAdapter.set('cmi.core.exit', 'suspend');
    activeAdapter.save();
    return activeAdapter.quit();
  } finally {
    connected = false;
  }
}

export function saveProgress(
  progress: LearningProgress,
  allExercises: Exercise[]
): boolean {
  const suspendData = serializeSuspendData(progress, allExercises);
  if (suspendData.length > SCORM_SUSPEND_DATA_MAX_LENGTH) {
    console.warn('MathPlay: suspend_data überschreitet das SCORM-1.2-Limit von 4096 Zeichen.');
  }

  if (isSCORMConnected()) {
    const maxPoints = getMaxPossiblePoints(allExercises);
    const earnedPoints = calculateEarnedPoints(progress.solvedIds, allExercises);
    const status = evaluateScormLessonStatus(progress, allExercises);
    const location = formatLessonLocation(progress);

    setSCORMValue('cmi.core.score.min', '0');
    setSCORMValue('cmi.core.score.max', String(maxPoints));
    setSCORMValue('cmi.core.score.raw', String(earnedPoints));
    setSCORMValue('cmi.core.lesson_location', location);
    setSCORMValue('cmi.core.lesson_status', status);
    setSCORMValue('cmi.suspend_data', suspendData);
    return saveSCORMData();
  }

  // LocalStorage fallback strictly in Standalone mode
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, suspendData);
      return true;
    }
  } catch {
    // ignore storage quota errors
  }
  return false;
}

export function restoreProgress(allExercises: Exercise[]): LearningProgress {
  if (isSCORMConnected()) {
    const raw = getSCORMValue('cmi.suspend_data');
    const restored = deserializeSuspendData(raw, allExercises);
    if (restored) {
      return restored;
    }
    return createInitialProgress();
  }

  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const restored = deserializeSuspendData(raw, allExercises);
      if (restored) {
        return restored;
      }
    }
  } catch {
    // ignore storage errors
  }

  return createInitialProgress();
}

export function resetSavedProgress(allExercises: Exercise[]): LearningProgress {
  const fresh = createInitialProgress();
  saveProgress(fresh, allExercises);
  return fresh;
}
