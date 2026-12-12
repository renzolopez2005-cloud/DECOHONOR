import { Check } from 'lucide-react';
import { trackGA4Event } from './analytics';
import { PAINTING_PACKAGES } from './data';
import type { PackageId, PaintingPackage } from './types';

interface PackagesSectionProps {
  selectedPackageId: PackageId;
  onSelectPackage: (pkg: PaintingPackage) => void;
}

export function PackagesSection({
  selectedPackageId,
  onSelectPackage,
}: PackagesSectionProps) {
  const handlePackageClick = (pkg: PaintingPackage) => {
    trackGA4Event('select_package', {
      package_id: pkg.id,
      package_name: pkg.name,
      starting_price: pkg.priceFrom,
    });
    onSelectPackage(pkg);
  };

  return (
    <section id="paquetes" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight tracking-tight text-slate-900">
            Elige el paquete ideal para tu proyecto
          </h2>
          <p className="mt-3 text-base font-medium text-slate-700">
            Paquete Integral desde <span className="font-mono tabular-nums">S/ 1,490</span> — Paquete
            Estándar desde <span className="font-mono tabular-nums">S/ 890</span>.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PAINTING_PACKAGES.map((pkg) => {
            const isRecommended = Boolean(pkg.recommended);
            const isSelected = selectedPackageId === pkg.id;

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-xl p-6 transition-colors duration-150 sm:p-7 ${
                  isRecommended
                    ? 'border-2 border-[#0F766E] bg-white shadow-sm'
                    : 'border border-slate-200 bg-[#FAFAFA]'
                }`}
              >
                <div>
                  <div className="min-h-[20px]">
                    <p
                      className={`text-xs font-semibold tracking-wide ${
                        isRecommended ? 'text-[#0F766E]' : 'text-slate-500'
                      }`}
                    >
                      {pkg.badgeLabel ?? pkg.subtitle}
                    </p>
                  </div>

                  <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                    {pkg.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500">{pkg.subtitle}</p>

                  <div className="mt-5 border-y border-slate-200 py-4">
                    <p className="text-xs font-medium text-slate-500">Precio referencial</p>
                    <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
                      {pkg.priceLabel}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{pkg.description}</p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => handlePackageClick(pkg)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isRecommended
                        ? 'bg-[#0F766E] text-white hover:bg-[#115E59] focus-visible:outline-[#0F766E]'
                        : isSelected
                          ? 'border border-[#0F766E] bg-white text-[#0F766E] hover:bg-teal-50/40 focus-visible:outline-[#0F766E]'
                          : 'border border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-slate-900'
                    }`}
                  >
                    {pkg.buttonLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
