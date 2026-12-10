import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/content';

export function EcosystemSection() {
  return (
    <section
      id="ecossistema"
      aria-labelledby="ecossistema-heading"
      className="relative overflow-hidden border-y border-white/10 bg-[#070D21] py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#162BFF]/16 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
              Ecossistema Grupo Arka · ARKA Holding
            </p>
            <h2
              id="ecossistema-heading"
              className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
            >
              A Brain003 não trabalha sozinha.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            Integrada à ARKA Holding — grupo controlador da Minu e da Core Mídia Tech — conectando
            inteligência artificial a fidelidade e mídia.
          </p>
        </div>

        {/* Compact, proportional 3-column ecosystem architecture */}
        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {/* Minu */}
          <article className="group flex flex-col justify-between rounded-3xl border border-white/12 bg-[#091026]/95 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D4FF]/50">
            <div>
              <div className="flex items-center justify-between gap-4">
                <a
                  href={BRAND.links.minu}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-2xl bg-white px-5 py-3 transition-transform duration-200 hover:scale-[1.03]"
                >
                  <img
                    src="/assets/logos/logo-minu.png"
                    alt="Logotipo oficial Minu"
                    loading="lazy"
                    className="h-12 w-auto object-contain sm:h-14"
                    style={{ mixBlendMode: 'multiply' }}
                  />
                </a>
                <a
                  href={BRAND.links.minu}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Acessar site oficial da Minu em nova aba"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-[#00D4FF] hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-6 font-mono-tech text-[11px] tracking-wider text-[#00D4FF] uppercase">
                Fidelidade & Recompensa
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                <a
                  href={BRAND.links.minu}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00D4FF]"
                >
                  Minu
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </a>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Clube de recompensa e fidelidade para clientes corporativos, como bancos, varejo e
                alianças.
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <a
                href={BRAND.links.minu}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[#93C5FD] transition-colors hover:text-white"
              >
                minu.co
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>

          {/* Center: Brain003 AI Layer */}
          <article className="relative flex flex-col justify-between rounded-3xl border-2 border-[#162BFF] bg-gradient-to-b from-[#162BFF]/25 via-[#0B1436] to-[#091026] p-7 shadow-[0_0_50px_rgba(22,43,255,0.25)]">
            <div>
              <div className="flex items-center justify-between gap-4">
                <img
                  src="/assets/logos/logo-brain003.png"
                  alt="Logotipo oficial Brain003"
                  loading="lazy"
                  className="h-12 w-auto object-contain sm:h-14"
                  style={{ mixBlendMode: 'screen' }}
                />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00D4FF] shadow-[0_0_12px_#00D4FF]" />
              </div>

              <p className="mt-6 font-mono-tech text-[11px] tracking-wider text-[#00D4FF] uppercase">
                Camada de Inteligência
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">Brain003</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Núcleo de inteligência artificial aplicada a dados, comportamento, mídia,
                engajamento e decisões de negócio.
              </p>
            </div>

            <div className="mt-6 border-t border-white/15 pt-4">
              <p className="font-mono-tech text-xs text-[#93C5FD]">{BRAND.tagline}</p>
            </div>
          </article>

          {/* Core Mídia */}
          <article className="group flex flex-col justify-between rounded-3xl border border-white/12 bg-[#091026]/95 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D4FF]/50">
            <div>
              <div className="flex items-center justify-between gap-4">
                <a
                  href={BRAND.links.core}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-2xl bg-white px-5 py-2.5 transition-transform duration-200 hover:scale-[1.03]"
                >
                  <img
                    src="/assets/logos/logo-core-preta.png"
                    alt="Logotipo oficial Core Mídia"
                    loading="lazy"
                    className="h-16 w-auto object-contain sm:h-20"
                    style={{ mixBlendMode: 'multiply' }}
                  />
                </a>
                <a
                  href={BRAND.links.core}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Acessar perfil oficial da Core Mídia em nova aba"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-[#00D4FF] hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-6 font-mono-tech text-[11px] tracking-wider text-[#00D4FF] uppercase">
                Mídia & Performance
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                <a
                  href={BRAND.links.core}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00D4FF]"
                >
                  Core Mídia
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </a>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Performance de mídia, campanhas digitais e canais exclusivos.
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <a
                href={BRAND.links.core}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[#93C5FD] transition-colors hover:text-white"
              >
                @heycore.midia
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
