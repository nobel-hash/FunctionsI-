import type { DrawMode, FunctionSpec, Point2D } from '../types/mathplay';

export function evaluatePoly(coeffs: number[], x: number): number {
  let result = 0;
  let power = 1;
  for (let i = 0; i < coeffs.length; i++) {
    result += coeffs[i] * power;
    power *= x;
  }
  return result;
}

export function evaluateFunctionSpec(spec: FunctionSpec, x: number): number | null {
  switch (spec.kind) {
    case 'constant':
      return spec.c;
    case 'linear':
      return spec.m * x + spec.b;
    case 'quadratic':
      return spec.a * (x - spec.h) * (x - spec.h) + spec.k;
    case 'abs':
      return spec.a * Math.abs(x - spec.h) + spec.k;
    case 'sgn': {
      const shifted = (spec.flipX ? -1 : 1) * (x - spec.h);
      const eps = 1e-6;
      const signVal = Math.abs(shifted) < eps ? 0 : shifted > 0 ? 1 : -1;
      return spec.a * signVal + spec.k;
    }
    case 'cubic':
      return spec.a * Math.pow(x - spec.h, 3) + spec.k;
    case 'poly':
      return evaluatePoly(spec.coeffs, x);
    case 'reciprocal': {
      const denom = x - spec.h;
      if (Math.abs(denom) < 0.04) return null;
      return spec.a / denom + spec.k;
    }
    case 'rational': {
      const denom = evaluatePoly(spec.den, x);
      if (Math.abs(denom) < 0.04) return null;
      return evaluatePoly(spec.num, x) / denom;
    }
    case 'sqrt': {
      const dir = spec.dir ?? 1;
      const inside = dir * (x - spec.h);
      if (inside < -1e-6) return null;
      return spec.a * Math.sqrt(Math.max(0, inside)) + spec.k;
    }
    case 'cbrt': {
      const dir = spec.dir ?? 1;
      return spec.a * Math.cbrt(dir * (x - spec.h)) + spec.k;
    }
    default:
      return null;
  }
}

export function getAsymptotes(spec: FunctionSpec): { vertical: number[]; horizontal: number[] } {
  if (spec.kind === 'reciprocal') {
    return { vertical: [spec.h], horizontal: [spec.k] };
  }
  if (spec.kind === 'rational') {
    return {
      vertical: spec.poles,
      horizontal: spec.horizontalAsymptote !== undefined ? [spec.horizontalAsymptote] : [],
    };
  }
  return { vertical: [], horizontal: [] };
}

export function buildSpecFromControlPoints(drawMode: DrawMode, points: Point2D[]): FunctionSpec {
  const p0 = points[0] ?? { x: 0, y: 0 };
  const p1 = points[1] ?? { x: 1, y: 1 };

  switch (drawMode) {
    case 'constant':
      return { kind: 'constant', c: roundHalf(p0.y) };

    case 'linear': {
      const dx = p1.x - p0.x;
      if (Math.abs(dx) < 0.05) {
        return { kind: 'linear', m: 0, b: p0.y };
      }
      const m = (p1.y - p0.y) / dx;
      const b = p0.y - m * p0.x;
      return { kind: 'linear', m, b };
    }

    case 'quadratic': {
      const dx = p1.x - p0.x;
      const a = Math.abs(dx) < 0.05 ? 1 : (p1.y - p0.y) / (dx * dx);
      return { kind: 'quadratic', a, h: p0.x, k: p0.y };
    }

    case 'abs': {
      const dx = Math.abs(p1.x - p0.x);
      const a = dx < 0.05 ? 1 : (p1.y - p0.y) / dx;
      return { kind: 'abs', a, h: p0.x, k: p0.y };
    }

    case 'sqrt': {
      const dx = p1.x - p0.x;
      if (Math.abs(dx) < 0.05) {
        return { kind: 'sqrt', a: 1, h: p0.x, k: p0.y, dir: 1 };
      }
      const dir: 1 | -1 = dx > 0 ? 1 : -1;
      const a = (p1.y - p0.y) / Math.sqrt(Math.abs(dx));
      return { kind: 'sqrt', a, h: p0.x, k: p0.y, dir };
    }

    case 'cubic': {
      const dx = p1.x - p0.x;
      const a = Math.abs(dx) < 0.05 ? 1 : (p1.y - p0.y) / Math.pow(dx, 3);
      return { kind: 'cubic', a, h: p0.x, k: p0.y };
    }

    case 'reciprocal': {
      const dx = p1.x - p0.x;
      const a = Math.abs(dx) < 0.05 ? 1 : (p1.y - p0.y) * dx;
      return { kind: 'reciprocal', a, h: p0.x, k: p0.y };
    }

    case 'sgn': {
      // p0 is the jump center (h, k), p1 defines the right-branch height (x > h) or left if p1.x < p0.x
      const h = p0.x;
      const k = p0.y;
      const dy = p1.y - k;
      const rightSide = p1.x >= h;
      const a = rightSide ? dy : -dy;
      return { kind: 'sgn', a: a === 0 ? 0 : a, h, k, flipX: false };
    }
  }
}

export function roundHalf(val: number): number {
  return Math.round(val * 2) / 2;
}

export interface PlotOptions {
  strokeColor: string;
  strokeWidth?: number;
  dash?: number;
  boundingBox: [number, number, number, number];
  showAsymptotes?: boolean;
  asymptoteColor?: string;
}

/**
 * Plots a FunctionSpec onto a JSXGraph board and returns created element references.
 */
export function plotFunctionOnBoard(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  board: any,
  spec: FunctionSpec,
  options: PlotOptions
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): any[] {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const created: any[] = [];
  const [xmin, ymax, xmax, ymin] = options.boundingBox;
  const strokeWidth = options.strokeWidth ?? 2.6;
  const dash = options.dash ?? 0;

  if (spec.kind === 'sgn') {
    const { a, h, k, flipX } = spec;
    const leftY = a * (flipX ? 1 : -1) + k;
    const rightY = a * (flipX ? -1 : 1) + k;

    if (h > xmin) {
      created.push(
        board.create('segment', [[xmin - 1, leftY], [h, leftY]], {
          strokeColor: options.strokeColor,
          strokeWidth,
          dash,
          fixed: true,
          highlight: false,
        })
      );
    }
    if (h < xmax) {
      created.push(
        board.create('segment', [[h, rightY], [xmax + 1, rightY]], {
          strokeColor: options.strokeColor,
          strokeWidth,
          dash,
          fixed: true,
          highlight: false,
        })
      );
    }
    // Open circles on left & right ends and closed dot at (h, k)
    created.push(
      board.create('point', [h, leftY], {
        size: 3.5,
        fillColor: '#0b1220',
        strokeColor: options.strokeColor,
        strokeWidth: 2,
        withLabel: false,
        fixed: true,
        highlight: false,
      }),
      board.create('point', [h, rightY], {
        size: 3.5,
        fillColor: '#0b1220',
        strokeColor: options.strokeColor,
        strokeWidth: 2,
        withLabel: false,
        fixed: true,
        highlight: false,
      }),
      board.create('point', [h, k], {
        size: 3.8,
        fillColor: options.strokeColor,
        strokeColor: options.strokeColor,
        withLabel: false,
        fixed: true,
        highlight: false,
      })
    );
    return created;
  }

  if (spec.kind === 'sqrt') {
    const dir = spec.dir ?? 1;
    const a = dir === 1 ? Math.max(xmin, spec.h) : xmin - 1;
    const b = dir === 1 ? xmax + 1 : Math.min(xmax, spec.h);
    if (a < b) {
      created.push(
        board.create(
          'functiongraph',
          [
            (x: number) => {
              const v = evaluateFunctionSpec(spec, x);
              return v === null ? NaN : v;
            },
            a,
            b,
          ],
          {
            strokeColor: options.strokeColor,
            strokeWidth,
            dash,
            highlight: false,
          }
        )
      );
    }
    created.push(
      board.create('point', [spec.h, spec.k], {
        size: 3.5,
        fillColor: options.strokeColor,
        strokeColor: options.strokeColor,
        withLabel: false,
        fixed: true,
        highlight: false,
      })
    );
    return created;
  }

  const asymptotes = getAsymptotes(spec);
  if (options.showAsymptotes !== false) {
    const asymColor = options.asymptoteColor ?? '#64748b';
    for (const vx of asymptotes.vertical) {
      created.push(
        board.create('line', [[vx, ymin - 2], [vx, ymax + 2]], {
          strokeColor: asymColor,
          strokeWidth: 1.2,
          dash: 2,
          fixed: true,
          highlight: false,
        })
      );
    }
    for (const hy of asymptotes.horizontal) {
      created.push(
        board.create('line', [[xmin - 2, hy], [xmax + 2, hy]], {
          strokeColor: asymColor,
          strokeWidth: 1.2,
          dash: 2,
          fixed: true,
          highlight: false,
        })
      );
    }
  }

  // Split intervals around vertical poles
  const sortedPoles = [...asymptotes.vertical]
    .filter((p) => p > xmin - 1 && p < xmax + 1)
    .sort((a, b) => a - b);

  const margin = 0.045;
  const intervals: [number, number][] = [];
  let cursor = xmin - 1;
  for (const pole of sortedPoles) {
    if (pole - margin > cursor) {
      intervals.push([cursor, pole - margin]);
    }
    cursor = pole + margin;
  }
  if (xmax + 1 > cursor) {
    intervals.push([cursor, xmax + 1]);
  }

  for (const [start, end] of intervals) {
    created.push(
      board.create(
        'functiongraph',
        [
          (x: number) => {
            const v = evaluateFunctionSpec(spec, x);
            return v === null ? NaN : v;
          },
          start,
          end,
        ],
        {
          strokeColor: options.strokeColor,
          strokeWidth,
          dash,
          highlight: false,
        }
      )
    );
  }

  return created;
}
