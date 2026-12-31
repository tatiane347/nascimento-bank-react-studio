import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Lock, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToAccount: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onSwitchToAccount,
}) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setError(null);
      setSubmitted(false);
      setPassword('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (identifier.trim().length < 5) {
      setError('Informe seu CPF, CNPJ ou e-mail cadastrado.');
      return;
    }
    if (password.trim().length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060F1C]/70 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl my-auto overflow-hidden">
        <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <BrandMark className="w-8 h-8 shrink-0" />
            <div>
              <h2
                id="login-modal-title"
                className="font-display text-xl font-bold text-[#0B192C]"
              >
                Acessar Conta
              </h2>
              <p className="text-xs text-slate-500">Ambiente protegido por criptografia</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0B192C] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#10B981]/12 text-[#059669] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Autenticação demonstrativa validada
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                O formulário validou suas credenciais com segurança no navegador. Esta versão é
                uma vitrine interativa do Nascimento Bank sem conexão a contas reais.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B192C] rounded-lg hover:bg-[#132844] transition-colors cursor-pointer"
              >
                Voltar à página inicial
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="login-identifier"
                  className="block text-sm font-medium text-[#0B192C] mb-1.5"
                >
                  CPF, CNPJ ou e-mail
                </label>
                <input
                  id="login-identifier"
                  type="text"
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="000.000.000-00 ou seu@email.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-sm font-medium text-[#0B192C] mb-1.5"
                >
                  Senha de acesso
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Digite sua senha"
                    className="w-full pl-3.5 pr-11 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-[#0B192C] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && <p className="text-xs text-red-600">{error}</p>}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#0B192C] rounded-lg hover:bg-[#132844] transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4 text-[#D4AF37]" />
                Entrar na conta
              </button>

              <p className="text-center text-xs text-slate-500 pt-1">
                Ainda não tem conta?{' '}
                <button
                  type="button"
                  onClick={onSwitchToAccount}
                  className="font-semibold text-[#0B192C] underline underline-offset-2 hover:text-[#B89323] cursor-pointer"
                >
                  Abrir conta grátis
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
