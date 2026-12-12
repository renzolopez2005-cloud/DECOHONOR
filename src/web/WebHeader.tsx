import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { WEB_COMPANY } from './data';

interface WebHeaderProps {
  onNavigateToLanding: (href: string) => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#guias', label: 'Guías Técnicas' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#faq', label: 'Preguntas Frecuentes' },
] as const;

export function WebHeader({ onNavigateToLanding }: WebHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        <a
          href="#inicio"
          className="shrink-0 whitespace-nowrap font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg"
        >
          {WEB_COMPANY.brandName}
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-slate-900 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={WEB_COMPANY.navLandingHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigateToLanding(WEB_COMPANY.navLandingHref);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:text-sm"
          >
            <span>Cotizar Pintura</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-slate-200 bg-white px-5 py-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
