import type { ModuleId } from '../types/mathplay';

export interface ModuleTheme {
  text: string;
  bg: string;
  bgHover: string;
  softBg: string;
  border: string;
  activeBorder: string;
  barFill: string;
  curveColor: string;
}

export const MODULE_THEMES: Record<ModuleId, ModuleTheme> = {
  functions: {
    text: 'text-blue-400',
    bg: 'bg-blue-600 hover:bg-blue-500',
    bgHover: 'hover:border-blue-500/50',
    softBg: 'bg-blue-950/40',
    border: 'border-blue-500/30',
    activeBorder: 'border-blue-400 ring-blue-400/25',
    barFill: 'bg-blue-500',
    curveColor: '#60A5FA',
  },
  shifting: {
    text: 'text-emerald-400',
    bg: 'bg-emerald-600 hover:bg-emerald-500',
    bgHover: 'hover:border-emerald-500/50',
    softBg: 'bg-emerald-950/40',
    border: 'border-emerald-500/30',
    activeBorder: 'border-emerald-400 ring-emerald-400/25',
    barFill: 'bg-emerald-500',
    curveColor: '#34D399',
  },
  reflection: {
    text: 'text-violet-400',
    bg: 'bg-violet-600 hover:bg-violet-500',
    bgHover: 'hover:border-violet-500/50',
    softBg: 'bg-violet-950/40',
    border: 'border-violet-500/30',
    activeBorder: 'border-violet-400 ring-violet-400/25',
    barFill: 'bg-violet-500',
    curveColor: '#A78BFA',
  },
};
