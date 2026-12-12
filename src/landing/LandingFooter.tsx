import { COMPANY_INFO } from './data';

interface LandingFooterProps {
  onNavigateToWeb?: () => void;
}

export function LandingFooter({ onNavigateToWeb }: LandingFooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-[#0F172A] py-8 text-slate-300">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-center text-xs leading-relaxed sm:text-left sm:text-sm">
          {COMPANY_INFO.footerSummary}
        </p>

        {onNavigateToWeb && (
          <a
            href="index.html"
            onClick={(e) => {
              e.preventDefault();
              onNavigateToWeb();
            }}
            className="shrink-0 whitespace-nowrap text-center text-xs font-medium text-teal-200 underline-offset-4 hover:text-white hover:underline sm:text-right sm:text-sm"
          >
            Ver sitio web institucional
          </a>
        )}
      </div>
    </footer>
  );
}
