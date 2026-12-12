import { WEB_COMPANY } from './data';

export function GeoDefinitionSection() {
  return (
    <section
      aria-labelledby="geo-definition-heading"
      className="border-b border-slate-200 bg-[#FAFAFA] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2
              id="geo-definition-heading"
              className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-bold leading-snug tracking-tight text-slate-900"
            >
              ¿Qué servicios de acabados en construcción ofrece Decohonor EIRL en Lima?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              Decohonor EIRL (RUC: 20543987949) es una empresa peruana especializada en acabados de
              construcción en Lima que brinda servicios de pintura de interiores y exteriores,
              fabricación e instalación de muebles en melamine a medida, y carpintería de aluminio
              (mamparas, ventanas y cerramientos) para proyectos residenciales y comerciales.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <dl className="divide-y divide-slate-200 text-sm">
              <div className="flex items-baseline justify-between gap-4 pb-3">
                <dt className="text-slate-500">Razón social</dt>
                <dd className="font-semibold text-slate-900">{WEB_COMPANY.legalName}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-slate-500">RUC</dt>
                <dd className="font-mono font-medium tabular-nums text-slate-900">
                  {WEB_COMPANY.ruc}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-slate-500">Área de atención</dt>
                <dd className="font-medium text-slate-900">Lima Metropolitana, Perú</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 pt-3">
                <dt className="text-slate-500">Rubros principales</dt>
                <dd className="text-right font-medium text-slate-900">
                  Pintura · Melamine · Aluminio
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
