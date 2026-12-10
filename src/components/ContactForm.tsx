import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import {
  CONTACT_FORM_ENDPOINT,
  FREE_EMAIL_DOMAINS,
  type ContactPayload,
} from '../config/contact';
import { FORM_SOLUTIONS_OPTIONS } from '../data/content';

interface ContactFormProps {
  preselectedSolution?: string | null;
  onSuccessClose?: () => void;
  compact?: boolean;
}

interface FormErrors {
  nome?: string;
  siteEmpresa?: string;
  emailCorporativo?: string;
  telefone?: string;
  solucoes?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'unconfigured' | 'error';

function formatPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function isValidDomainOrUrl(value: string): boolean {
  const cleaned = value.trim().replace(/^https?:\/\//i, '').replace(/\/.*$/, '');
  return /^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+$/.test(cleaned);
}

export function ContactForm({
  preselectedSolution,
  onSuccessClose,
  compact = false,
}: ContactFormProps) {
  const [nome, setNome] = useState('');
  const [siteEmpresa, setSiteEmpresa] = useState('');
  const [emailCorporativo, setEmailCorporativo] = useState('');
  const [telefone, setTelefone] = useState('');
  const [solucoes, setSolucoes] = useState<string[]>([]);
  const [contexto, setContexto] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (preselectedSolution) {
      setSolucoes((prev) =>
        prev.includes(preselectedSolution) ? prev : [...prev, preselectedSolution]
      );
    }
  }, [preselectedSolution]);

  const toggleSolution = (option: string) => {
    setSolucoes((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
    if (errors.solucoes) {
      setErrors((prev) => ({ ...prev, solucoes: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!nome.trim() || nome.trim().length < 2) {
      next.nome = 'Informe seu nome.';
    }
    if (!siteEmpresa.trim() || !isValidDomainOrUrl(siteEmpresa)) {
      next.siteEmpresa = 'Informe um site válido (ex.: suaempresa.com.br).';
    }
    const emailTrim = emailCorporativo.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailTrim || !emailRegex.test(emailTrim)) {
      next.emailCorporativo = 'Informe um e-mail corporativo válido.';
    } else {
      const domain = emailTrim.split('@')[1];
      if (FREE_EMAIL_DOMAINS.has(domain)) {
        next.emailCorporativo =
          'Utilize seu e-mail corporativo (domínios gratuitos como Gmail e Outlook não são aceitos).';
      }
    }
    if (telefone.trim()) {
      const digits = telefone.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 11) {
        next.telefone = 'Informe DDD + número com 10 ou 11 dígitos.';
      }
    }
    if (solucoes.length === 0) {
      next.solucoes = 'Selecione ao menos uma solução de interesse (ou "Ainda não sei").';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setErrorMessage('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload: ContactPayload = {
      nome: nome.trim(),
      siteEmpresa: siteEmpresa.trim(),
      emailCorporativo: emailCorporativo.trim(),
      telefone: telefone.trim() || undefined,
      solucoes,
      contexto: contexto.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };

    // Important: do NOT simulate a real submission when no endpoint is configured.
    if (!CONTACT_FORM_ENDPOINT) {
      setStatus('unconfigured');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Erro ao enviar (${response.status})`);
      }
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage(
        'Não foi possível concluir o envio neste momento. Verifique sua conexão e tente novamente.'
      );
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-8 text-center"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
        <h3 className="mt-4 font-display text-2xl font-bold text-white">Recebemos seu contato</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Obrigado. Nosso time vai analisar sua demanda e retornar em breve com os próximos passos.
        </p>
        {onSuccessClose && (
          <button
            type="button"
            onClick={onSuccessClose}
            className="mt-6 cursor-pointer rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#050918] transition-colors hover:bg-slate-200"
          >
            Fechar
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      {status === 'unconfigured' && (
        <div
          role="status"
          className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-left text-sm text-amber-100"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <div>
              <p className="font-semibold text-white">
                Dados validados — integração de envio ainda não conectada
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/90">
                Todos os campos foram validados corretamente, mas nenhuma mensagem foi enviada
                porque este ambiente ainda não possui um endpoint de destino configurado (
                <code className="font-mono-tech">VITE_CONTACT_FORM_ENDPOINT</code>). Conecte o
                serviço ou CRM da Brain003 para habilitar o envio real.
              </p>
            </div>
          </div>
        </div>
      )}

      {status === 'error' && errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-100"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-nome" className="block text-xs font-semibold text-slate-200">
            Nome <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="contact-nome"
            name="nome"
            type="text"
            required
            autoComplete="name"
            placeholder="Seu nome completo"
            value={nome}
            onChange={(e) => {
              setNome(e.target.value);
              if (errors.nome) setErrors((p) => ({ ...p, nome: undefined }));
            }}
            aria-invalid={Boolean(errors.nome)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050918]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00D4FF] focus:outline-none"
          />
          {errors.nome && <p className="mt-1.5 text-xs text-rose-400">{errors.nome}</p>}
        </div>

        <div>
          <label htmlFor="contact-site" className="block text-xs font-semibold text-slate-200">
            Site da empresa <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="contact-site"
            name="siteEmpresa"
            type="text"
            required
            placeholder="suaempresa.com.br"
            value={siteEmpresa}
            onChange={(e) => {
              setSiteEmpresa(e.target.value);
              if (errors.siteEmpresa) setErrors((p) => ({ ...p, siteEmpresa: undefined }));
            }}
            aria-invalid={Boolean(errors.siteEmpresa)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050918]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00D4FF] focus:outline-none"
          />
          {errors.siteEmpresa && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.siteEmpresa}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-200">
            E-mail corporativo <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="contact-email"
            name="emailCorporativo"
            type="email"
            required
            autoComplete="email"
            placeholder="nome@suaempresa.com.br"
            value={emailCorporativo}
            onChange={(e) => {
              setEmailCorporativo(e.target.value);
              if (errors.emailCorporativo) setErrors((p) => ({ ...p, emailCorporativo: undefined }));
            }}
            aria-invalid={Boolean(errors.emailCorporativo)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050918]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00D4FF] focus:outline-none"
          />
          {errors.emailCorporativo ? (
            <p className="mt-1.5 text-xs text-rose-400">{errors.emailCorporativo}</p>
          ) : (
            <p className="mt-1.5 text-[11px] text-slate-400">
              Não aceitamos e-mails gratuitos (Gmail, Outlook e similares).
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-telefone" className="block text-xs font-semibold text-slate-200">
            Telefone <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <input
            id="contact-telefone"
            name="telefone"
            type="tel"
            autoComplete="tel"
            placeholder="(11) 99999-0000"
            value={telefone}
            onChange={(e) => {
              setTelefone(formatPhoneBR(e.target.value));
              if (errors.telefone) setErrors((p) => ({ ...p, telefone: undefined }));
            }}
            aria-invalid={Boolean(errors.telefone)}
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050918]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00D4FF] focus:outline-none"
          />
          {errors.telefone ? (
            <p className="mt-1.5 text-xs text-rose-400">{errors.telefone}</p>
          ) : (
            <p className="mt-1.5 text-[11px] text-slate-400">
              Opcional. Informe DDD + número se preferir contato por ligação.
            </p>
          )}
        </div>
      </div>

      {/* Multi-select solutions */}
      <fieldset>
        <legend className="text-xs font-semibold text-slate-200">
          Soluções de interesse <span className="text-[#00D4FF]">*</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {FORM_SOLUTIONS_OPTIONS.map((option) => {
            const selected = solucoes.includes(option);
            return (
              <button
                key={option}
                type="button"
                onClick={() => toggleSolution(option)}
                aria-pressed={selected}
                className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                  selected
                    ? 'border-[#00D4FF] bg-[#162BFF] text-white shadow-[0_0_16px_rgba(22,43,255,0.45)]'
                    : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30 hover:text-white'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
        {errors.solucoes && <p className="mt-2 text-xs text-rose-400">{errors.solucoes}</p>}
      </fieldset>

      {/* Context */}
      <div>
        <label htmlFor="contact-contexto" className="block text-xs font-semibold text-slate-200">
          Contexto ou objetivo de negócio{' '}
          <span className="font-normal text-slate-400">(opcional)</span>
        </label>
        <textarea
          id="contact-contexto"
          name="contexto"
          rows={compact ? 3 : 4}
          placeholder="Conte brevemente qual desafio ou objetivo está por trás desta conversa."
          value={contexto}
          onChange={(e) => setContexto(e.target.value)}
          className="mt-1.5 w-full resize-none rounded-xl border border-white/15 bg-[#050918]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00D4FF] focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-relaxed text-slate-400">
          Consulte nossos{' '}
          <Link to="/termos-de-uso" className="text-slate-200 underline hover:text-[#00D4FF]">
            Termos de Uso
          </Link>{' '}
          e{' '}
          <Link
            to="/aviso-de-privacidade"
            className="text-slate-200 underline hover:text-[#00D4FF]"
          >
            Aviso de Privacidade
          </Link>
          .
        </p>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#162BFF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(22,43,255,0.45)] transition-all hover:bg-[#2E42FF] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            <>
              Fale com a Brain003
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
