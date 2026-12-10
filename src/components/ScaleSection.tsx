import { BRAND, SCALE_METRICS } from '../data/content';

export function ScaleSection() {
  return (
    <section
      id="escala"
      aria-labelledby="escala-heading"
      className="relative overflow-hidden border-y border-white/10 bg-[#070D21] py-20 lg:py-28"
    >
      {/* Subtle cobalt top accent beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#162BFF] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[720px] -translate-x-1/2 rounded-full bg-[#162BFF]/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
              Escala e profundidade do ecossistema
            </p>
            <h2
              id="escala-heading"
              className="mt-3 max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl"
            >
              A dimensão de dados que sustenta cada decisão.
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-slate-400 md:text-right">
            {BRAND.ecosystem}
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {SCALE_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8 transition-all duration-300 hover:border-[#162BFF]/60 hover:bg-white/[0.05] lg:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs text-slate-500">0{idx + 1}</span>
                <span className="h-2 w-2 rounded-full bg-[#162BFF] transition-shadow group-hover:shadow-[0_0_12px_#00D4FF]" />
              </div>

              <div className="mt-8">
                <p className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-none">
                  {metric.value}
                </p>
                <p className="mt-4 font-display text-lg font-semibold text-[#93C5FD]">
                  {metric.label}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {metric.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
