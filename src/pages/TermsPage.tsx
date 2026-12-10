import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/content';

const TOC = [
  { id: 'aceitacao', label: '1. Aceitação e escopo' },
  { id: 'uso-permitido', label: '2. Uso permitido do site' },
  { id: 'propriedade-intelectual', label: '3. Propriedade intelectual' },
  { id: 'links-terceiros', label: '4. Links para ambientes externos' },
  { id: 'disponibilidade', label: '5. Disponibilidade e atualizações' },
  { id: 'responsabilidade', label: '6. Limites de responsabilidade' },
  { id: 'alteracoes', label: '7. Atualizações destes termos' },
];

export function TermsPage() {
  useEffect(() => {
    document.title = 'Termos de Uso do Site | Brain003';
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
            Documentação Institucional
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            Termos de Uso do Site
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
            Condições gerais aplicáveis ao acesso e à navegação no site institucional da Brain003.
          </p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Table of Contents */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-white/10 bg-[#091026] p-6">
              <p className="font-mono-tech text-xs font-semibold tracking-wider text-white uppercase">
                Sumário
              </p>
              <nav aria-label="Sumário dos Termos de Uso" className="mt-4 space-y-2.5">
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
            <section id="aceitacao" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                1. Aceitação e escopo
              </h2>
              <p className="mt-3">
                Ao acessar e navegar por este site institucional da Brain003, o visitante concorda
                com as diretrizes descritas nestes Termos de Uso. Este documento regula apenas o uso
                deste ambiente institucional e informativo, não substituindo contratos comerciais,
                propostas ou acordos específicos eventualmente celebrados com clientes ou parceiros.
              </p>
            </section>

            <section id="uso-permitido" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                2. Uso permitido do site
              </h2>
              <p className="mt-3">
                O visitante compromete-se a utilizar este site de forma lícita, ética e compatível
                com sua finalidade institucional. Não é permitido tentar comprometer a segurança,
                disponibilidade ou integridade do ambiente, realizar coleta automatizada abusiva de
                conteúdo ou utilizar formulários para envio de informações falsas ou maliciosas.
              </p>
            </section>

            <section id="propriedade-intelectual" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                3. Propriedade intelectual
              </h2>
              <p className="mt-3">
                Marcas, logotipos, textos, elementos gráficos, composições visuais, layouts e
                materiais apresentados neste site pertencem à Brain003 ou às respectivas marcas do
                ecossistema Grupo Arka e licenciantes. O acesso ao site não concede licença ou
                autorização para reprodução, modificação ou uso comercial desses materiais sem
                autorização prévia.
              </p>
            </section>

            <section id="links-terceiros" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                4. Links para ambientes externos
              </h2>
              <p className="mt-3">
                Este site disponibiliza links para ambientes externos de marcas relacionadas ao
                ecossistema, incluindo{' '}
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
                . Esses links conduzem a páginas e plataformas externas que possuem suas próprias
                condições de uso e políticas de privacidade, independentes das diretrizes deste site.
              </p>
            </section>

            <section id="disponibilidade" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                5. Disponibilidade e atualizações de conteúdo
              </h2>
              <p className="mt-3">
                A Brain003 busca manter as informações institucionais atualizadas e o site acessível,
                podendo alterar, atualizar, suspender ou descontinuar seções, descrições de soluções
                ou funcionalidades a qualquer momento, sem aviso prévio.
              </p>
            </section>

            <section id="responsabilidade" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                6. Limites de responsabilidade
              </h2>
              <p className="mt-3">
                O conteúdo disponibilizado neste site tem caráter informativo e institucional. A
                Brain003 não se responsabiliza por indisponibilidades temporárias decorrentes de
                fatores técnicos externos, tampouco pelo conteúdo, disponibilidade ou práticas de
                sites e plataformas de terceiros acessados por meio de links externos.
              </p>
            </section>

            <section id="alteracoes" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold text-white">
                7. Atualizações destes termos
              </h2>
              <p className="mt-3">
                Estes Termos de Uso podem ser revisados periodicamente para refletir evoluções
                institucionais ou regulatórias. Recomendamos a consulta periódica desta página e do
                nosso{' '}
                <Link
                  to="/aviso-de-privacidade"
                  className="font-medium text-[#93C5FD] underline hover:text-white"
                >
                  Aviso de Privacidade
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
