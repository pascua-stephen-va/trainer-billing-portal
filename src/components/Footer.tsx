import type { ResolvedTheme } from '../utils/themeLogic';

interface FooterProps {
  resolvedTheme: ResolvedTheme;
}

const LIGHT_LOGO_SRC =
  './assets/aistudio/exec-6b6f185a-5fff-4c94-8447-84a591aa78a3-Square-transparent_dffba87a.png';
const DARK_LOGO_SRC =
  './assets/aistudio/exec-d9059ba5-a3ce-429b-ab22-eef05f2ac084-square-transparent_753df4cd.png';

export function Footer({ resolvedTheme }: FooterProps) {
  const logoSrc = resolvedTheme === 'dark' ? DARK_LOGO_SRC : LIGHT_LOGO_SRC;

  return (
    <footer className="no-print border-t border-[var(--md-outline-variant)]/60 bg-[var(--md-surface-container-low)]/90 transition-colors">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3.5">
        <p className="text-xs font-medium text-[var(--md-on-surface-variant)]">
          VibeBill · Statement of Account Portal
        </p>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs sm:text-sm font-medium text-[var(--md-on-surface-variant)] select-none">
            Powered by
          </span>
          <a
            href="https://webvi.be"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Powered by WebVibe — visit webvi.be"
            className="m3-focus inline-flex items-center rounded-md py-0.5 transition-opacity hover:opacity-85"
          >
            <img
              data-testid="footer-webvibe-logo"
              data-logo-theme={resolvedTheme}
              src={logoSrc}
              alt="WebVibe"
              referrerPolicy="no-referrer"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
