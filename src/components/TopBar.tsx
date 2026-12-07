import { Printer } from 'lucide-react';
import type { ResolvedTheme, ThemePreference } from '../utils/themeLogic';
import { ThemeToggle } from './ThemeToggle';

interface TopBarProps {
  onPrint: () => void;
  themePreference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  onCycleTheme: () => void;
}

export function TopBar({
  onPrint,
  themePreference,
  resolvedTheme,
  onCycleTheme,
}: TopBarProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--md-outline-variant)]/70 bg-[var(--md-surface)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand icon + VibeBill wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[var(--md-on-surface)] whitespace-nowrap shrink-0 m3-focus rounded-lg"
        >
          <span className="h-8 w-8 rounded-[10px] overflow-hidden shrink-0 shadow-xs ring-1 ring-[var(--md-outline-variant)]/50 bg-[#3b49df]">
            <img
              src="./src/assets/images/app_website_icon_1795669255964.jpg"
              alt="VibeBill icon"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover scale-[1.22]"
            />
          </span>
          <span>VibeBill</span>
        </a>

        {/* Zone 2: Clean single-line section links */}
        <nav
          aria-label="Billing sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--md-on-surface-variant)]"
        >
          <a
            href="#section-tranche"
            className="hover:text-[var(--md-primary)] transition-colors whitespace-nowrap shrink-0 m3-focus rounded"
          >
            Tranche
          </a>
          <a
            href="#section-parties"
            className="hover:text-[var(--md-primary)] transition-colors whitespace-nowrap shrink-0 m3-focus rounded"
          >
            Parties
          </a>
          <a
            href="#section-rates"
            className="hover:text-[var(--md-primary)] transition-colors whitespace-nowrap shrink-0 m3-focus rounded"
          >
            Rates &amp; Items
          </a>
          <a
            href="#section-remittance"
            className="hover:text-[var(--md-primary)] transition-colors whitespace-nowrap shrink-0 m3-focus rounded"
          >
            Remittance
          </a>
          <a
            href="#section-preview"
            className="hover:text-[var(--md-primary)] transition-colors whitespace-nowrap shrink-0 m3-focus rounded"
          >
            Invoice Sheet
          </a>
        </nav>

        {/* Zone 3: Circular icon-only theme switcher + Print / Save PDF CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeToggle
            preference={themePreference}
            resolvedTheme={resolvedTheme}
            onCycle={onCycleTheme}
          />
          <button
            type="button"
            onClick={onPrint}
            className="m3-spring m3-focus inline-flex items-center gap-2 rounded-full bg-[var(--md-primary)] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-[var(--md-on-primary)] shadow-sm transition-all duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
