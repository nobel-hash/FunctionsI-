interface ProgressBarProps {
  value: number;
  max: number;
  fillClass?: string;
  label?: string;
  showPercent?: boolean;
}

export function ProgressBar({
  value,
  max,
  fillClass = 'bg-slate-100',
  label,
  showPercent = true,
}: ProgressBarProps) {
  const safeMax = Math.max(1, max);
  const clamped = Math.min(safeMax, Math.max(0, value));
  const percent = Math.round((clamped / safeMax) * 100);

  return (
    <div className="space-y-1.5">
      {(label || showPercent) && (
        <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
          {label ? <span className="font-medium text-slate-300">{label}</span> : <span />}
          {showPercent && (
            <span className="font-mono tabular-nums text-slate-400">
              {clamped}/{max} · {percent} %
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full overflow-hidden rounded-full bg-slate-800"
      >
        <div
          className={`h-full rounded-full transition-all duration-200 ${fillClass}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
