import { AnimatePresence, motion } from 'framer-motion';
import { Monitor, Moon, Sun } from 'lucide-react';
import {
  getNextThemePreference,
  type ResolvedTheme,
  type ThemePreference,
} from '../utils/themeLogic';

interface ThemeToggleProps {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  onCycle: () => void;
}

const MODE_LABELS: Record<ThemePreference, string> = {
  system: 'System',
  light: 'Light',
  dark: 'Dark',
};

export function ThemeToggle({
  preference,
  resolvedTheme,
  onCycle,
}: ThemeToggleProps) {
  const nextPreference = getNextThemePreference(preference);
  const currentLabel = MODE_LABELS[preference];
  const nextLabel = MODE_LABELS[nextPreference];

  const toneClasses =
    preference === 'light'
      ? 'bg-amber-100/90 text-amber-700 border-amber-300/75 hover:bg-amber-200/80'
      : preference === 'dark'
        ? 'bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] border-[var(--md-primary)]/40 hover:brightness-110'
        : 'bg-[var(--md-surface-container)] text-[var(--md-on-surface)] border-[var(--md-outline-variant)]/80 hover:bg-[var(--md-surface-container-high)]';

  return (
    <motion.button
      type="button"
      onClick={onCycle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      data-testid="theme-toggle-button"
      data-theme-preference={preference}
      data-theme-resolved={resolvedTheme}
      aria-label={`Theme: ${currentLabel}. Switch to ${nextLabel} theme`}
      title={`Theme: ${currentLabel} (click for ${nextLabel})`}
      className={`m3-focus relative flex h-10 w-10 items-center justify-center rounded-full border shadow-2xs transition-colors duration-200 cursor-pointer shrink-0 overflow-hidden ${toneClasses}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={preference}
          data-testid="theme-toggle-icon"
          data-icon-name={
            preference === 'light'
              ? 'sun'
              : preference === 'dark'
                ? 'moon'
                : 'monitor'
          }
          initial={{ rotate: -60, opacity: 0, scale: 0.65 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 60, opacity: 0, scale: 0.65 }}
          transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
          aria-hidden="true"
        >
          {preference === 'light' ? (
            <Sun className="h-[18px] w-[18px]" strokeWidth={2.2} />
          ) : preference === 'dark' ? (
            <Moon className="h-[18px] w-[18px]" strokeWidth={2.2} />
          ) : (
            <Monitor className="h-[18px] w-[18px]" strokeWidth={2.2} />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
