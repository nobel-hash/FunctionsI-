export type Language = 'en' | 'de';

export interface LocalizedText {
  en: string;
  de: string;
}

export function t(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export type GraphValidationReasonKey =
  | 'sqrt_direction'
  | 'sqrt_start'
  | 'reciprocal_asymptotes'
  | 'sgn_jump'
  | 'sgn_values'
  | 'domain_mismatch'
  | 'curve_mismatch'
  | 'insufficient_sample';

export const GRAPH_VALIDATION_REASONS: Record<GraphValidationReasonKey, LocalizedText> = {
  sqrt_direction: {
    en: 'Check which side of the starting point the domain extends toward.',
    de: 'Prüfe, in welche Richtung sich der Definitionsbereich ab dem Startpunkt erstreckt.',
  },
  sqrt_start: {
    en: 'The starting point of the root function is not in the right position yet.',
    de: 'Der Startpunkt der Wurzelfunktion liegt noch nicht an der richtigen Position.',
  },
  reciprocal_asymptotes: {
    en: 'The vertical pole or horizontal asymptote does not match yet.',
    de: 'Die Polstelle oder die waagerechte Asymptote stimmt noch nicht.',
  },
  sgn_jump: {
    en: 'The jump position of the sign function is not in the right spot yet.',
    de: 'Die Sprungstelle der Vorzeichenfunktion liegt noch nicht korrekt.',
  },
  sgn_values: {
    en: 'The function values on the left, at, or right of the jump do not match yet.',
    de: 'Die Funktionswerte links, an oder rechts von der Sprungstelle weichen noch ab.',
  },
  domain_mismatch: {
    en: 'The domain of your graph does not match the target function yet.',
    de: 'Der Definitionsbereich deines Graphen stimmt noch nicht mit der gesuchten Funktion überein.',
  },
  curve_mismatch: {
    en: 'The shape or position of your curve still differs from the target function.',
    de: 'Der Verlauf oder die Lage deines Graphen weicht noch von der gesuchten Funktion ab.',
  },
  insufficient_sample: {
    en: 'Your graph could not be evaluated reliably in the visible coordinate window.',
    de: 'Der Graph konnte im sichtbaren Bereich nicht ausreichend ausgewertet werden.',
  },
};

export const UI_STRINGS = {
  en: {
    nav: {
      overview: 'Overview',
      resume: 'Resume learning',
      mainNavLabel: 'Main navigation',
      mobileNavLabel: 'Mobile navigation',
      languageToggleLabel: 'Switch language',
    },
    dashboard: {
      progressAriaLabel: 'Learning progress',
      overallProgress: 'Overall Progress',
      pointsAndLevel: 'Points & Level',
      ptsShort: 'pts',
      levelPrefix: 'Level',
      nextFrom: (pts: number) => `(next at ${pts})`,
      answeredTasks: 'Answered Exercises',
      correctWrongSub: 'Correct · Wrong attempts',
      overallScore: 'Overall Score',
      completedAreas: (done: number, passingPts: number) =>
        `Completed areas: ${done} of 3 (pass from ${passingPts} pts)`,
      topicAreas: 'Topic Areas',
      topicAreasSummary: (count: number, maxPts: number) =>
        `3 topic areas · Sequential exercises · ${count} tasks (${maxPts} points)`,
      resetProgress: 'Reset progress',
    },
    moduleCard: {
      areaPrefix: 'Area',
      completed: 'Completed',
      progressLabel: 'Progress',
      ptsLabel: (solvedPts: number, totalPts: number) => `${solvedPts} / ${totalPts} pts`,
      tasksLabel: (solved: number, total: number) => `${solved} / ${total} solved`,
      startCta: 'Start exercises',
      continueCta: 'Continue exercises',
      repeatCta: 'Repeat area',
    },
    exerciseCard: {
      backOverview: 'Overview',
      totalPoints: (pts: number, max: number) => `Total: ${pts} / ${max} pts`,
      formulasButton: 'Formulas',
      formulasAria: 'Formula reference',
      taskNavAria: 'Exercise sequence in this area',
      taskAria: (n: number, solved: boolean) => `Task ${n}${solved ? ' (solved)' : ''}`,
      areaPrefix: 'Area',
      taskCounter: (cur: number, total: number) => `Task ${cur} of ${total}`,
      pointsValue: (pts: number) => (pts === 1 ? '1 pt' : `${pts} pts`),
      pointsEarned: (pts: number) => `${pts}/${pts} pts`,
      emptyMessage: 'No exercises were found for this area.',
      areaCompletedTitle: 'Topic area completed',
      areaCompletedSummary: (
        solved: number,
        total: number,
        totalPoints: number,
        maxPoints: number
      ) =>
        `Your progress was saved automatically. You solved ${solved} of ${total} exercises in this area and currently have ${totalPoints} of ${maxPoints} points overall.`,
      areaResultLabel: 'Result in this area',
      continueWith: (title: string) => `Continue with "${title}"`,
      repeatArea: 'Repeat area',
    },
    feedback: {
      correctTitle: 'Correct',
      wrongTitle: 'Not quite right yet',
      awardedPoints: (pts: number) => (pts === 1 ? '+1 point' : `+${pts} points`),
      newLevel: (title: string) => `New level reached: ${title}`,
      hintLabel: 'Hint:',
      explanationLabel: 'Mathematical Explanation:',
      tryAgain: 'Try again',
      nextTask: 'Next exercise',
      skipNext: 'Skip to next',
      finishArea: 'Finish area',
    },
    graphMatching: {
      targetFunction: 'Target function',
      correctMatch: 'Correct match',
      wrongMatch: 'Not a match',
      checkSelection: 'Check answer',
      selectAria: (label: string) => `${label} option`,
    },
    dragAndDrop: {
      availableItems: 'Available items (drag or click & select a target)',
      reset: 'Reset',
      allAssigned:
        'All items are placed. You can check your answer now or adjust individual slots.',
      correct: 'Correct',
      wrong: 'Not right',
      clickToPlace: 'Click here to place',
      dragOrSelect: 'Drag item here or select above',
      removeAssignment: 'Remove item',
      targetGraphAria: 'Target graph for matching',
      checkAnswer: 'Check matching',
      fixWrong: 'Adjust incorrect matches',
    },
    graphDrawing: {
      yourGraph: 'Your graph',
      referenceGraph: 'Original function f(x)',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      resetView: 'Center view',
      boardAria: 'Interactive coordinate system for drawing function graphs',
      targetGraph: 'Target graph',
      originalFunction: 'Original function:',
      controlPoints: 'Control points (drag on grid or fine-tune)',
      pointFallback: (idx: number) => `Point ${idx + 1}`,
      decreaseAxis: (label: string, axis: string) => `Decrease ${label} ${axis}`,
      increaseAxis: (label: string, axis: string) => `Increase ${label} ${axis}`,
      checkGraph: 'Check graph',
      reset: 'Reset',
      adjustAndRetry: 'Adjust graph & try again',
    },
    resetDialog: {
      title: 'Reset learning progress?',
      body: 'All earned points, solved exercises, and your current position will be cleared. This action cannot be undone.',
      cancel: 'Cancel',
      confirm: 'Reset',
    },
    footer: {
      brand: 'MathPlay · Interactive Mathematics Learning Platform',
      topics: 'Function Types · Shifting · Reflection',
    },
  },
  de: {
    nav: {
      overview: 'Übersicht',
      resume: 'Lernstand fortsetzen',
      mainNavLabel: 'Hauptnavigation',
      mobileNavLabel: 'Mobile Navigation',
      languageToggleLabel: 'Sprache wechseln',
    },
    dashboard: {
      progressAriaLabel: 'Lernfortschritt',
      overallProgress: 'Gesamtfortschritt',
      pointsAndLevel: 'Punkte & Lernlevel',
      ptsShort: 'Pkt.',
      levelPrefix: 'Level',
      nextFrom: (pts: number) => `(nächstes ab ${pts})`,
      answeredTasks: 'Beantwortete Aufgaben',
      correctWrongSub: 'Richtig gelöst · Fehlversuche',
      overallScore: 'Gesamtwertung',
      completedAreas: (done: number, passingPts: number) =>
        `Abgeschlossene Bereiche: ${done} von 3 (ab ${passingPts} Pkt. bestanden)`,
      topicAreas: 'Themenbereiche',
      topicAreasSummary: (count: number, maxPts: number) =>
        `3 Themenbereiche · Direkt nacheinander lösbar · ${count} Aufgaben (${maxPts} Punkte)`,
      resetProgress: 'Lernstand zurücksetzen',
    },
    moduleCard: {
      areaPrefix: 'Bereich',
      completed: 'Abgeschlossen',
      progressLabel: 'Fortschritt',
      ptsLabel: (solvedPts: number, totalPts: number) => `${solvedPts} / ${totalPts} Pkt.`,
      tasksLabel: (solved: number, total: number) => `${solved} / ${total} gelöst`,
      startCta: 'Aufgaben starten',
      continueCta: 'Aufgaben fortsetzen',
      repeatCta: 'Bereich wiederholen',
    },
    exerciseCard: {
      backOverview: 'Übersicht',
      totalPoints: (pts: number, max: number) => `Gesamt: ${pts} / ${max} Pkt.`,
      formulasButton: 'Formelübersicht',
      formulasAria: 'Formelübersicht',
      taskNavAria: 'Aufgabenfolge in diesem Bereich',
      taskAria: (n: number, solved: boolean) => `Aufgabe ${n}${solved ? ' (gelöst)' : ''}`,
      areaPrefix: 'Bereich',
      taskCounter: (cur: number, total: number) => `Aufgabe ${cur} von ${total}`,
      pointsValue: (pts: number) => (pts === 1 ? '1 Punkt' : `${pts} Punkte`),
      pointsEarned: (pts: number) => `${pts}/${pts} Pkt.`,
      emptyMessage: 'Für diesen Bereich wurden keine Aufgaben gefunden.',
      areaCompletedTitle: 'Themenbereich abgeschlossen',
      areaCompletedSummary: (
        solved: number,
        total: number,
        totalPoints: number,
        maxPoints: number
      ) =>
        `Dein Fortschritt wurde automatisch gespeichert. Du hast in diesem Bereich ${solved} von ${total} Aufgaben korrekt gelöst und stehst insgesamt bei ${totalPoints} von ${maxPoints} Punkten.`,
      areaResultLabel: 'Ergebnis in diesem Bereich',
      continueWith: (title: string) => `Weiter mit „${title}“`,
      repeatArea: 'Bereich wiederholen',
    },
    feedback: {
      correctTitle: 'Richtig gelöst',
      wrongTitle: 'Noch nicht korrekt',
      awardedPoints: (pts: number) => (pts === 1 ? '+1 Punkt' : `+${pts} Punkte`),
      newLevel: (title: string) => `Neues Level erreicht: ${title}`,
      hintLabel: 'Hinweis:',
      explanationLabel: 'Mathematische Erklärung:',
      tryAgain: 'Erneut versuchen',
      nextTask: 'Nächste Aufgabe',
      skipNext: 'Überspringen',
      finishArea: 'Bereich abschließen',
    },
    graphMatching: {
      targetFunction: 'Gesuchte Funktion',
      correctMatch: 'Richtig zugeordnet',
      wrongMatch: 'Nicht passend',
      checkSelection: 'Auswahl überprüfen',
      selectAria: (label: string) => `${label} zur Auswahl`,
    },
    dragAndDrop: {
      availableItems: 'Verfügbare Elemente (ziehen oder anklicken & Ziel wählen)',
      reset: 'Zurücksetzen',
      allAssigned:
        'Alle Elemente wurden zugeordnet. Du kannst deine Lösung jetzt überprüfen oder einzelne Felder ändern.',
      correct: 'Richtig',
      wrong: 'Noch nicht passend',
      clickToPlace: 'Hier klicken zum Einfügen',
      dragOrSelect: 'Element hierher ziehen oder oben auswählen',
      removeAssignment: 'Zuordnung entfernen',
      targetGraphAria: 'Zielgraph für Zuordnung',
      checkAnswer: 'Zuordnung überprüfen',
      fixWrong: 'Falsche Zuordnungen anpassen',
    },
    graphDrawing: {
      yourGraph: 'Dein Graph',
      referenceGraph: 'Ausgangsfunktion f(x)',
      zoomIn: 'Hineinzoomen',
      zoomOut: 'Herauszoomen',
      resetView: 'Ansicht zentrieren',
      boardAria: 'Interaktives Koordinatensystem zum Zeichnen von Funktionsgraphen',
      targetGraph: 'Gesuchter Graph',
      originalFunction: 'Ausgangsfunktion:',
      controlPoints: 'Kontrollpunkte (direkt ziehen oder feinjustieren)',
      pointFallback: (idx: number) => `Punkt ${idx + 1}`,
      decreaseAxis: (label: string, axis: string) => `${label} ${axis} verringern`,
      increaseAxis: (label: string, axis: string) => `${label} ${axis} erhöhen`,
      checkGraph: 'Graph überprüfen',
      reset: 'Zurücksetzen',
      adjustAndRetry: 'Graph anpassen & erneut prüfen',
    },
    resetDialog: {
      title: 'Lernstand wirklich zurücksetzen?',
      body: 'Alle bisher erreichten Punkte, gelösten Aufgaben und dein aktueller Fortschritt werden zurückgesetzt. Diese Aktion kann nicht rückgängig gemacht werden.',
      cancel: 'Abbrechen',
      confirm: 'Zurücksetzen',
    },
    footer: {
      brand: 'MathPlay · Interaktive Mathematik-Lernplattform',
      topics: 'Funktionstypen · Verschiebung · Spiegelung',
    },
  },
} as const;
