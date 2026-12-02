import type {
  Exercise,
  ExerciseType,
  FormulaReferenceItem,
  ModuleDefinition,
  ModuleId,
} from '../types/mathplay';
import type { LocalizedText } from '../i18n/translations';
import { functionExercises } from './functionExercises';
import { shiftingExercises } from './shiftingExercises';
import { reflectionExercises } from './reflectionExercises';

export const MODULES: ModuleDefinition[] = [
  {
    id: 'functions',
    number: '01',
    title: {
      en: 'Types of Functions',
      de: 'Verschiedene Arten von Funktionen',
    },
    shortTitle: {
      en: 'Functions',
      de: 'Funktionen',
    },
    subtitle: {
      en: 'Core function families and graphs',
      de: 'Grundtypen, Definitions- und Wertebereiche',
    },
    description: {
      en: 'Match and sketch core function types—focusing on quadratic parabolas along with absolute value and rational graphs.',
      de: 'Grundtypen von Funktionen sicher zuordnen und zeichnen – mit Schwerpunkt auf quadratischen Funktionen sowie Betrags- und Hyperbelgraphen.',
    },
    topics: [
      { en: '3× Graph Matching · 5× Graph Drawing', de: '3× Graphen zuordnen · 5× Graphen zeichnen' },
      { en: '8 exercises · 14 points', de: '8 Aufgaben · 14 Punkte' },
      {
        en: 'Quadratic parabolas, absolute value & hyperbolas',
        de: 'Quadratische Parabeln, Betrags- & Hyperbelfunktionen',
      },
    ],
    accentColor: 'blue',
    curveColor: '#60A5FA',
    allowedTypes: ['graph-matching', 'graph-drawing'],
  },
  {
    id: 'shifting',
    number: '02',
    title: {
      en: 'Shifting Functions',
      de: 'Verschiebung von Funktionen',
    },
    shortTitle: {
      en: 'Shifting',
      de: 'Verschiebung',
    },
    subtitle: {
      en: 'Vertical and horizontal translations',
      de: 'Vertikale und horizontale Translationen',
    },
    description: {
      en: 'Recognize vertical and horizontal graph shifts and connect shifting rules interactively through graph matching and drag & drop.',
      de: 'Verschobene Funktionsgraphen nach oben, unten, rechts und links erkennen und die Verschiebungsregeln interaktiv verknüpfen.',
    },
    topics: [
      { en: '6× Graph Matching · 3× Drag & Drop', de: '6× Graphen zuordnen · 3× Drag & Drop' },
      { en: '9 exercises · 12 points', de: '9 Aufgaben · 12 Punkte' },
      {
        en: 'Vertical: f(x) ± a · Horizontal: f(x ∓ a)',
        de: 'Vertikal: f(x) ± a · Horizontal: f(x ∓ a)',
      },
    ],
    accentColor: 'emerald',
    curveColor: '#34D399',
    allowedTypes: ['graph-matching', 'drag-and-drop'],
  },
  {
    id: 'reflection',
    number: '03',
    title: {
      en: 'Reflecting Functions',
      de: 'Spiegelung von Funktionen',
    },
    shortTitle: {
      en: 'Reflection',
      de: 'Spiegelung',
    },
    subtitle: {
      en: 'Axis and origin reflections',
      de: 'Achsen- und Punktspiegelungen',
    },
    description: {
      en: 'Identify and draw reflections across the x-axis, the y-axis, and combined point reflections through the origin.',
      de: 'Spiegelungen an der x-Achse, an der y-Achse sowie kombinierte Punktspiegelungen am Ursprung sicher zuordnen und zeichnen.',
    },
    topics: [
      { en: '4× Graph Matching · 5× Graph Drawing', de: '4× Graphen zuordnen · 5× Graphen zeichnen' },
      { en: '9 exercises · 14 points', de: '9 Aufgaben · 14 Punkte' },
      {
        en: 'Reflections: −f(x), f(−x), and −f(−x)',
        de: 'Spiegelungen: −f(x), f(−x) und −f(−x)',
      },
    ],
    accentColor: 'violet',
    curveColor: '#A78BFA',
    allowedTypes: ['graph-matching', 'graph-drawing'],
  },
];

export const MODULE_FORMULAS: Record<ModuleId, FormulaReferenceItem[]> = {
  functions: [
    {
      label: { en: 'Constant & linear function', de: 'Konstante & lineare Funktion' },
      latex: 'f(x) = c, \\quad f(x) = mx + b',
    },
    {
      label: { en: 'Absolute value & sign', de: 'Betrags- & Vorzeichenfunktion' },
      latex: '|x|, \\quad \\operatorname{sgn}(x) \\in \\{-1,0,1\\}',
    },
    {
      label: { en: 'Quadratic & polynomial', de: 'Quadratisch & ganzrational' },
      latex: 'a(x-h)^2+k, \\quad \\sum_{k=0}^{n} a_k x^k',
    },
    {
      label: { en: 'Rational & root functions', de: 'Gebrochen-rational & Wurzel' },
      latex: '\\dfrac{p(x)}{q(x)}, \\quad \\sqrt{x}, \\; \\sqrt[3]{x}',
    },
  ],
  shifting: [
    {
      label: { en: 'Shift upward (a > 0)', de: 'Verschiebung nach oben (a > 0)' },
      latex: 'g(x) = f(x) + a',
    },
    {
      label: { en: 'Shift downward (a > 0)', de: 'Verschiebung nach unten (a > 0)' },
      latex: 'g(x) = f(x) - a',
    },
    {
      label: { en: 'Shift right (a > 0)', de: 'Verschiebung nach rechts (a > 0)' },
      latex: 'g(x) = f(x - a)',
    },
    {
      label: { en: 'Shift left (a > 0)', de: 'Verschiebung nach links (a > 0)' },
      latex: 'g(x) = f(x + a)',
    },
  ],
  reflection: [
    {
      label: { en: 'Reflection across x-axis', de: 'Spiegelung an der x-Achse' },
      latex: 'g(x) = -f(x)',
    },
    {
      label: { en: 'Reflection across y-axis', de: 'Spiegelung an der y-Achse' },
      latex: 'g(x) = f(-x)',
    },
    {
      label: { en: 'Origin point reflection', de: 'Punktspiegelung am Ursprung' },
      latex: 'g(x) = -f(-x)',
    },
    {
      label: { en: 'Symmetry rules', de: 'Symmetriekriterien' },
      latex: 'f(-x)=f(x) \\;\\text{/}\\; f(-x)=-f(x)',
    },
  ],
};

export const EXERCISE_TYPES: Array<{
  id: ExerciseType;
  label: LocalizedText;
  shortLabel: LocalizedText;
}> = [
  {
    id: 'multiple-choice',
    label: { en: 'Multiple Choice', de: 'Multiple Choice' },
    shortLabel: { en: 'Multiple Choice', de: 'Multiple Choice' },
  },
  {
    id: 'graph-matching',
    label: { en: 'Graph Matching', de: 'Graphen zuordnen' },
    shortLabel: { en: 'Graph Matching', de: 'Graphen zuordnen' },
  },
  {
    id: 'drag-and-drop',
    label: { en: 'Drag & Drop', de: 'Drag & Drop' },
    shortLabel: { en: 'Drag & Drop', de: 'Drag & Drop' },
  },
  {
    id: 'graph-drawing',
    label: { en: 'Graph Drawing', de: 'Graphen zeichnen' },
    shortLabel: { en: 'Graph Drawing', de: 'Graphen zeichnen' },
  },
];

export const ALL_EXERCISES: Exercise[] = [
  ...functionExercises,
  ...shiftingExercises,
  ...reflectionExercises,
];

export function getModuleById(id: ModuleId): ModuleDefinition {
  return MODULES.find((m) => m.id === id) ?? MODULES[0];
}

export function getExercisesForModule(moduleId: ModuleId): Exercise[] {
  return ALL_EXERCISES.filter((ex) => ex.moduleId === moduleId);
}

export function getNextModuleId(moduleId: ModuleId): ModuleId | null {
  const idx = MODULES.findIndex((m) => m.id === moduleId);
  if (idx < 0 || idx >= MODULES.length - 1) return null;
  return MODULES[idx + 1].id;
}
