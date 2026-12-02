import { ArrowRight } from 'lucide-react';
import type { ModuleDefinition } from '../types/mathplay';
import { t, UI_STRINGS, type Language } from '../i18n/translations';
import { MODULE_THEMES } from '../utils/theme';
import { ProgressBar } from './ProgressBar';

interface ModuleCardProps {
  lang: Language;
  module: ModuleDefinition;
  solvedCount: number;
  totalCount: number;
  earnedPoints: number;
  maxPoints: number;
  isCompleted: boolean;
  onOpen: () => void;
}

export function ModuleCard({
  lang,
  module,
  solvedCount,
  totalCount,
  earnedPoints,
  maxPoints,
  isCompleted,
  onOpen,
}: ModuleCardProps) {
  const theme = MODULE_THEMES[module.id];
  const copy = UI_STRINGS[lang].moduleCard;

  const ctaLabel = isCompleted
    ? copy.repeatCta
    : solvedCount > 0
      ? copy.continueCta
      : copy.startCta;

  return (
    <article
      className={`flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-6 transition-colors duration-150 ${theme.bgHover}`}
    >
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className={`font-semibold ${theme.text}`}>
            {copy.areaPrefix} {module.number}
          </span>
          <span className="font-mono tabular-nums text-slate-400">
            {isCompleted ? copy.completed : copy.ptsLabel(earnedPoints, maxPoints)}
          </span>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-xl font-semibold tracking-tight text-slate-50">
            {t(module.title, lang)}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {t(module.description, lang)}
          </p>
        </div>

        <ul className="space-y-1.5 border-t border-slate-800 pt-3 text-xs text-slate-400">
          {module.topics.map((topic, idx) => (
            <li key={idx} className="leading-snug">
              · {t(topic, lang)}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 space-y-4 pt-4 border-t border-slate-800">
        <ProgressBar
          value={solvedCount}
          max={totalCount}
          fillClass={theme.barFill}
          label={copy.progressLabel}
        />

        <button
          type="button"
          onClick={onOpen}
          className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200 ${theme.bg}`}
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
