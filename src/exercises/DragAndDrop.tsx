import { useEffect, useMemo, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Check, GripVertical, RotateCcw, X } from 'lucide-react';
import type { DragAndDropExercise, DragItem, DropTarget } from '../types/mathplay';
import { t, UI_STRINGS, type Language } from '../i18n/translations';
import { GraphCanvas } from '../graph/GraphCanvas';
import { MathFormula, MathText } from '../components/MathFormula';
import { validateDragAndDrop } from '../utils/exerciseValidation';
import { deterministicShuffle } from '../utils/shuffle';

interface DragAndDropProps {
  exercise: DragAndDropExercise;
  lang: Language;
  curveColor: string;
  accentBgClass: string;
  accentBorderClass: string;
  submitted: boolean;
  retryVersion: number;
  onSubmit: (isCorrect: boolean) => void;
}

function DraggableChip({
  item,
  lang,
  isSelectedForTap,
  disabled,
  onClickSelect,
}: {
  item: DragItem;
  lang: Language;
  isSelectedForTap: boolean;
  disabled: boolean;
  onClickSelect: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.id,
    disabled,
  });

  const style = transform ? { transform: CSS.Translate.toString(transform) } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) onClickSelect();
      }}
      role="button"
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClickSelect();
        }
      }}
      className={`inline-flex min-h-[42px] cursor-grab items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors duration-150 active:cursor-grabbing touch-none select-none ${
        isDragging ? 'opacity-40' : ''
      } ${
        isSelectedForTap
          ? 'border-slate-100 bg-slate-100 text-slate-950'
          : 'border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-500 hover:bg-slate-800'
      }`}
    >
      <GripVertical className="h-4 w-4 shrink-0 opacity-50" aria-hidden="true" />
      <span>
        {item.latex ? (
          <MathFormula latex={item.latex} />
        ) : (
          <MathText text={item.label ? t(item.label, lang) : ''} />
        )}
      </span>
    </div>
  );
}

function DroppableSlot({
  target,
  lang,
  assignedItem,
  curveColor,
  resultState,
  accentBorderClass,
  hasTapSelection,
  submitted,
  onTapAssign,
  onClearSlot,
}: {
  target: DropTarget;
  lang: Language;
  assignedItem: DragItem | null;
  curveColor: string;
  resultState: 'correct' | 'wrong' | null;
  accentBorderClass: string;
  hasTapSelection: boolean;
  submitted: boolean;
  onTapAssign: () => void;
  onClearSlot: () => void;
}) {
  const copy = UI_STRINGS[lang].dragAndDrop;
  const { isOver, setNodeRef } = useDroppable({
    id: target.id,
    disabled: submitted,
  });

  let slotStyle = 'border-slate-800 bg-slate-950/50';
  if (isOver) {
    slotStyle = `${accentBorderClass} bg-slate-900 ring-2 ring-inset`;
  } else if (resultState === 'correct') {
    slotStyle = 'border-emerald-500/70 bg-emerald-950/35';
  } else if (resultState === 'wrong') {
    slotStyle = 'border-rose-500/70 bg-rose-950/35';
  } else if (hasTapSelection && !submitted) {
    slotStyle = 'border-slate-600 border-dashed bg-slate-900/70 hover:bg-slate-800/70';
  }

  return (
    <div
      ref={setNodeRef}
      onClick={() => {
        if (!submitted && hasTapSelection) {
          onTapAssign();
        }
      }}
      className={`flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors duration-150 ${slotStyle}`}
    >
      <div>
        {target.graph ? (
          <div className="pointer-events-none mb-2 w-full">
            <GraphCanvas
              spec={target.graph.spec}
              referenceSpec={target.graph.referenceSpec}
              boundingBox={target.graph.boundingBox}
              strokeColor={curveColor}
              height={170}
              ariaLabel={copy.targetGraphAria}
            />
          </div>
        ) : (
          <div className="text-sm font-medium text-slate-100">
            {target.latex ? (
              <MathFormula latex={target.latex} />
            ) : (
              <MathText text={target.label ? t(target.label, lang) : ''} />
            )}
          </div>
        )}
      </div>

      <div className="min-h-[44px] rounded-lg border border-dashed border-slate-700 bg-slate-900/80 p-2 flex items-center justify-between gap-2">
        {assignedItem ? (
          <>
            <span className="text-sm font-medium text-slate-100">
              {assignedItem.latex ? (
                <MathFormula latex={assignedItem.latex} />
              ) : (
                <MathText text={assignedItem.label ? t(assignedItem.label, lang) : ''} />
              )}
            </span>
            {!submitted ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClearSlot();
                }}
                aria-label={copy.removeAssignment}
                className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            ) : resultState === 'correct' ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 shrink-0">
                <Check className="h-4 w-4" aria-hidden="true" />
                {copy.correct}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-400 shrink-0">
                <X className="h-4 w-4" aria-hidden="true" />
                {copy.wrong}
              </span>
            )}
          </>
        ) : (
          <span className="text-xs text-slate-500">
            {hasTapSelection ? copy.clickToPlace : copy.dragOrSelect}
          </span>
        )}
      </div>
    </div>
  );
}

export function DragAndDrop({
  exercise,
  lang,
  curveColor,
  accentBgClass,
  accentBorderClass,
  submitted,
  retryVersion,
  onSubmit,
}: DragAndDropProps) {
  const copy = UI_STRINGS[lang].dragAndDrop;
  const [assignments, setAssignments] = useState<Record<string, string | null>>({});
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [tapSelectedId, setTapSelectedId] = useState<string | null>(null);
  const [perTargetResult, setPerTargetResult] = useState<Record<string, boolean> | null>(null);

  const orderedItems = useMemo(
    () => deterministicShuffle(exercise.items, `${exercise.id}-dd-items`),
    [exercise.id, exercise.items]
  );

  // When user clicks "Try again" in Feedback, clear only the wrong slots (preserving correct ones)
  useEffect(() => {
    if (retryVersion > 0 && perTargetResult) {
      setAssignments((prev) => {
        const next = { ...prev };
        for (const [targetId, ok] of Object.entries(perTargetResult)) {
          if (!ok) {
            next[targetId] = null;
          }
        }
        return next;
      });
      setPerTargetResult(null);
      setTapSelectedId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [retryVersion]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 8 } }),
    useSensor(KeyboardSensor)
  );

  const assignedItemIds = new Set(Object.values(assignments).filter(Boolean));
  const unassignedItems = orderedItems.filter((item) => !assignedItemIds.has(item.id));
  const allAssigned = exercise.targets.every((target) => Boolean(assignments[target.id]));

  const assignItemToTarget = (itemId: string, targetId: string) => {
    setAssignments((prev) => {
      const next: Record<string, string | null> = { ...prev };
      for (const key of Object.keys(next)) {
        if (next[key] === itemId) {
          next[key] = null;
        }
      }
      next[targetId] = itemId;
      return next;
    });
    setTapSelectedId(null);
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveDragId(String(event.active.id));
    setTapSelectedId(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragId(null);
    const { active, over } = event;
    if (!over) return;
    assignItemToTarget(String(active.id), String(over.id));
  };

  const handleConfirm = () => {
    if (!allAssigned || submitted) return;
    const validation = validateDragAndDrop(exercise, assignments);
    setPerTargetResult(validation.perTarget);
    onSubmit(validation.isCorrect);
  };

  const activeDragItem = exercise.items.find((i) => i.id === activeDragId) ?? null;
  const hasGraphs = exercise.targets.some((target) => Boolean(target.graph));

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="space-y-6">
        {/* Source Pool */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-slate-400">{copy.availableItems}</p>
            {!submitted && Object.values(assignments).some(Boolean) && (
              <button
                type="button"
                onClick={() => {
                  setAssignments({});
                  setTapSelectedId(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.reset}
              </button>
            )}
          </div>

          {unassignedItems.length > 0 ? (
            <div className="flex flex-wrap gap-2.5">
              {unassignedItems.map((item) => (
                <DraggableChip
                  key={item.id}
                  item={item}
                  lang={lang}
                  isSelectedForTap={tapSelectedId === item.id}
                  disabled={submitted}
                  onClickSelect={() =>
                    setTapSelectedId((prev) => (prev === item.id ? null : item.id))
                  }
                />
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500">{copy.allAssigned}</p>
          )}
        </div>

        {/* Target Slots */}
        <div
          className={`grid grid-cols-1 gap-4 ${
            hasGraphs ? 'md:grid-cols-3' : 'sm:grid-cols-2'
          }`}
        >
          {exercise.targets.map((target) => {
            const assignedId = assignments[target.id] ?? null;
            const assignedItem = exercise.items.find((i) => i.id === assignedId) ?? null;
            const resultState =
              submitted && perTargetResult
                ? perTargetResult[target.id]
                  ? 'correct'
                  : 'wrong'
                : null;

            return (
              <DroppableSlot
                key={target.id}
                target={target}
                lang={lang}
                assignedItem={assignedItem}
                curveColor={curveColor}
                resultState={resultState}
                accentBorderClass={accentBorderClass}
                hasTapSelection={Boolean(tapSelectedId)}
                submitted={submitted}
                onTapAssign={() => {
                  if (tapSelectedId) {
                    assignItemToTarget(tapSelectedId, target.id);
                  }
                }}
                onClearSlot={() =>
                  setAssignments((prev) => ({ ...prev, [target.id]: null }))
                }
              />
            );
          })}
        </div>

        {/* Confirm Button */}
        {!submitted && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!allAssigned}
              className={`inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 ${accentBgClass}`}
            >
              {copy.checkAnswer}
            </button>
          </div>
        )}
      </div>

      <DragOverlay>
        {activeDragItem ? (
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-2 text-sm font-medium text-slate-950 shadow-xl">
            <GripVertical className="h-4 w-4 opacity-70" aria-hidden="true" />
            {activeDragItem.latex ? (
              <MathFormula latex={activeDragItem.latex} />
            ) : (
              <MathText text={activeDragItem.label ? t(activeDragItem.label, lang) : ''} />
            )}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
