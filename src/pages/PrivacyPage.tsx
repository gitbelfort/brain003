import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/content';

const TOC = [
  { id: 'escopo', label: '1. Escopo deste aviso' },
  { id: 'dados-fornecidos', label: '2. Dados fornecidos voluntariamente' },
  { id: 'finalidade', label: '3. Finalidade do uso' },
  { id: 'cuidado', label: '4. Cuidado no tratamento' },
  { id: 'direitos', label: '5. Direitos do titular' },
  { id: 'links-externos', label: '6. Links externos e ecossistema' },
];

export function PrivacyPage() {
  useEffect(() => {
    document.title = 'Aviso de Privacidade | Brain003';
  }, []);

  return (
    <main className="min-h-screen bg-[#050918] pt-32 pb-24 text-slate-200">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#93C5FD] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para a página inicial
        </Link>

        <header className="mt-8 border-b border-white/10 pb-8">
          <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
            Transparência e Privacidade
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            Aviso de Privacidade
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
            Informações claras sobre como os dados fornecidos voluntariamente neste site
            institucional da Brain003 são tratados.
          </p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Table of Contents */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-white/10 bg-[#091026] p-6">
              <p className="font-mono-tech text-xs font-semibold tracking-wider text-white uppercase">
                Sumário
              </p>
              <nav aria-label="Sumário do Aviso de Privacidade" className="mt-4 space-y-2.5">
                {TOC.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block text-sm text-slate-400 transition-colors hover:text-[#00D4FF]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <article className="space-y-10 text-base leading-relaxed text-slate-300 lg:col-span-8">
            <section id="escopo" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">1. Escopo deste aviso</h2>
              <p className="mt-3">
                Este Aviso de Privacidade aplica-se à navegação no site institucional da Brain003 e
                ao envio voluntário de informações por meio do formulário de contato disponibilizado
                nesta página, quando a integração de recebimento estiver ativa.
              </p>
            </section>

            <section id="dados-fornecidos" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                2. Dados fornecidos voluntariamente
              </h2>
              <p className="mt-3">
                Ao optar por preencher o formulário de contato comercial quando ativo, o visitante
                pode fornecer as seguintes informações:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-300">
                <li>Nome;</li>
                <li>Site da empresa;</li>
                <li>E-mail corporativo;</li>
                <li>Telefone (campo opcional);</li>
                <li>Soluções de interesse selecionadas;</li>
                <li>Contexto ou objetivo de negócio da solicitação (campo opcional).</li>
              </ul>
            </section>

            <section id="finalidade" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                3. Finalidade do uso das informações
              </h2>
              <p className="mt-3">
                Quando o formulário estiver efetivamente conectado ao canal de atendimento da
                Brain003, os dados informados têm como finalidade receber, compreender e responder ao
                contato comercial solicitado pelo visitante, direcionando a conversa às soluções
                indicadas.
              </p>
            </section>

            <section id="cuidado" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                4. Cuidado no tratamento das informações
              </h2>
              <p className="mt-3">
                A Brain003 preza pela responsabilidade e transparência no tratamento de dados
                pessoais fornecidos por visitantes e potenciais clientes, utilizando as informações
                enviadas no formulário de forma compatível com a finalidade de atendimento
                comercial.
              </p>
            </section>

            <section id="direitos" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                5. Direitos do titular
              </h2>
              <p className="mt-3">
                O titular de dados pessoais pode buscar confirmação sobre a existência de
                tratamento, acesso, correção de informações incompletas ou desatualizadas e demais
                direitos previstos na legislação aplicável, pelos canais oficiais disponibilizados
                pela Brain003 quando ativados.
              </p>
            </section>

            <section id="links-externos" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                6. Links externos e marcas do ecossistema
              </h2>
              <p className="mt-3">
                Este site contém links para ambientes externos de marcas relacionadas ao ecossistema
                Grupo Arka, incluindo{' '}
                <a
                  href={BRAND.links.minu}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-[#93C5FD] underline hover:text-white"
                >
                  Minu
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>{' '}
                e{' '}
                <a
                  href={BRAND.links.core}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-[#93C5FD] underline hover:text-white"
                >
                  Core Mídia
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                . Ao clicar nesses links, o visitante é direcionado a ambientes externos sujeitos às
                suas próprias políticas de privacidade e condições de uso, que são independentes
                deste site.
              </p>
              <p className="mt-4">
                Consulte também os{' '}
                <Link
                  to="/termos-de-uso"
                  className="font-medium text-[#93C5FD] underline hover:text-white"
                >
                  Termos de Uso do Site
                </Link>
                .
              </p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
