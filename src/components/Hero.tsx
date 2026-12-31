import React, { useState } from 'react';
import { ArrowRight, Calculator, Shield } from 'lucide-react';
import { CREDIBILITY_METRICS, HERO_IMAGE } from '../data/bankData';

interface HeroProps {
  onOpenAccount: (accountType?: 'PF' | 'PJ') => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAccount }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative bg-[#0B192C] text-white overflow-hidden"
    >
      {/* Subtle architectural background gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12),transparent_52%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.08),transparent_48%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Texto Principal */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#E3C45B] tracking-wide mb-4">
              Banco digital completo para pessoas e empresas
            </p>

            <h1
              className="font-display font-bold tracking-tight text-white leading-[1.08] mb-5"
              style={{
                fontSize: 'clamp(2.2rem, 4.1vw, 3.6rem)',
                textWrap: 'balance',
              }}
            >
              Seu dinheiro com solidez de banco tradicional e agilidade digital.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
              Conta gratuita PF e PJ, cartão sem anuidade com versão virtual imediata, Pix 24 horas,
              crédito planejado e investimentos em um só aplicativo protegido de ponta a ponta.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenAccount('PF')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0B192C] bg-[#D4AF37] rounded-lg hover:bg-[#E3C45B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B192C]"
              >
                Abrir Conta Grátis
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#emprestimos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/25 rounded-lg hover:bg-white/10 hover:border-white/40 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <Calculator className="w-4 h-4 text-[#E3C45B]" />
                Simular Crédito
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span>Zero tarifa de manutenção</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>Pix gratuito e ilimitado</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>Proteção FGC em renda fixa</span>
            </div>
          </div>

          {/* Imagem Editorial Principal */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-full rounded-2xl overflow-hidden border border-white/15 bg-[#132844] shadow-2xl">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Smartphone azul-marinho e cartão metálico dourado do Nascimento Bank sobre mesa de pedra em escritório moderno"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B192C] to-[#1D3A5F]">
                  <Shield className="w-14 h-14 text-[#D4AF37] mb-3" />
                  <p className="font-display text-lg font-semibold text-white">Nascimento Bank</p>
                  <p className="text-sm text-slate-300 mt-1">
                    Plataforma bancária digital completa
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B192C]/85 via-[#0B192C]/15 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#E3C45B]">Cartão Black e Conta Digital</p>
                  <p className="font-display text-lg sm:text-xl font-semibold text-white">
                    Controle total da sua vida financeira
                  </p>
                </div>
                <p className="hidden sm:block text-right font-mono text-xs text-slate-200 tabular-nums">
                  104% CDI<br />
                  <span className="text-[#34D399]">Liquidez diária</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de Credibilidade */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {CREDIBILITY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-white tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#E3C45B]">{metric.label}</p>
              <p className="text-xs text-slate-300">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
