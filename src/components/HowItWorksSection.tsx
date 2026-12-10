import { useState } from 'react';
import { ArrowRight, Database, MessageSquareText, PlayCircle, RefreshCw } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/content';

const STEP_ICONS = [Database, MessageSquareText, PlayCircle];

export function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = HOW_IT_WORKS_STEPS[activeIndex];

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className="relative overflow-hidden bg-[#F4F6FB] py-20 text-[#091026] lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-70" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#162BFF] uppercase">
              Do dado à próxima ação
            </p>
            <h2
              id="como-funciona-heading"
              className="mt-3 font-display text-3xl font-bold leading-tight text-[#091026] sm:text-4xl lg:text-5xl"
            >
              Seu time conversa com a Brain. Nossos agentes fazem o resto.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-slate-600 lg:col-span-5">
            Agentes analistas, estrategistas e cientistas de dados traduzem perguntas de negócio em
            execução prática — em um ciclo fechado de aprendizado contínuo.
          </p>
        </div>

        {/* Interactive Connected Flow Bar */}
        <div className="mt-12">
          <div className="relative grid gap-4 md:grid-cols-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden h-0.5 bg-slate-200 md:block"
            >
              <div
                className="h-full bg-gradient-to-r from-[#162BFF] to-[#00D4FF] transition-all duration-500"
                style={{ width: `${activeIndex * 50}%` }}
              />
            </div>

            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`group relative z-10 flex cursor-pointer flex-col rounded-3xl border p-6 text-left transition-all duration-300 lg:p-7 ${
                    isActive
                      ? 'border-[#162BFF] bg-white shadow-[0_20px_50px_rgba(22,43,255,0.12)]'
                      : 'border-slate-200/90 bg-white/75 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
                        isActive
                          ? 'bg-[#162BFF] text-white shadow-[0_8px_20px_rgba(22,43,255,0.35)]'
                          : 'bg-slate-100 text-[#091026] group-hover:bg-[#162BFF]/10 group-hover:text-[#162BFF]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`font-mono-tech text-xs font-semibold ${
                        isActive ? 'text-[#162BFF]' : 'text-slate-400'
                      }`}
                    >
                      {item.step} / 03
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-[#091026]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-600">{item.subtitle}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                          isActive
                            ? 'bg-[#162BFF]/10 text-[#162BFF]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Diagram + Active Stage Detail (both image & copy transition cleanly on click) */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-[#050918] text-white shadow-2xl">
          <div className="grid lg:grid-cols-12">
            {/* Visual side — changes per step */}
            <div className="relative h-64 overflow-hidden sm:h-72 lg:col-span-6 lg:h-auto lg:min-h-[380px]">
              <img
                key={activeStep.image}
                src={activeStep.image}
                alt={activeStep.imageAlt}
                loading="lazy"
                className="animate-fade-up h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050918] via-[#050918]/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#050918]" />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/15 bg-[#050918]/85 px-4 py-2.5 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <RefreshCw className="h-4 w-4 text-[#00D4FF]" />
                  <span className="font-mono-tech text-xs text-slate-200">
                    Conecte → Pergunte → Execute
                  </span>
                </div>
                <span className="font-mono-tech text-xs font-semibold text-[#00D4FF]">
                  Etapa {activeStep.step}
                </span>
              </div>
            </div>

            {/* Active stage explanation */}
            <div
              key={activeStep.id}
              className="animate-fade-up flex flex-col justify-between p-7 sm:p-9 lg:col-span-6 lg:p-11"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#162BFF]/20 px-3.5 py-1 font-mono-tech text-xs font-semibold text-[#93C5FD]">
                  {activeStep.step} — {activeStep.title}
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeStep.subtitle}
                </h3>

                <p className="mt-3.5 text-base leading-relaxed text-slate-300">
                  {activeStep.summary}
                </p>

                <div className="mt-5 rounded-2xl border-l-2 border-[#00D4FF] bg-white/[0.04] px-5 py-3.5">
                  <p className="text-sm font-medium text-white">{activeStep.takeaway}</p>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs text-slate-400">
                  Etapa {activeIndex + 1} de {HOW_IT_WORKS_STEPS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % HOW_IT_WORKS_STEPS.length)}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#00D4FF] transition-colors hover:text-white"
                >
                  Próxima etapa
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
