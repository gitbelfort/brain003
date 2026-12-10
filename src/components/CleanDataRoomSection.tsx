import { ArrowLeftRight, Database, Shield } from 'lucide-react';

export function CleanDataRoomSection() {
  return (
    <section
      id="clean-data-room"
      aria-labelledby="clean-data-room-heading"
      className="relative overflow-hidden bg-[#050918] py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#162BFF]/15 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left editorial copy + 2 visual stages */}
          <div className="lg:col-span-6">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
              Data Clean Room
            </p>
            <h2
              id="clean-data-room-heading"
              className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Seu dado não precisa sair de casa para retornar com insights.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Precisão para cruzar sinais estratégicos preservando a origem dos seus dados.
            </p>

            <div className="mt-9 space-y-5">
              {/* Stage 1 */}
              <div className="rounded-3xl border border-white/10 bg-[#091026]/90 p-6 transition-colors hover:border-[#162BFF]/60">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#162BFF]/20 text-[#00D4FF] ring-1 ring-[#162BFF]/40">
                    <Database className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tech text-xs font-semibold text-[#00D4FF]">
                        01
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">Conexão</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      A Brain003 se conecta ao armazenamento já utilizado pelo cliente. O dado não é
                      copiado, movido nem muda de dono — a plataforma atua como camada de
                      processamento.
                    </p>
                  </div>
                </div>
              </div>

              {/* Stage 2 */}
              <div className="rounded-3xl border border-white/10 bg-[#091026]/90 p-6 transition-colors hover:border-[#00D4FF]/50">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#00D4FF]/15 text-[#00D4FF] ring-1 ring-[#00D4FF]/35">
                    <ArrowLeftRight className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tech text-xs font-semibold text-[#00D4FF]">
                        02
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">Cruzamento</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      O enriquecimento acontece em um Data Clean Room: ambiente neutro no qual
                      nenhuma parte acessa o dado bruto da outra. A Brain003 agrega informações
                      estratégicas a partir de grupos de clientes semelhantes, segmentos e
                      lookalikes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right visual composition + clean architectural flow diagram */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#091026] shadow-2xl">
              <div className="relative aspect-video w-full overflow-hidden">
                <img
                  src="/assets/images/data-clean-room.jpg"
                  alt="Representação abstrata tridimensional de duas câmaras translúcidas projetando feixes de luz em um prisma óptico neutro central, simbolizando um Data Clean Room"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091026] via-transparent to-transparent" />
              </div>

              {/* Minimal architectural flow diagram */}
              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-3 items-center gap-3 text-center">
                  <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5">
                    <p className="font-mono-tech text-[10px] tracking-wider text-slate-400 uppercase">
                      Origem
                    </p>
                    <p className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">
                      Base do Cliente
                    </p>
                  </div>

                  <div className="relative rounded-2xl border border-[#00D4FF]/50 bg-[#162BFF]/20 p-3.5 shadow-[0_0_24px_rgba(22,43,255,0.28)]">
                    <Shield
                      className="mx-auto mb-1 h-4 w-4 text-[#00D4FF]"
                      aria-hidden="true"
                    />
                    <p className="font-display text-xs font-bold text-white sm:text-sm">
                      Clean Room
                    </p>
                    <p className="mt-0.5 font-mono-tech text-[9px] text-[#93C5FD]">
                      Ambiente Neutro
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#162BFF]/45 bg-[#162BFF]/10 p-3.5">
                    <p className="font-mono-tech text-[10px] tracking-wider text-[#93C5FD] uppercase">
                      Ecossistema
                    </p>
                    <p className="mt-1 font-display text-xs font-semibold text-white sm:text-sm">
                      Sinais Brain003
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                  <p className="text-xs text-slate-300">
                    Retorno em <span className="font-semibold text-white">segmentos, lookalikes e insights agregados</span> — sem exposição de dados brutos entre as partes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
