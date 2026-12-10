import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { BRAND } from '../data/content';

interface HeroProps {
  onOpenContact: () => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 900));
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
  const scrollOffsetBg = reducedMotion ? 0 : scrollY * (isDesktop ? 0.18 : 0.06);
  const scrollOffsetGlow = reducedMotion ? 0 : scrollY * (isDesktop ? 0.28 : 0.08);
  const pointerX = reducedMotion ? 0 : pointer.x * 18;
  const pointerY = reducedMotion ? 0 : pointer.y * 14;

  const scrollToSolutions = () => {
    document.getElementById('solucoes')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Apresentação Brain003"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#050918] pt-24 pb-20 lg:pt-28 lg:pb-24"
    >
      {/* Layer 1: Atmospheric volumetric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          transform: `translate3d(${pointerX * -0.4}px, ${scrollOffsetGlow * -0.4}px, 0)`,
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div className="absolute -right-32 top-1/4 h-[620px] w-[620px] rounded-full bg-[#162BFF]/25 blur-[140px]" />
        <div className="absolute right-1/4 bottom-0 h-[360px] w-[360px] rounded-full bg-[#00D4FF]/15 blur-[120px]" />
      </div>

      {/* Layer 2: Bespoke 3D Neural Data Sculpture with real parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          transform: `translate3d(${pointerX}px, ${scrollOffsetBg + pointerY}px, 0) scale(${
            reducedMotion ? 1 : 1.04
          })`,
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <picture>
          <source media="(min-width: 768px)" srcSet="/assets/images/hero-desktop.jpg" />
          <img
            src="/assets/images/hero-mobile.jpg"
            alt="Escultura tridimensional abstrata de um cérebro de dados formado por bilhões de conexões luminosas em azul elétrico e cromo"
            className="h-full w-full object-cover object-center opacity-90 md:object-right"
            fetchPriority="high"
          />
        </picture>

        {/* Legibility gradients — keeps typography razor-sharp while preserving the 3D sculpture */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050918] via-[#050918]/80 to-[#050918]/15 md:via-[#050918]/65 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050918] via-transparent to-[#050918]/55" />
      </div>

      {/* Layer 3: Foreground subtle optical flare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-synapse-grid opacity-30"
        style={{
          transform: `translate3d(${pointerX * 1.4}px, ${pointerY * 1.2}px, 0)`,
          transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Signature Eyebrow */}
          <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-[#00D4FF]/25 bg-[#091026]/80 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#00D4FF] shadow-[0_0_10px_#00D4FF]" />
            <span className="font-mono-tech text-xs font-medium tracking-wide text-slate-200">
              {BRAND.tagline}
            </span>
          </div>

          {/* Main Headline */}
          <h1
            className="animate-fade-up mt-7 font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-[4rem]"
            style={{ animationDelay: '80ms' }}
          >
            Inteligência que nasce de{' '}
            <span className="bg-gradient-to-r from-white via-[#93C5FD] to-[#00D4FF] bg-clip-text text-transparent">
              bilhões de conexões.
            </span>
          </h1>

          {/* Concise Value Line */}
          <p
            className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            A Brain003 conecta os dados da sua operação a sinais reais de consumo, mídia e
            fidelidade para gerar estratégias, planos e ações executadas por agentes de IA.
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-up mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            style={{ animationDelay: '220ms' }}
          >
            <button
              type="button"
              onClick={scrollToSolutions}
              className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#162BFF] px-7 py-4 text-sm font-semibold text-white shadow-[0_0_32px_rgba(22,43,255,0.5)] transition-all hover:bg-[#2E42FF] hover:shadow-[0_0_40px_rgba(22,43,255,0.7)]"
            >
              Conheça nossas soluções
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/10"
            >
              Fale com a Brain003
            </button>
          </div>

          {/* Highlighted Scale Anchor (Complements without competing with H1) */}
          <div
            className="animate-fade-up mt-12 inline-flex flex-wrap items-center gap-4 rounded-2xl border border-white/12 bg-[#091026]/75 px-5 py-4 backdrop-blur-md"
            style={{ animationDelay: '300ms' }}
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
              <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                21 bilhões+
              </span>
            </div>
            <div className="h-7 w-px bg-white/15 hidden sm:block" aria-hidden="true" />
            <p className="max-w-xs text-xs leading-snug text-slate-300 sm:text-sm">
              registros ativos acessados no ecossistema de dados conectado à Brain003.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Cue */}
      <a
        href="#escala"
        aria-label="Rolar para conhecer a escala de dados da Brain003"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium tracking-widest text-slate-400 uppercase transition-colors hover:text-white sm:flex"
      >
        <span className="font-mono-tech text-[10px]">Explorar</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/25 p-1">
          <ArrowDown className="animate-scroll-cue h-3 w-3 text-[#00D4FF]" />
        </span>
      </a>
    </section>
  );
}
