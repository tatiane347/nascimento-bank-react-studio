import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { CREDIT_TEXT, NAV_LINKS } from '../data/bankData';

interface HeaderProps {
  onOpenLogin: () => void;
  onOpenAccount: (accountType?: 'PF' | 'PJ') => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenLogin, onOpenAccount }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Barra superior fina obrigatória com créditos */}
      <div className="bg-[#0B192C] text-slate-100 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-center">
          <p className="text-[11px] sm:text-xs font-medium tracking-wide text-[#E8D081] truncate text-center">
            {CREDIT_TEXT}
          </p>
        </div>
      </div>

      {/* Cabeçalho principal */}
      <header
        className={`w-full transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-slate-200/90 shadow-sm'
            : 'bg-white border-slate-200/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-6">
          {/* Logotipo */}
          <a
            href="#inicio"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md"
          >
            <BrandMark className="w-8 h-8 shrink-0" />
            <span className="font-display text-lg font-bold tracking-tight text-[#0B192C] whitespace-nowrap">
              Nascimento <span className="text-[#B89323]">Bank</span>
            </span>
          </a>

          {/* Navegação Desktop */}
          <nav
            aria-label="Navegação principal"
            className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#0B192C] transition-colors py-1 border-b-2 border-transparent hover:border-[#D4AF37]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Navegação Tablet (compacta) */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex xl:hidden items-center gap-4 text-[13px] font-medium text-slate-600"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#0B192C] transition-colors py-1 border-b-2 border-transparent hover:border-[#D4AF37]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Ações Desktop / Tablet */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="px-4 py-2 text-sm font-semibold text-[#0B192C] border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-[#0B192C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              Acessar Conta
            </button>
            <button
              type="button"
              onClick={() => onOpenAccount('PF')}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#0B192C] rounded-lg hover:bg-[#132844] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              Abrir Conta
            </button>
          </div>

          {/* Botão Menu Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0B192C] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Drawer Mobile */}
        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden border-t border-slate-200 bg-white px-4 sm:px-6 pt-3 pb-6 shadow-lg"
          >
            <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="py-3 text-base font-medium text-slate-700 hover:text-[#0B192C] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-[#0B192C] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Acessar Conta
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAccount('PF');
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B192C] rounded-lg hover:bg-[#132844] transition-colors cursor-pointer"
              >
                Abrir Conta Grátis
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
