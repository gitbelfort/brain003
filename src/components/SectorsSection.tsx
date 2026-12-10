import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SECTORS } from '../data/content';

interface SectorsSectionProps {
  onOpenContact: () => void;
}

export function SectorsSection({ onOpenContact }: SectorsSectionProps) {
  const [activeId, setActiveId] = useState<string>(SECTORS[0].id);
  const currentSector = SECTORS.find((s) => s.id === activeId) ?? SECTORS[0];

  return (
    <section
      id="setores"
      aria-labelledby="setores-heading"
      className="relative overflow-hidden bg-[#F4F6FB] py-20 text-[#091026] lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-60" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#162BFF] uppercase">
              Setores atendidos
            </p>
            <h2
              id="setores-heading"
              className="mt-3 font-display text-3xl font-bold leading-tight text-[#091026] sm:text-4xl lg:text-5xl"
            >
              Como a Brain003 gera valor em cada mercado.
            </h2>
          </div>

          {/* Sector Tabs */}
          <div
            role="tablist"
            aria-label="Setores atendidos pela Brain003"
            className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm"
          >
            {SECTORS.map((sector) => {
              const isSelected = sector.id === currentSector.id;
              return (
                <button
                  key={sector.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-sector-${sector.id}`}
                  id={`tab-sector-${sector.id}`}
                  onClick={() => setActiveId(sector.id)}
                  className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                    isSelected
                      ? 'bg-[#162BFF] text-white shadow-[0_6px_18px_rgba(22,43,255,0.3)]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#091026]'
                  }`}
                >
                  {sector.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Active Sector Panel so image + text are simultaneously visible on tab click */}
        <div
          id={`panel-sector-${currentSector.id}`}
          role="tabpanel"
          aria-labelledby={`tab-sector-${currentSector.id}`}
          className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_70px_rgba(9,16,38,0.08)]"
        >
          <div className="grid md:grid-cols-12">
            {/* Compact Editorial Visual */}
            <div className="relative h-52 overflow-hidden bg-[#050918] sm:h-64 md:col-span-5 md:h-auto md:min-h-[360px]">
              <img
                key={currentSector.image}
                src={currentSector.image}
                alt={currentSector.imageAlt}
                loading="lazy"
                className="animate-fade-up h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050918]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-[#050918]/80 px-3.5 py-1 font-mono-tech text-xs font-semibold tracking-wider text-[#00D4FF] uppercase backdrop-blur-md">
                  {currentSector.name}
                </span>
              </div>
            </div>

            {/* Content right beside (or immediately below compact image on small mobile) */}
            <div
              key={currentSector.id}
              className="animate-fade-up flex flex-col justify-between p-6 sm:p-8 md:col-span-7 lg:p-10"
            >
              <div>
                <h3 className="font-display text-xl font-bold leading-snug text-[#091026] sm:text-2xl lg:text-3xl">
                  {currentSector.headline}
                </h3>

                <p className="mt-3 text-sm font-medium leading-relaxed text-[#162BFF] sm:text-base">
                  {currentSector.summary}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {currentSector.detail}
                </p>

                <ul className="mt-5 grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-2">
                  {currentSector.applications.map((app) => (
                    <li
                      key={app}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#162BFF]" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#091026] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#162BFF]"
                >
                  Explorar soluções para {currentSector.name}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
