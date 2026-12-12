import { ArrowDownRight, ArrowLeft } from 'lucide-react';
import { COMPANY_INFO } from './data';

interface LandingHeaderProps {
  onQuoteClick: () => void;
  onNavigateToWeb?: () => void;
}

export function LandingHeader({ onQuoteClick, onNavigateToWeb }: LandingHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-5 py-3.5 sm:gap-6 sm:px-8">
        <a
          href="#top"
          className="min-w-0 truncate font-display text-sm font-bold tracking-tight text-slate-900 sm:text-base"
        >
          {COMPANY_INFO.brandHeader}
        </a>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          {onNavigateToWeb && (
            <a
              href="index.html"
              onClick={(e) => {
                e.preventDefault();
                onNavigateToWeb();
              }}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 sm:px-4 sm:text-sm"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ir a la Web</span>
            </a>
          )}

          <a
            href="#cotizar"
            onClick={(e) => {
              e.preventDefault();
              onQuoteClick();
            }}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:px-4 sm:text-sm"
          >
            <span>Cotizar ahora</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
