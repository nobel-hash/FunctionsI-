import { useEffect, useId, useRef } from 'react';
import JXG from 'jsxgraph';
import type { FunctionSpec } from '../types/mathplay';
import { plotFunctionOnBoard } from './functionPlotter';

interface GraphCanvasProps {
  spec: FunctionSpec;
  referenceSpec?: FunctionSpec;
  boundingBox?: [number, number, number, number];
  strokeColor?: string;
  height?: number;
  interactiveZoom?: boolean;
  ariaLabel?: string;
}

const DEFAULT_BOX: [number, number, number, number] = [-6, 6, 6, -6];

export function GraphCanvas({
  spec,
  referenceSpec,
  boundingBox = DEFAULT_BOX,
  strokeColor = '#60A5FA',
  height = 220,
  interactiveZoom = false,
  ariaLabel = 'Coordinate plane with function graph',
}: GraphCanvasProps) {
  const reactId = useId();
  const containerId = `jxg-static-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let board: any = null;
    try {
      board = JXG.JSXGraph.initBoard(containerId, {
        boundingbox: boundingBox,
        axis: true,
        grid: true,
        showCopyright: false,
        showNavigation: interactiveZoom,
        pan: { enabled: interactiveZoom, needShift: false },
        zoom: {
          wheel: interactiveZoom,
          pinchHorizontal: interactiveZoom,
          pinchVertical: interactiveZoom,
        },
        keepAspectRatio: false,
        defaultAxes: {
          x: {
            strokeColor: '#64748b',
            strokeWidth: 1.4,
            ticks: {
              strokeColor: '#1e293b',
              minorTicks: 0,
              label: { fontSize: 11, strokeColor: '#94a3b8' },
            },
          },
          y: {
            strokeColor: '#64748b',
            strokeWidth: 1.4,
            ticks: {
              strokeColor: '#1e293b',
              minorTicks: 0,
              label: { fontSize: 11, strokeColor: '#94a3b8' },
            },
          },
        },
      });

      if (referenceSpec) {
        plotFunctionOnBoard(board, referenceSpec, {
          strokeColor: '#64748b',
          strokeWidth: 2,
          dash: 2,
          boundingBox,
          showAsymptotes: false,
        });
      }

      plotFunctionOnBoard(board, spec, {
        strokeColor,
        strokeWidth: 2.8,
        boundingBox,
        showAsymptotes: true,
      });
    } catch (err) {
      console.error('JSXGraph initialization error:', err);
    }

    return () => {
      if (board) {
        try {
          JXG.JSXGraph.freeBoard(board);
        } catch {
          // ignore cleanup errors on unmounted board
        }
      }
    };
  }, [containerId, spec, referenceSpec, boundingBox, strokeColor, interactiveZoom]);

  return (
    <div
      id={containerId}
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      className="jxgbox w-full select-none"
      style={{ height: `${height}px` }}
    />
  );
}
