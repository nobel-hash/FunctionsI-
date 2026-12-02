import type { ModuleId } from '../types/mathplay';
import { MODULES } from '../data';
import { t, UI_STRINGS, type Language } from '../i18n/translations';

export type AppView =
  | { kind: 'dashboard' }
  | { kind: 'exercise'; moduleId: ModuleId };

interface NavbarProps {
  lang: Language;
  activeView: AppView;
  onChangeLanguage: (lang: Language) => void;
  onNavigateDashboard: () => void;
  onNavigateModule: (moduleId: ModuleId) => void;
  onResume: () => void;
}

export function Navbar({
  lang,
  activeView,
  onChangeLanguage,
  onNavigateDashboard,
  onNavigateModule,
  onResume,
}: NavbarProps) {
  const copy = UI_STRINGS[lang].nav;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onNavigateDashboard}
          className="text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-300"
        >
          MathPlay
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label={copy.mainNavLabel}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400"
        >
          <button
            type="button"
            onClick={onNavigateDashboard}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeView.kind === 'dashboard'
                ? 'border-slate-100 text-slate-50'
                : 'border-transparent hover:text-slate-100'
            }`}
          >
            {copy.overview}
          </button>
          {MODULES.map((mod) => {
            const isActive =
              activeView.kind !== 'dashboard' && activeView.moduleId === mod.id;
            const activeBorder =
              mod.id === 'functions'
                ? 'border-blue-400 text-blue-400'
                : mod.id === 'shifting'
                  ? 'border-emerald-400 text-emerald-400'
                  : 'border-violet-400 text-violet-400';

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigateModule(mod.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive ? activeBorder : 'border-transparent hover:text-slate-100'
                }`}
              >
                {t(mod.shortTitle, lang)}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Toggle (EN/DE) to the left of Primary Resume CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={copy.languageToggleLabel}
            className="inline-flex items-center rounded-lg border border-slate-800 bg-slate-900 p-0.5 text-xs font-semibold shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-md px-2.5 py-1.5 transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('de')}
              aria-pressed={lang === 'de'}
              className={`rounded-md px-2.5 py-1.5 transition-colors whitespace-nowrap ${
                lang === 'de'
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              DE
            </button>
          </div>

          <button
            type="button"
            onClick={onResume}
            className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors duration-150 hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-300 sm:text-sm"
          >
            {copy.resume}
          </button>
        </div>
      </div>

      {/* Compact single-row mobile navigation */}
      <nav
        aria-label={copy.mobileNavLabel}
        className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-slate-800/80 px-4 py-2 text-xs font-medium text-slate-400"
      >
        <button
          type="button"
          onClick={onNavigateDashboard}
          className={`whitespace-nowrap shrink-0 ${
            activeView.kind === 'dashboard' ? 'font-semibold text-slate-50' : ''
          }`}
        >
          {copy.overview}
        </button>
        {MODULES.map((mod) => {
          const isActive =
            activeView.kind !== 'dashboard' && activeView.moduleId === mod.id;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigateModule(mod.id)}
              className={`whitespace-nowrap shrink-0 ${
                isActive ? 'font-semibold text-slate-50' : ''
              }`}
            >
              {t(mod.shortTitle, lang)}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
