import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { CREDIT_TEXT, NAV_LINKS, SOCIAL_LINKS } from '../data/bankData';

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      );
    default:
      return null;
  }
}

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B192C] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Marca */}
          <div className="md:col-span-5 space-y-4">
            <a href="#inicio" className="inline-flex items-center gap-2.5">
              <BrandMark className="w-8 h-8 shrink-0" />
              <span className="font-display text-lg font-bold tracking-tight text-white">
                Nascimento <span className="text-[#D4AF37]">Bank</span>
              </span>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Soluções financeiras completas para pessoa física e jurídica: conta digital gratuita,
              cartões sem anuidade, Pix 24h, crédito planejado, seguros e investimentos.
            </p>
            <p className="text-xs text-slate-400">
              Atendimento via WhatsApp:{' '}
              <span className="font-mono text-slate-200 tabular-nums">(11) 91052-6709</span>
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Navegação</h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-[#E3C45B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Redes Sociais e Voltar ao topo */}
          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-display text-sm font-semibold text-white mb-4">
                Redes sociais
              </h3>
              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="w-10 h-10 rounded-lg bg-white/8 border border-white/15 text-slate-200 hover:text-[#0B192C] hover:bg-[#D4AF37] hover:border-[#D4AF37] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-100 border border-white/20 rounded-lg hover:bg-white/10 hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4 text-[#D4AF37]" />
                Voltar ao topo
              </button>
            </div>
          </div>
        </div>

        {/* Rodapé inferior com crédito obrigatório */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p className="font-medium text-[#E3C45B] text-center sm:text-left">{CREDIT_TEXT}</p>
          <p className="text-slate-400 text-center sm:text-right">
            © {new Date().getFullYear()} Nascimento Bank. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
