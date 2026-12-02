import { describe, expect, it, beforeEach, vi } from 'vitest';
import {
  ALL_EXERCISES,
  getExercisesForModule,
  getModuleById,
  getNextModuleId,
  MODULES,
} from '../data';
import {
  buildSpecFromControlPoints,
  evaluateFunctionSpec,
} from '../graph/functionPlotter';
import { validateDrawnGraph } from '../graph/graphValidation';
import {
  validateDragAndDrop,
  validateGraphMatching,
} from '../utils/exerciseValidation';
import {
  calculateEarnedPoints,
  calculateScorePercent,
  evaluateScormLessonStatus,
  getLevelInfo,
  getMaxPossiblePoints,
  getPointsForExercise,
  TOTAL_MAX_POINTS,
} from '../utils/scoring';
import { createInitialProgress, recordExerciseAttempt } from '../utils/progress';
import {
  deserializeSuspendData,
  SCORM_SUSPEND_DATA_MAX_LENGTH,
  serializeSuspendData,
} from '../scorm/scormProgress';
import {
  getRuntimeMode,
  getSCORMValue,
  initializeSCORM,
  isSCORMConnected,
  restoreProgress,
  saveProgress,
  setScormAdapterForTests,
  terminateSCORM,
} from '../scorm/scormService';
import type { GraphDrawingExercise } from '../types/mathplay';

describe('Aufgabendatenbank (26 Aufgaben = 40 Punkte), Zweisprachigkeit & Bereichsstruktur', () => {
  it('enthält exakt 26 Aufgaben (8 + 9 + 9) mit exakt 40 Gesamtpunkten', () => {
    expect(MODULES.map((m) => m.id)).toEqual(['functions', 'shifting', 'reflection']);
    expect(ALL_EXERCISES.length).toBe(26);
    expect(getMaxPossiblePoints(ALL_EXERCISES)).toBe(TOTAL_MAX_POINTS);
    expect(TOTAL_MAX_POINTS).toBe(40);

    const uniqueIds = new Set(ALL_EXERCISES.map((ex) => ex.id));
    expect(uniqueIds.size).toBe(26);

    // Bereich 1: 8 Aufgaben (3x Graphen zuordnen [4 Pkt] + 5x Graphen zeichnen [10 Pkt] = 14 Pkt)
    const fnList = getExercisesForModule('functions');
    expect(getModuleById('functions').allowedTypes).toEqual(['graph-matching', 'graph-drawing']);
    expect(fnList.length).toBe(8);
    expect(fnList.filter((e) => e.type === 'graph-matching').length).toBe(3);
    // Cubic Polynomial (fn-gm-m-3) wurde entfernt
    expect(fnList.some((e) => e.id === 'fn-gm-m-3')).toBe(false);
    const fnDrawing = fnList.filter(
      (e): e is GraphDrawingExercise => e.type === 'graph-drawing'
    );
    expect(fnDrawing.length).toBe(5);
    // Mehrheit der Zeichenaufgaben in Bereich 1 sind einfache quadratische Funktionen (Grad 2)
    expect(fnDrawing.filter((e) => e.drawMode === 'quadratic').length).toBe(4);
    expect(getMaxPossiblePoints(fnList)).toBe(14);

    // Bereich 2: 9 Aufgaben (6x Graphen zuordnen [6 Pkt] + 3x Drag & Drop [6 Pkt] = 12 Pkt)
    const shList = getExercisesForModule('shifting');
    expect(getModuleById('shifting').allowedTypes).toEqual(['graph-matching', 'drag-and-drop']);
    expect(shList.length).toBe(9);
    expect(shList.filter((e) => e.type === 'graph-matching').length).toBe(6);
    expect(shList.filter((e) => e.type === 'drag-and-drop').length).toBe(3);
    // Entfernte Aufgaben (insb. "Scheitelpunkte ablesen" sh-dd-l-3) dürfen nicht enthalten sein
    expect(shList.some((e) => e.id === 'sh-dd-l-3')).toBe(false);
    expect(getMaxPossiblePoints(shList)).toBe(12);

    // Bereich 3: 9 Aufgaben (4x Graphen zuordnen [4 Pkt] + 5x Graphen zeichnen [10 Pkt] = 14 Pkt)
    const rfList = getExercisesForModule('reflection');
    expect(getModuleById('reflection').allowedTypes).toEqual(['graph-matching', 'graph-drawing']);
    expect(rfList.length).toBe(9);
    expect(rfList.filter((e) => e.type === 'graph-matching').length).toBe(4);
    expect(rfList.filter((e) => e.type === 'graph-drawing').length).toBe(5);
    expect(getMaxPossiblePoints(rfList)).toBe(14);

    // Sequenzielle Bereichsreihenfolge
    expect(getNextModuleId('functions')).toBe('shifting');
    expect(getNextModuleId('shifting')).toBe('reflection');
    expect(getNextModuleId('reflection')).toBeNull();
  });

  it('verrät in den Überschriften von Bereich 2 und 3 weder Verschiebungsrichtung noch Spiegelachse', () => {
    const shiftSpoilerPattern = /\b(right|left|upward|downward|rechts|links|oben|unten)\b/i;
    for (const ex of getExercisesForModule('shifting')) {
      expect(shiftSpoilerPattern.test(ex.title.en), `${ex.id} title.en: ${ex.title.en}`).toBe(false);
      expect(shiftSpoilerPattern.test(ex.title.de), `${ex.id} title.de: ${ex.title.de}`).toBe(false);
    }

    const reflectSpoilerPattern = /(x-axis|y-axis|both axes|double|x-achse|y-achse|beiden achsen|doppel)/i;
    for (const ex of getExercisesForModule('reflection')) {
      expect(reflectSpoilerPattern.test(ex.title.en), `${ex.id} title.en: ${ex.title.en}`).toBe(false);
      expect(reflectSpoilerPattern.test(ex.title.de), `${ex.id} title.de: ${ex.title.de}`).toBe(false);
    }
  });

  it('bietet für alle 26 Aufgaben vollständige englische und deutsche Texte sowie Hinweise', () => {
    for (const ex of ALL_EXERCISES) {
      expect(ex.title.en.trim().length, `${ex.id} title.en`).toBeGreaterThan(0);
      expect(ex.title.de.trim().length, `${ex.id} title.de`).toBeGreaterThan(0);
      expect(ex.prompt.en.trim().length, `${ex.id} prompt.en`).toBeGreaterThan(0);
      expect(ex.prompt.de.trim().length, `${ex.id} prompt.de`).toBeGreaterThan(0);
      expect(ex.hint.en.trim().length, `${ex.id} hint.en`).toBeGreaterThan(0);
      expect(ex.hint.de.trim().length, `${ex.id} hint.de`).toBeGreaterThan(0);
      expect(ex.explanation.en.trim().length, `${ex.id} explanation.en`).toBeGreaterThan(0);
      expect(ex.explanation.de.trim().length, `${ex.id} explanation.de`).toBeGreaterThan(0);
    }
  });

  it('besitzt für alle 10 Zeichenaufgaben gültige Zielgraphen und abweichende Startpunkte', () => {
    const drawingExercises = ALL_EXERCISES.filter(
      (ex): ex is GraphDrawingExercise => ex.type === 'graph-drawing'
    );
    expect(drawingExercises.length).toBe(10);

    for (const ex of drawingExercises) {
      const initialSpec = buildSpecFromControlPoints(ex.drawMode, ex.initialPoints);
      const initialCheck = validateDrawnGraph(initialSpec, ex.targetSpec, ex.boundingBox);
      expect(
        initialCheck.isCorrect,
        `Startpunkte von ${ex.id} dürfen nicht bereits die Ziel-Lösung sein`
      ).toBe(false);

      const exactCheck = validateDrawnGraph(ex.targetSpec, ex.targetSpec, ex.boundingBox);
      expect(exactCheck.isCorrect, `Zielgraph von ${ex.id} muss sich selbst validieren`).toBe(
        true
      );
    }
  });
});

describe('Mathematische Funktionsauswertung & Graphenvalidierung', () => {
  it('wertet Betrags-, Vorzeichen-, Wurzel- und gebrochen-rationale Funktionen korrekt aus', () => {
    expect(evaluateFunctionSpec({ kind: 'abs', a: 1, h: 2, k: -1 }, -1)).toBe(2);
    expect(evaluateFunctionSpec({ kind: 'sgn', a: 1, h: 0, k: 0 }, -5)).toBe(-1);
    expect(evaluateFunctionSpec({ kind: 'sgn', a: 1, h: 0, k: 0 }, 0)).toBe(0);
    expect(evaluateFunctionSpec({ kind: 'sgn', a: 1, h: 0, k: 0 }, 3.2)).toBe(1);
    expect(evaluateFunctionSpec({ kind: 'sqrt', a: 1, h: 2, k: 0, dir: 1 }, 1)).toBeNull();
    expect(evaluateFunctionSpec({ kind: 'sqrt', a: 1, h: 2, k: 0, dir: 1 }, 6)).toBe(2);
    expect(evaluateFunctionSpec({ kind: 'sqrt', a: -1, h: 0, k: 0, dir: -1 }, -4)).toBe(-2);
    expect(evaluateFunctionSpec({ kind: 'reciprocal', a: 2, h: 1, k: 1 }, 1)).toBeNull();
    expect(evaluateFunctionSpec({ kind: 'reciprocal', a: 2, h: 1, k: 1 }, 3)).toBe(2);
    expect(evaluateFunctionSpec({ kind: 'cbrt', a: 1, h: 0, k: 0 }, -8)).toBeCloseTo(-2, 6);
  });

  it('validiert verschobene und gespiegelte Graphen aus Kontrollpunkten exakt', () => {
    const paraSpec = buildSpecFromControlPoints('quadratic', [
      { x: -2, y: -1 },
      { x: -3, y: -2 },
    ]);
    expect(
      validateDrawnGraph(paraSpec, { kind: 'quadratic', a: -1, h: -2, k: -1 }).isCorrect
    ).toBe(true);
    expect(
      validateDrawnGraph(paraSpec, { kind: 'quadratic', a: 1, h: -2, k: -1 }).isCorrect
    ).toBe(false);

    const sqrtSpec = buildSpecFromControlPoints('sqrt', [
      { x: 0, y: 0 },
      { x: -4, y: -2 },
    ]);
    expect(
      validateDrawnGraph(sqrtSpec, { kind: 'sqrt', a: -1, h: 0, k: 0, dir: -1 }).isCorrect
    ).toBe(true);
    expect(
      validateDrawnGraph(sqrtSpec, { kind: 'sqrt', a: 1, h: 0, k: 0, dir: -1 }).isCorrect
    ).toBe(false);
  });
});

describe('Auswertung der Aufgabentypen', () => {
  it('prüft Graphen zuordnen und Drag & Drop korrekt', () => {
    const gm = ALL_EXERCISES.find((e) => e.id === 'sh-gm-l-1');
    expect(gm && gm.type === 'graph-matching').toBe(true);
    if (gm && gm.type === 'graph-matching') {
      expect(validateGraphMatching(gm, gm.correctGraphId)).toBe(true);
      expect(validateGraphMatching(gm, 'g1')).toBe(false);
    }

    const dd = ALL_EXERCISES.find((e) => e.id === 'sh-dd-l-1');
    expect(dd && dd.type === 'drag-and-drop').toBe(true);
    if (dd && dd.type === 'drag-and-drop') {
      const correctMap = Object.fromEntries(dd.targets.map((t) => [t.id, t.correctItemId]));
      expect(validateDragAndDrop(dd, correctMap).isCorrect).toBe(true);
      expect(validateDragAndDrop(dd, { ...correctMap, t1: 'left' }).isCorrect).toBe(false);
    }
  });
});

describe('40-Punkte-System, Retry für volle Punktzahl & SCORM-Bewertungslogik', () => {
  it('vergibt nach Fehlversuch beim erfolgreichen Neuversuch trotzdem die volle Punktzahl', () => {
    let progress = createInitialProgress();
    const matchEx = ALL_EXERCISES.find((e) => e.type === 'graph-matching')!;
    const drawEx = ALL_EXERCISES.find((e) => e.type === 'graph-drawing')!;

    expect(getPointsForExercise(matchEx)).toBe(1);
    expect(getPointsForExercise(drawEx)).toBe(2);

    // Falscher Versuch bei Zeichenaufgabe -> 0 Punkte, aber noch nicht gelöst
    const wrongAttempt = recordExerciseAttempt(progress, drawEx, false, ALL_EXERCISES);
    expect(wrongAttempt.awardedPoints).toBe(0);
    expect(wrongAttempt.nextProgress.solvedIds).not.toContain(drawEx.id);
    expect(wrongAttempt.nextProgress.wrongCount).toBe(1);
    progress = wrongAttempt.nextProgress;

    // Zweiter Versuch korrekt -> volle 2 Punkte werden gutgeschrieben
    const retryCorrect = recordExerciseAttempt(progress, drawEx, true, ALL_EXERCISES);
    expect(retryCorrect.awardedPoints).toBe(2);
    expect(retryCorrect.nextProgress.points).toBe(2);
    expect(retryCorrect.nextProgress.solvedIds).toContain(drawEx.id);
    progress = retryCorrect.nextProgress;

    // Erneutes Lösen derselben Aufgabe vergibt keine Doppelpunkte
    const duplicate = recordExerciseAttempt(progress, drawEx, true, ALL_EXERCISES);
    expect(duplicate.awardedPoints).toBe(0);
    expect(duplicate.nextProgress.points).toBe(2);

    // Korrekte Matching-Aufgabe -> +1 Punkt
    const matchResult = recordExerciseAttempt(progress, matchEx, true, ALL_EXERCISES);
    expect(matchResult.awardedPoints).toBe(1);
    expect(matchResult.nextProgress.points).toBe(3);

    expect(getLevelInfo(6).level).toBe(2);
    expect(getLevelInfo(40).level).toBe(6);
    expect(evaluateScormLessonStatus(matchResult.nextProgress, ALL_EXERCISES)).toBe('incomplete');
  });

  it('wertet Bestehen ab 24/40 Punkten (60 %) und 40/40 (100 %) korrekt aus', () => {
    // 14 Matching (14 Pkt) + 4 Drawing (8 Pkt) = 22 Pkt (< 60 %) -> completed
    const lowIds = [
      ...ALL_EXERCISES.filter((e) => e.type === 'graph-matching').map((e) => e.id),
      ...ALL_EXERCISES.filter((e) => e.type === 'graph-drawing')
        .slice(0, 4)
        .map((e) => e.id),
    ];
    expect(calculateEarnedPoints(lowIds, ALL_EXERCISES)).toBe(22);
    const lowScoreDone = {
      ...createInitialProgress(),
      attemptedIds: ALL_EXERCISES.map((e) => e.id),
      solvedIds: lowIds,
      points: 22,
      completedModules: ['functions', 'shifting', 'reflection'] as (
        | 'functions'
        | 'shifting'
        | 'reflection'
      )[],
    };
    expect(calculateScorePercent(lowScoreDone.solvedIds, ALL_EXERCISES)).toBe(55);
    expect(evaluateScormLessonStatus(lowScoreDone, ALL_EXERCISES)).toBe('completed');

    // 14 Matching (14 Pkt) + 5 Drawing (10 Pkt) = 24 Pkt (60 %) -> passed
    const passIds = [
      ...ALL_EXERCISES.filter((e) => e.type === 'graph-matching').map((e) => e.id),
      ...ALL_EXERCISES.filter((e) => e.type === 'graph-drawing')
        .slice(0, 5)
        .map((e) => e.id),
    ];
    expect(calculateEarnedPoints(passIds, ALL_EXERCISES)).toBe(24);
    const passingDone = {
      ...createInitialProgress(),
      attemptedIds: ALL_EXERCISES.map((e) => e.id),
      solvedIds: passIds,
      points: 24,
      completedModules: ['functions', 'shifting', 'reflection'] as (
        | 'functions'
        | 'shifting'
        | 'reflection'
      )[],
    };
    expect(calculateScorePercent(passingDone.solvedIds, ALL_EXERCISES)).toBe(60);
    expect(evaluateScormLessonStatus(passingDone, ALL_EXERCISES)).toBe('passed');

    // Alle 26 Aufgaben -> 40 / 40 Punkte = 100 %
    const perfectDone = {
      ...createInitialProgress(),
      attemptedIds: ALL_EXERCISES.map((e) => e.id),
      solvedIds: ALL_EXERCISES.map((e) => e.id),
      points: 40,
      completedModules: ['functions', 'shifting', 'reflection'] as (
        | 'functions'
        | 'shifting'
        | 'reflection'
      )[],
    };
    expect(calculateEarnedPoints(perfectDone.solvedIds, ALL_EXERCISES)).toBe(40);
    expect(calculateScorePercent(perfectDone.solvedIds, ALL_EXERCISES)).toBe(100);
    expect(evaluateScormLessonStatus(perfectDone, ALL_EXERCISES)).toBe('passed');
  });
});

describe('SCORM 1.2 Persistenz, Kompaktheit & Lebenszyklus', () => {
  beforeEach(() => {
    setScormAdapterForTests(null);
  });

  it('serialisiert vollständigen Lernstand kompakt unter 4096 Zeichen und stellt ihn exakt wieder her', () => {
    const full = {
      ...createInitialProgress(),
      currentModule: 'shifting' as const,
      currentExerciseIndex: 6,
      points: 40,
      correctCount: 26,
      wrongCount: 3,
      level: 6,
      solvedIds: ALL_EXERCISES.map((e) => e.id),
      attemptedIds: ALL_EXERCISES.map((e) => e.id),
      completedModules: ['functions', 'shifting', 'reflection'] as (
        | 'functions'
        | 'shifting'
        | 'reflection'
      )[],
    };

    const encoded = serializeSuspendData(full, ALL_EXERCISES);
    expect(encoded.length).toBeLessThan(SCORM_SUSPEND_DATA_MAX_LENGTH);
    expect(encoded.length).toBeLessThan(250);

    const decoded = deserializeSuspendData(encoded, ALL_EXERCISES);
    expect(decoded).not.toBeNull();
    expect(decoded?.currentModule).toBe('shifting');
    expect(decoded?.currentExerciseIndex).toBe(6);
    expect(decoded?.points).toBe(40);
    expect(decoded?.solvedIds.length).toBe(26);
  });

  it('initialisiert, überträgt CMI-Daten auf 40-Punkte-Skala, stellt Fortschritt wieder her und beendet sauber', () => {
    const store: Record<string, string> = {};
    const initSpy = vi.fn(() => true);
    const saveSpy = vi.fn(() => true);
    const quitSpy = vi.fn(() => true);

    setScormAdapterForTests({
      init: initSpy,
      get: (k) => store[k] ?? '',
      set: (k, v) => {
        store[k] = v;
        return true;
      },
      save: saveSpy,
      quit: quitSpy,
    });

    expect(initializeSCORM()).toBe(true);
    expect(initializeSCORM()).toBe(true);
    expect(initSpy).toHaveBeenCalledTimes(1);
    expect(isSCORMConnected()).toBe(true);
    expect(getRuntimeMode()).toBe('scorm');

    const { nextProgress } = recordExerciseAttempt(
      createInitialProgress(),
      ALL_EXERCISES[0],
      true,
      ALL_EXERCISES
    );

    expect(saveProgress(nextProgress, ALL_EXERCISES)).toBe(true);
    expect(store['cmi.core.score.min']).toBe('0');
    expect(store['cmi.core.score.max']).toBe('40');
    expect(store['cmi.core.score.raw']).toBe(String(getPointsForExercise(ALL_EXERCISES[0])));
    expect(store['cmi.core.lesson_status']).toBe('incomplete');
    expect(store['cmi.core.lesson_location']).toBe('functions/1');
    expect(getSCORMValue('cmi.suspend_data').length).toBeGreaterThan(10);

    const restored = restoreProgress(ALL_EXERCISES);
    expect(restored.points).toBe(getPointsForExercise(ALL_EXERCISES[0]));
    expect(restored.solvedIds).toEqual(nextProgress.solvedIds);

    expect(terminateSCORM()).toBe(true);
    expect(terminateSCORM()).toBe(false);
    expect(store['cmi.core.exit']).toBe('suspend');
    expect(quitSpy).toHaveBeenCalledTimes(1);
    expect(isSCORMConnected()).toBe(false);
  });

  it('wechselt ohne SCORM-API automatisch in den Standalone-Modus', () => {
    expect(initializeSCORM()).toBe(false);
    expect(isSCORMConnected()).toBe(false);
    expect(getRuntimeMode()).toBe('standalone');
  });
});
