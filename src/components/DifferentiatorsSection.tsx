import { Layers, Radar, Repeat2 } from 'lucide-react';
import { DIFFERENTIATORS } from '../data/content';

const DIFF_ICONS = [Layers, Radar, Repeat2];

export function DifferentiatorsSection() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-heading"
      className="relative overflow-hidden bg-[#050918] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-synapse-grid opacity-30" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#162BFF]/18 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
            Diferenciais competitivos
          </p>
          <h2
            id="diferenciais-heading"
            className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Não somos apenas CDP ou BI. Somos a inteligência que conecta os pontos e move a
            operação.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Em vez de entregar apenas mais um painel para interpretar, a Brain003 une dados do
            ecossistema, contexto de negócio e agentes que ajudam a executar.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {DIFFERENTIATORS.map((item, idx) => {
            const Icon = DIFF_ICONS[idx];
            return (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#091026]/85 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#162BFF]/70 hover:bg-[#0D1636]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#162BFF]/20 text-[#00D4FF] ring-1 ring-[#162BFF]/40 transition-colors group-hover:bg-[#162BFF] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tech text-xs font-medium text-slate-500">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-8 h-px w-full bg-gradient-to-r from-[#162BFF]/60 via-[#00D4FF]/30 to-transparent"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
