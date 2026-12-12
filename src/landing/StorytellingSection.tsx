import { FileCheck2, Layers, ShieldCheck } from 'lucide-react';

const BENEFITS = [
  {
    index: '01.',
    title: 'Preparación profesional',
    description: 'Lijado, sellado y resane de imperfecciones antes de pintar.',
    Icon: Layers,
  },
  {
    index: '02.',
    title: 'Limpieza garantizada',
    description: 'Cubrimos pisos, zócalos y mobiliario para entregar tu espacio listo.',
    Icon: ShieldCheck,
  },
  {
    index: '03.',
    title: 'Presupuesto cerrado',
    description: 'Sabes exactamente qué incluye cada paquete desde el inicio.',
    Icon: FileCheck2,
  },
] as const;

export function StorytellingSection() {
  return (
    <section className="border-b border-slate-200 bg-[#FAFAFA] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#0F766E]">
              Método de trabajo en 3 pasos
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight tracking-tight text-slate-900">
              Tu espacio merece un acabado impecable
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Las paredes descascaradas restan calidez a tu espacio y retrasan tu obra. En Decohonor
              EIRL te guiamos con diagnóstico claro, preparación limpia y pintura de interiores
              duradera. Estrena ambientes impecables, luminosos y listos para disfrutar sin demoras
              ni sorpresas.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {BENEFITS.map(({ index, title, description, Icon }) => (
                <div key={index} className="flex items-start gap-4 p-6 sm:gap-5 sm:p-7">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0F766E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      <span className="mr-2 font-mono text-sm font-medium text-[#0F766E]">
                        {index}
                      </span>
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
