import React, { useState } from 'react';
import { Fingerprint, Headphones, Lock, ShieldAlert } from 'lucide-react';
import { SECURITY_IMAGE, WHATSAPP_URL } from '../data/bankData';

const SECURITY_PILLARS = [
  {
    icon: Fingerprint,
    title: 'Biometria facial e digital',
    description:
      'Autorização de transações e acesso ao aplicativo protegidos por validação biométrica exclusiva do seu aparelho.',
  },
  {
    icon: Lock,
    title: 'Criptografia de ponta a ponta',
    description:
      'Todos os dados cadastrais e movimentações trafegam com camadas bancárias de criptografia e chaves dinâmicas.',
  },
  {
    icon: ShieldAlert,
    title: 'Proteção contra fraudes 24h',
    description:
      'Monitoramento contínuo de comportamentos suspeitos, bloqueio rápido de cartão e alertas em tempo real no celular.',
  },
  {
    icon: Headphones,
    title: 'Atendimento humanizado',
    description:
      'Quando você precisa falar com alguém de verdade, nossa equipe atende por chat no aplicativo ou direto no WhatsApp.',
  },
];

export const SecuritySection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="seguranca"
      className="py-16 lg:py-24 bg-[#0B192C] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Imagem Editorial */}
          <div className="lg:col-span-5">
            <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-white/15 bg-[#132844]">
              {!imgError ? (
                <img
                  src={SECURITY_IMAGE}
                  alt="Executiva brasileira utilizando o aplicativo do Nascimento Bank com segurança em ambiente corporativo iluminado"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#0B192C] to-[#1D3A5F]">
                  <Lock className="w-12 h-12 text-[#D4AF37]" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B192C]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-6">
                <p className="text-xs font-medium text-[#34D399]">Proteção ativa o tempo todo</p>
                <p className="font-display text-lg font-semibold text-white mt-0.5">
                  Tranquilidade para movimentar seu patrimônio
                </p>
              </div>
            </div>
          </div>

          {/* Conteúdo */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold text-[#E3C45B] mb-2">
              Segurança e atendimento
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Tecnologia de defesa bancária com suporte humano sempre por perto.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed mb-8 max-w-2xl">
              Construímos cada fluxo pensando em prevenção real: controle granular de limites Pix,
              aprovação biométrica em operações sensíveis e especialistas prontos para ajudar em
              qualquer emergência.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 pt-6 border-t border-white/15">
              {SECURITY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="space-y-2">
                    <div className="w-10 h-10 rounded-lg bg-white/8 border border-white/12 text-[#E3C45B] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate-300">
                Precisa de orientação sobre abertura de conta ou segurança?
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#0B192C] bg-[#10B981] rounded-lg hover:bg-[#34D399] transition-colors whitespace-nowrap"
              >
                Falar com especialista
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
