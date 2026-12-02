import type { LocalizedText } from '../i18n/translations';

export type ModuleId = 'functions' | 'shifting' | 'reflection';

export type ExerciseType =
  | 'multiple-choice'
  | 'graph-matching'
  | 'drag-and-drop'
  | 'graph-drawing';

export type DrawMode =
  | 'constant'
  | 'linear'
  | 'quadratic'
  | 'abs'
  | 'sqrt'
  | 'cubic'
  | 'reciprocal'
  | 'sgn';

export type FunctionSpec =
  | { kind: 'constant'; c: number }
  | { kind: 'linear'; m: number; b: number }
  | { kind: 'quadratic'; a: number; h: number; k: number }
  | { kind: 'abs'; a: number; h: number; k: number }
  | { kind: 'sgn'; a: number; h: number; k: number; flipX?: boolean }
  | { kind: 'cubic'; a: number; h: number; k: number }
  | { kind: 'poly'; coeffs: number[] }
  | { kind: 'reciprocal'; a: number; h: number; k: number }
  | { kind: 'rational'; num: number[]; den: number[]; poles: number[]; horizontalAsymptote?: number }
  | { kind: 'sqrt'; a: number; h: number; k: number; dir?: 1 | -1 }
  | { kind: 'cbrt'; a: number; h: number; k: number; dir?: 1 | -1 };

export interface Point2D {
  x: number;
  y: number;
}

export interface GraphSpec {
  id: string;
  spec: FunctionSpec;
  referenceSpec?: FunctionSpec;
  boundingBox?: [number, number, number, number];
  captionLatex?: string;
}

export interface BaseExercise {
  id: string;
  moduleId: ModuleId;
  type: ExerciseType;
  points?: number;
  title: LocalizedText;
  prompt: LocalizedText;
  hint: LocalizedText;
  explanation: LocalizedText;
}

export interface MultipleChoiceOption {
  id: string;
  text?: LocalizedText;
  latex?: string;
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'multiple-choice';
  multiSelect?: boolean;
  graph?: GraphSpec;
  options: MultipleChoiceOption[];
  correctOptionIds: string[];
}

export interface GraphMatchingExercise extends BaseExercise {
  type: 'graph-matching';
  targetLatex: string;
  graphs: GraphSpec[];
  correctGraphId: string;
}

export interface DragItem {
  id: string;
  label?: LocalizedText;
  latex?: string;
}

export interface DropTarget {
  id: string;
  label?: LocalizedText;
  latex?: string;
  graph?: GraphSpec;
  correctItemId: string;
}

export interface DragAndDropExercise extends BaseExercise {
  type: 'drag-and-drop';
  items: DragItem[];
  targets: DropTarget[];
}

export interface GraphDrawingExercise extends BaseExercise {
  type: 'graph-drawing';
  drawMode: DrawMode;
  targetSpec: FunctionSpec;
  targetLatex: string;
  referenceSpec?: FunctionSpec;
  referenceLatex?: string;
  initialPoints: Point2D[];
  pointLabels: LocalizedText[];
  boundingBox?: [number, number, number, number];
}

export type Exercise =
  | MultipleChoiceExercise
  | GraphMatchingExercise
  | DragAndDropExercise
  | GraphDrawingExercise;

export interface FormulaReferenceItem {
  label: LocalizedText;
  latex: string;
}

export interface ModuleDefinition {
  id: ModuleId;
  number: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  topics: LocalizedText[];
  accentColor: 'blue' | 'emerald' | 'violet';
  curveColor: string;
  allowedTypes: ExerciseType[];
}

export interface LearningProgress {
  currentModule: ModuleId;
  currentExerciseIndex: number;
  points: number;
  correctCount: number;
  wrongCount: number;
  level: number;
  solvedIds: string[];
  attemptedIds: string[];
  completedModules: ModuleId[];
  lastUpdated: number;
}

export interface LevelInfo {
  level: number;
  title: LocalizedText;
  minPoints: number;
  nextPoints: number | null;
}
