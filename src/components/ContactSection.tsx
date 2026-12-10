import { ContactForm } from './ContactForm';
import { BRAND } from '../data/content';

interface ContactSectionProps {
  preselectedSolution?: string | null;
}

export function ContactSection({ preselectedSolution }: ContactSectionProps) {
  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="relative overflow-hidden bg-[#050918] py-24 lg:py-32"
    >
      {/* Dramatic Cobalt Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[#162BFF]/25 blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#0D163A] via-[#091026] to-[#050918] p-8 shadow-2xl sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left strong closing message */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#162BFF]/20 px-3.5 py-1 font-mono-tech text-xs font-medium text-[#93C5FD]">
                {BRAND.tagline}
              </span>
              <h2
                id="contato-heading"
                className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-4xl"
              >
                Comece pelo diagnóstico e descubra o que seus dados não te contam.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                Conte qual solução faz sentido para o momento da sua operação e o contexto do seu
                negócio. Nosso time analisa sua demanda para estruturar uma conversa prática e
                direcionada.
              </p>

              <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-xs text-slate-400">
                <p>· Diagnóstico orientado ao contexto da sua operação</p>
                <p>· Seis módulos combináveis de IA, mídia, consumo e produto</p>
                <p>· Arquitetura preparada para Data Clean Room</p>
              </div>
            </div>

            {/* Right Form */}
            <div className="rounded-3xl border border-white/10 bg-[#050918]/65 p-6 sm:p-8 lg:col-span-7">
              <ContactForm preselectedSolution={preselectedSolution} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
