import type { FunctionSpec } from '../types/mathplay';
import type { GraphValidationReasonKey } from '../i18n/translations';
import { evaluateFunctionSpec } from './functionPlotter';

export interface GraphValidationResult {
  isCorrect: boolean;
  maxError: number;
  reasonKey?: GraphValidationReasonKey;
}

const DEFAULT_BOX: [number, number, number, number] = [-6, 6, 6, -6];

export function validateDrawnGraph(
  studentSpec: FunctionSpec,
  targetSpec: FunctionSpec,
  boundingBox: [number, number, number, number] = DEFAULT_BOX,
  tolerance = 0.25
): GraphValidationResult {
  const [xmin, ymax, xmax, ymin] = boundingBox;

  // Domain-critical checks first
  if (targetSpec.kind === 'sqrt' && studentSpec.kind === 'sqrt') {
    const targetDir = targetSpec.dir ?? 1;
    const studentDir = studentSpec.dir ?? 1;
    if (targetDir !== studentDir) {
      return {
        isCorrect: false,
        maxError: Infinity,
        reasonKey: 'sqrt_direction',
      };
    }
    if (
      Math.abs(studentSpec.h - targetSpec.h) > tolerance ||
      Math.abs(studentSpec.k - targetSpec.k) > tolerance
    ) {
      return {
        isCorrect: false,
        maxError: Math.hypot(studentSpec.h - targetSpec.h, studentSpec.k - targetSpec.k),
        reasonKey: 'sqrt_start',
      };
    }
  }

  if (targetSpec.kind === 'reciprocal' && studentSpec.kind === 'reciprocal') {
    if (
      Math.abs(studentSpec.h - targetSpec.h) > tolerance ||
      Math.abs(studentSpec.k - targetSpec.k) > tolerance
    ) {
      return {
        isCorrect: false,
        maxError: Math.hypot(studentSpec.h - targetSpec.h, studentSpec.k - targetSpec.k),
        reasonKey: 'reciprocal_asymptotes',
      };
    }
  }

  if (targetSpec.kind === 'sgn' && studentSpec.kind === 'sgn') {
    if (Math.abs(studentSpec.h - targetSpec.h) > tolerance) {
      return {
        isCorrect: false,
        maxError: Math.abs(studentSpec.h - targetSpec.h),
        reasonKey: 'sgn_jump',
      };
    }
    const leftX = targetSpec.h - 2;
    const rightX = targetSpec.h + 2;
    const sL = evaluateFunctionSpec(studentSpec, leftX);
    const tL = evaluateFunctionSpec(targetSpec, leftX);
    const sM = evaluateFunctionSpec(studentSpec, targetSpec.h);
    const tM = evaluateFunctionSpec(targetSpec, targetSpec.h);
    const sR = evaluateFunctionSpec(studentSpec, rightX);
    const tR = evaluateFunctionSpec(targetSpec, rightX);

    const err = Math.max(
      Math.abs((sL ?? 0) - (tL ?? 0)),
      Math.abs((sM ?? 0) - (tM ?? 0)),
      Math.abs((sR ?? 0) - (tR ?? 0))
    );
    return {
      isCorrect: err <= tolerance,
      maxError: err,
      reasonKey: err <= tolerance ? undefined : 'sgn_values',
    };
  }

  // Sample across visible x range
  const sampleCount = 48;
  let compared = 0;
  let maxError = 0;

  for (let i = 0; i <= sampleCount; i++) {
    const x = xmin + 0.25 + ((xmax - xmin - 0.5) * i) / sampleCount;
    const targetVal = evaluateFunctionSpec(targetSpec, x);
    const studentVal = evaluateFunctionSpec(studentSpec, x);

    if (targetVal === null && studentVal === null) {
      continue;
    }

    // If near a vertical pole of reciprocal/rational, skip extreme values outside viewport
    if (targetVal !== null && (targetVal > ymax + 2 || targetVal < ymin - 2)) {
      continue;
    }

    if (targetVal === null || studentVal === null) {
      return {
        isCorrect: false,
        maxError: Infinity,
        reasonKey: 'domain_mismatch',
      };
    }

    const diff = Math.abs(studentVal - targetVal);
    // Allow proportional tolerance where slopes are very steep (cubic/parabola far from vertex)
    const allowed = Math.max(tolerance, Math.abs(targetVal) * 0.05);
    if (diff > maxError) {
      maxError = diff;
    }
    if (diff > allowed) {
      return {
        isCorrect: false,
        maxError: diff,
        reasonKey: 'curve_mismatch',
      };
    }
    compared++;
  }

  if (compared < 5) {
    return {
      isCorrect: false,
      maxError: Infinity,
      reasonKey: 'insufficient_sample',
    };
  }

  return {
    isCorrect: true,
    maxError,
  };
}
