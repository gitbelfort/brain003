/**
 * Configuração de integração do formulário de contato.
 * Defina VITE_CONTACT_FORM_ENDPOINT no ambiente de produção para ativar o envio real.
 */
export const CONTACT_FORM_ENDPOINT: string =
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() ?? '';

export const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'outlook.com',
  'outlook.com.br',
  'hotmail.com',
  'hotmail.com.br',
  'live.com',
  'msn.com',
  'yahoo.com',
  'yahoo.com.br',
  'icloud.com',
  'me.com',
  'uol.com.br',
  'bol.com.br',
  'terra.com.br',
  'proton.me',
  'protonmail.com',
]);

export interface ContactPayload {
  nome: string;
  siteEmpresa: string;
  emailCorporativo: string;
  telefone?: string;
  solucoes: string[];
  contexto?: string;
  submittedAt: string;
}
