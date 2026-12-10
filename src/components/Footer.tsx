import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/content';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchor = (href: string) => {
    if (href.startsWith('/#')) {
      const targetId = href.slice(2);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#040714] text-slate-400">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" aria-label="Brain003 — Página inicial" className="inline-block">
              <img
                src="/assets/logos/logo-brain003.png"
                alt="Logotipo Brain003"
                loading="lazy"
                className="h-12 w-auto object-contain sm:h-14"
                style={{ mixBlendMode: 'screen' }}
              />
            </Link>
            <p className="mt-4 font-mono-tech text-xs text-[#93C5FD]">{BRAND.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Inteligência artificial aplicada a dados, engajamento, fidelização, mídia e decisões
              de negócio.
            </p>
            <p className="mt-5 text-xs font-medium text-slate-300">{BRAND.ecosystem}</p>
          </div>

          {/* Internal Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-white uppercase">
              Navegação
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => handleAnchor(item.href)}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('/#contato')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Ecosystem External Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-white uppercase">
              Ecossistema
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={BRAND.links.minu}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  Minu
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.links.core}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  Core Mídia
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-white uppercase">
              Institucional
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/termos-de-uso" className="transition-colors hover:text-white">
                  Termos de Uso do Site
                </Link>
              </li>
              <li>
                <Link to="/aviso-de-privacidade" className="transition-colors hover:text-white">
                  Aviso de Privacidade
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>{BRAND.ecosystem}</p>
          <p>© {currentYear} Brain003. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
