import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ContactForm } from './ContactForm';

interface ContactModalProps {
  open: boolean;
  preselectedSolution?: string | null;
  onClose: () => void;
}

export function ContactModal({ open, preselectedSolution, onClose }: ContactModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050918]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#091026] p-6 text-white shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar formulário de contato"
          className="absolute right-5 top-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
          Fale com a Brain003
        </p>
        <h2
          id="contact-modal-title"
          className="mt-2 pr-10 font-display text-2xl font-bold text-white sm:text-3xl"
        >
          Vamos conversar sobre o seu diagnóstico.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Conte qual solução desperta seu interesse e o contexto da sua operação.
        </p>

        <div className="mt-6">
          <ContactForm
            preselectedSolution={preselectedSolution}
            onSuccessClose={onClose}
            compact
          />
        </div>
      </div>
    </div>
  );
}
