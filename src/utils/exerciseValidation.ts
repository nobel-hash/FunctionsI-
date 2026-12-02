import type {
  DragAndDropExercise,
  GraphMatchingExercise,
  MultipleChoiceExercise,
} from '../types/mathplay';

export function validateMultipleChoice(
  exercise: MultipleChoiceExercise,
  selectedOptionIds: string[]
): boolean {
  if (selectedOptionIds.length !== exercise.correctOptionIds.length) {
    return false;
  }
  const selectedSet = new Set(selectedOptionIds);
  return exercise.correctOptionIds.every((id) => selectedSet.has(id));
}

export function validateGraphMatching(
  exercise: GraphMatchingExercise,
  selectedGraphId: string | null
): boolean {
  return selectedGraphId !== null && selectedGraphId === exercise.correctGraphId;
}

export function validateDragAndDrop(
  exercise: DragAndDropExercise,
  assignments: Record<string, string | null>
): {
  isCorrect: boolean;
  perTarget: Record<string, boolean>;
} {
  const perTarget: Record<string, boolean> = {};
  let allCorrect = true;

  for (const target of exercise.targets) {
    const assigned = assignments[target.id] ?? null;
    const ok = assigned === target.correctItemId;
    perTarget[target.id] = ok;
    if (!ok) {
      allCorrect = false;
    }
  }

  return { isCorrect: allCorrect, perTarget };
}
