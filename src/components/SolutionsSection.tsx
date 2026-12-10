import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { SOLUTIONS, type SolutionItem } from '../data/content';

interface SolutionsSectionProps {
  onSelectSolutionForContact: (solutionName: string) => void;
}

export function SolutionsSection({ onSelectSolutionForContact }: SolutionsSectionProps) {
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(null);

  return (
    <section
      id="solucoes"
      aria-labelledby="solucoes-heading"
      className="relative bg-[#070D21] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
              Portfólio de soluções
            </p>
            <h2
              id="solucoes-heading"
              className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
            >
              Seis soluções desenhadas para transformar sinais em ação.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            Cada módulo resolve um gargalo prático de marketing, cliente ou produto — com a camada
            técnica identificada em tags.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((solution) => (
            <article
              key={solution.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#091026] transition-all duration-300 hover:-translate-y-1 hover:border-[#162BFF]/70 hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              {/* Every solution card now has a rich 3D visual */}
              <div className="relative h-48 w-full overflow-hidden bg-[#050918]">
                <img
                  src={solution.image}
                  alt={solution.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091026] via-[#091026]/20 to-transparent" />
                <span className="absolute left-5 top-4 rounded-full border border-white/15 bg-[#050918]/75 px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#00D4FF] backdrop-blur-md">
                  {solution.code}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug text-white">
                    {solution.name}
                  </h3>

                  <p className="mt-2.5 text-sm font-medium text-[#93C5FD]">
                    {solution.tagline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    <span className="font-medium text-slate-200">Dor resolvida: </span>
                    {solution.problem}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {solution.highlights.map((chip, idx) => (
                      <span
                        key={chip}
                        className={`rounded-full px-2.5 py-1 text-[11px] ${
                          idx === 0
                            ? 'border border-[#00D4FF]/35 bg-[#162BFF]/20 font-mono-tech text-[#93C5FD]'
                            : 'border border-white/10 bg-white/[0.04] text-slate-300'
                        }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedSolution(solution)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#00D4FF]"
                  >
                    Ver detalhes
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectSolutionForContact(solution.name)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-white"
                  >
                    Conversar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Solution Detail Modal */}
      {selectedSolution && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="solution-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050918]/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedSolution(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#091026] p-7 text-white shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSolution(null)}
              aria-label="Fechar detalhes da solução"
              className="absolute right-6 top-6 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-flex rounded-full border border-[#00D4FF]/35 bg-[#162BFF]/20 px-3 py-1 font-mono-tech text-xs font-semibold text-[#93C5FD]">
              {selectedSolution.technicalTag}
            </span>
            <h3
              id="solution-modal-title"
              className="mt-3 pr-10 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {selectedSolution.name}
            </h3>
            <p className="mt-2 text-sm font-medium text-[#93C5FD]">{selectedSolution.tagline}</p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
              <img
                src={selectedSolution.image}
                alt={selectedSolution.imageAlt}
                className="h-52 w-full object-cover"
              />
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[#00D4FF] uppercase">
                  O que entrega
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {selectedSolution.description}
                </p>
              </div>
              <div className="rounded-2xl border border-[#162BFF]/40 bg-[#162BFF]/10 p-5">
                <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[#93C5FD] uppercase">
                  Valor para o negócio
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  {selectedSolution.value}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedSolution.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-xs text-slate-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#00D4FF]" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setSelectedSolution(null)}
                className="cursor-pointer rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                Voltar ao portfólio
              </button>
              <button
                type="button"
                onClick={() => {
                  const name = selectedSolution.name;
                  setSelectedSolution(null);
                  onSelectSolutionForContact(name);
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#162BFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2E42FF]"
              >
                Conversar sobre esta solução
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
