import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import {
  isValidCNPJ,
  isValidCPF,
  isValidEmail,
  maskCNPJ,
  maskCPF,
  maskPhone,
} from '../utils/bankUtils';

interface AccountModalProps {
  isOpen: boolean;
  initialType?: 'PF' | 'PJ';
  simulationSummary?: string | null;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

interface FormErrors {
  fullName?: string;
  document?: string;
  email?: string;
  phone?: string;
  terms?: string;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  initialType = 'PF',
  simulationSummary = null,
  onClose,
  onSwitchToLogin,
}) => {
  const [accountType, setAccountType] = useState<'PF' | 'PJ'>(initialType);
  const [fullName, setFullName] = useState('');
  const [document, setDocument] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [protocol, setProtocol] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setAccountType(initialType);
      setDocument('');
      setErrors({});
      setProtocol(null);
    }
  }, [isOpen, initialType]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleTypeChange = (type: 'PF' | 'PJ') => {
    setAccountType(type);
    setDocument('');
    setErrors((prev) => ({ ...prev, document: undefined }));
  };

  const handleDocumentChange = (value: string) => {
    setDocument(accountType === 'PF' ? maskCPF(value) : maskCNPJ(value));
    if (errors.document) setErrors((prev) => ({ ...prev, document: undefined }));
  };

  const handlePhoneChange = (value: string) => {
    setPhone(maskPhone(value));
    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 5 || !fullName.trim().includes(' ')) {
      nextErrors.fullName =
        accountType === 'PF'
          ? 'Informe seu nome e sobrenome completos.'
          : 'Informe a razão social completa da empresa.';
    }

    if (accountType === 'PF') {
      if (!isValidCPF(document)) {
        nextErrors.document = 'Informe um CPF válido (11 dígitos).';
      }
    } else if (!isValidCNPJ(document)) {
      nextErrors.document = 'Informe um CNPJ válido (14 dígitos).';
    }

    if (!isValidEmail(email)) {
      nextErrors.email = 'Informe um endereço de e-mail válido.';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um telefone com DDD válido.';
    }

    if (!acceptedTerms) {
      nextErrors.terms = 'Confirme o aceite da política de privacidade para continuar.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const generated = `NB-${new Date().getFullYear()}-${String(
      Math.floor(100000 + Math.random() * 900000)
    )}`;
    setProtocol(generated);
  };

  const handleResetAndClose = () => {
    setFullName('');
    setDocument('');
    setEmail('');
    setPhone('');
    setAcceptedTerms(false);
    setErrors({});
    setProtocol(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060F1C]/70 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl my-auto overflow-hidden">
        {/* Topo do Modal */}
        <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <BrandMark className="w-8 h-8 shrink-0" />
            <div>
              <h2
                id="account-modal-title"
                className="font-display text-xl font-bold text-[#0B192C]"
              >
                {protocol ? 'Solicitação recebida' : 'Abrir conta digital'}
              </h2>
              <p className="text-xs text-slate-500">
                {protocol
                  ? 'Cadastro enviado para análise'
                  : '100% digital e sem tarifa de manutenção'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Fechar janela"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0B192C] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-6">
          {protocol ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#10B981]/12 text-[#059669] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2">
                Bem-vindo ao Nascimento Bank!
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                Recebemos sua solicitação de conta <strong>{accountType}</strong> em nome de{' '}
                <strong>{fullName}</strong>. Enviaremos as próximas etapas para{' '}
                <strong className="break-all">{email}</strong>.
              </p>

              <div className="mt-5 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-left space-y-1">
                <p className="text-xs text-slate-500">Número do protocolo</p>
                <p className="font-mono text-base font-semibold text-[#0B192C] tabular-nums">
                  {protocol}
                </p>
                {simulationSummary && (
                  <p className="pt-2 mt-2 border-t border-slate-200 text-xs text-slate-600">
                    Simulação vinculada: {simulationSummary}
                  </p>
                )}
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Demonstração interativa: nenhum dado é enviado para servidores externos.
              </p>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B192C] rounded-lg hover:bg-[#132844] transition-colors cursor-pointer"
              >
                Concluir e voltar ao site
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {simulationSummary && (
                <div className="p-3.5 rounded-xl bg-[#0B192C]/5 border border-[#0B192C]/15 text-xs sm:text-sm text-[#0B192C]">
                  <span className="font-semibold">Simulação incluída:</span> {simulationSummary}
                </div>
              )}

              {/* Tipo de Conta PF / PJ */}
              <div>
                <span className="block text-sm font-semibold text-[#0B192C] mb-2">
                  Tipo de conta
                </span>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => handleTypeChange('PF')}
                    className={`py-2 px-3 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      accountType === 'PF'
                        ? 'bg-white text-[#0B192C] shadow-sm'
                        : 'text-slate-600 hover:text-[#0B192C]'
                    }`}
                  >
                    Pessoa Física (PF)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTypeChange('PJ')}
                    className={`py-2 px-3 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      accountType === 'PJ'
                        ? 'bg-white text-[#0B192C] shadow-sm'
                        : 'text-slate-600 hover:text-[#0B192C]'
                    }`}
                  >
                    Empresa (PJ)
                  </button>
                </div>
              </div>

              {/* Nome */}
              <div>
                <label
                  htmlFor="account-name"
                  className="block text-sm font-medium text-[#0B192C] mb-1.5"
                >
                  {accountType === 'PF' ? 'Nome completo' : 'Razão social'}
                </label>
                <input
                  id="account-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                  }}
                  placeholder={
                    accountType === 'PF' ? 'Ex.: Ana Paula Silva' : 'Ex.: Silva Comércio Ltda.'
                  }
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] ${
                    errors.fullName ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              {/* CPF ou CNPJ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="account-doc"
                    className="block text-sm font-medium text-[#0B192C] mb-1.5"
                  >
                    {accountType === 'PF' ? 'CPF' : 'CNPJ'}
                  </label>
                  <input
                    id="account-doc"
                    type="text"
                    inputMode="numeric"
                    value={document}
                    onChange={(e) => handleDocumentChange(e.target.value)}
                    placeholder={
                      accountType === 'PF' ? '000.000.000-00' : '00.000.000/0000-00'
                    }
                    className={`w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border bg-white text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] ${
                      errors.document ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.document && (
                    <p className="mt-1 text-xs text-red-600">{errors.document}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="account-phone"
                    className="block text-sm font-medium text-[#0B192C] mb-1.5"
                  >
                    Telefone / WhatsApp
                  </label>
                  <input
                    id="account-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder="(11) 90000-0000"
                    className={`w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border bg-white text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] ${
                      errors.phone ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* E-mail */}
              <div>
                <label
                  htmlFor="account-email"
                  className="block text-sm font-medium text-[#0B192C] mb-1.5"
                >
                  E-mail
                </label>
                <input
                  id="account-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="voce@exemplo.com.br"
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] ${
                    errors.email ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Termos */}
              <div>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      if (errors.terms) setErrors((p) => ({ ...p, terms: undefined }));
                    }}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-[#0B192C]"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    Concordo com a política de privacidade e autorizo o contato para continuidade
                    da abertura de conta (ambiente demonstrativo).
                  </span>
                </label>
                {errors.terms && (
                  <p className="mt-1 text-xs text-red-600">{errors.terms}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] rounded-lg hover:bg-[#E3C45B] transition-colors cursor-pointer"
              >
                Enviar solicitação de abertura
              </button>

              <p className="text-center text-xs text-slate-500 pt-1">
                Já é cliente?{' '}
                <button
                  type="button"
                  onClick={onSwitchToLogin}
                  className="font-semibold text-[#0B192C] underline underline-offset-2 hover:text-[#B89323] cursor-pointer"
                >
                  Acessar minha conta
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
