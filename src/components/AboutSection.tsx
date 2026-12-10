import { ABOUT_PILLARS } from '../data/content';

export function AboutSection() {
  return (
    <section
      id="quem-somos"
      aria-labelledby="quem-somos-heading"
      className="relative overflow-hidden bg-[#050918] py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
              Quem somos
            </p>
            <h2
              id="quem-somos-heading"
              className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]"
            >
              O laboratório que transforma dados em decisões.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-300">
              A Brain003 nasce no ecossistema <span className="font-semibold text-white">Grupo Arka</span>,
              com trajetória de quase duas décadas em fidelização, engajamento e atuação para
              grandes marcas dos mercados financeiro, varejo e mídia.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Não entregamos apenas infraestrutura de processamento ou dashboards isolados:
              construímos a camada de inteligência que conecta dados, contexto, decisão, execução e
              aprendizado contínuo.
            </p>
          </div>

          {/* Right Three Pillars */}
          <div className="grid gap-5 lg:col-span-7">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.label}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#091026]/85 p-7 transition-colors hover:border-[#162BFF]/60 sm:p-8"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="inline-flex w-fit rounded-full border border-[#162BFF]/50 bg-[#162BFF]/15 px-3 py-1 font-mono-tech text-xs font-semibold text-[#93C5FD]">
                    {pillar.label}
                  </span>
                  <span className="font-mono-tech text-xs text-slate-600">0{idx + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
