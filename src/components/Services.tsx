import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CreditCard,
  Globe2,
  Landmark,
  ReceiptText,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  CARDS_IMAGE,
  INVESTMENTS_IMAGE,
  INVESTMENT_OPTIONS,
} from '../data/bankData';

interface ServicesProps {
  onOpenAccount: (accountType?: 'PF' | 'PJ') => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenAccount }) => {
  const [cardsImgError, setCardsImgError] = useState(false);
  const [investImgError, setInvestImgError] = useState(false);

  return (
    <>
      {/* Serviços Bancários Completos */}
      <section id="contas" className="py-16 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 lg:mb-14">
            <p className="text-xs sm:text-sm font-semibold text-[#B89323] mb-2">
              Serviços bancários completos
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Tudo o que você espera de um banco, em uma experiência limpa e direta.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Do pagamento diário à construção de patrimônio, reunimos contas, crédito, proteção e
              câmbio sem letras miúdas nem tarifas ocultas.
            </p>
          </div>

          {/* Grid Assimétrico Bento */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 01 - Conta Digital PF e PJ (Destaque duplo) */}
            <article className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#0B192C]/30">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#0B192C] text-[#D4AF37] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">01</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B192C] mb-2.5">
                  Conta Digital Gratuita (PF e PJ)
                </h3>
                <p className="text-slate-600 leading-relaxed max-w-2xl">
                  Gerencie finanças pessoais ou fluxo de caixa da sua empresa em poucos cliques.
                  Emissão de boletos, extratos em PDF/OFX, folha de pagamento simplificada e zero
                  mensalidade para manter sua conta ativa.
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600">
                  <span>Pessoa Física</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>MEI e Empresas</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>Abertura em 5 minutos</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenAccount('PF')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B89323] transition-colors cursor-pointer"
                  >
                    Abrir conta PF
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAccount('PJ')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] hover:text-[#0B192C] transition-colors cursor-pointer"
                  >
                    Conta PJ
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* 02 - Pix 24/7 */}
            <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#0B192C]/30">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#10B981]/12 text-[#059669] flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">02</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2.5">
                  Pix e Transferências 24/7
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Envie e receba valores instantaneamente a qualquer hora do dia, inclusive fins de
                  semana e feriados, com Pix Copia e Cola, QR Code e agendamento recorrente.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-100 text-xs sm:text-sm font-medium text-[#059669]">
                Gratuito e ilimitado para clientes PF
              </p>
            </article>

            {/* 03 - Cartão Crédito e Débito */}
            <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#0B192C]/30">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#0B192C] text-[#D4AF37] flex items-center justify-center shrink-0">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">03</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2.5">
                  Cartão sem Anuidade e Virtual
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Crédito e débito internacional sem anuidade, pagamento por aproximação e criação
                  imediata de cartões virtuais para compras online seguras.
                </p>
              </div>
              <a
                href="#cartoes"
                className="mt-6 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B89323] transition-colors"
              >
                Conhecer cartões
                <ArrowRight className="w-4 h-4" />
              </a>
            </article>

            {/* 04 - Empréstimos e Financiamentos */}
            <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#0B192C]/30">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 text-[#9A7A16] flex items-center justify-center shrink-0">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">04</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2.5">
                  Empréstimos e Financiamentos
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Linhas para crédito pessoal, consignado, veículos e imóveis com taxas claras,
                  parcelamento flexível e simulação online sem compromisso.
                </p>
              </div>
              <a
                href="#emprestimos"
                className="mt-6 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B89323] transition-colors"
              >
                Ir para o simulador
                <ArrowRight className="w-4 h-4" />
              </a>
            </article>

            {/* 05 - Investimentos */}
            <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#0B192C]/30">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#10B981]/12 text-[#059669] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">05</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2.5">
                  Investimentos Completos
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  CDB, LCI/LCA isentos de IR, Tesouro Direto, fundos e renda fixa selecionados com
                  aplicação mínima acessível e resgate ágil.
                </p>
              </div>
              <a
                href="#investimentos"
                className="mt-6 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B89323] transition-colors"
              >
                Explorar carteira
                <ArrowRight className="w-4 h-4" />
              </a>
            </article>

            {/* 06 - Seguros e Consórcios */}
            <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#0B192C]/30">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 text-[#0B192C] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">06</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2.5">
                  Seguros e Consórcios
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Proteja sua vida, celular, automóvel e residência com planos mensais flexíveis e
                  consórcios sem juros abusivos para planejar grandes conquistas.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-500">
                Vida · Celular · Auto · Residência
              </p>
            </article>

            {/* 07 - Câmbio e Conta Internacional */}
            <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#0B192C]/30">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 text-[#0B192C] flex items-center justify-center shrink-0">
                    <Globe2 className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">07</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2.5">
                  Câmbio e Conta Internacional
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Converta reais para dólar e euro com cotação transparente, realize remessas
                  internacionais e utilize seu cartão em viagens sem surpresas na fatura.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-500">
                Dólar · Euro · Remessas globais
              </p>
            </article>

            {/* 08 - Pagamento de Boletos e Gestão Financeira */}
            <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#0B192C]/30">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 text-[#0B192C] flex items-center justify-center shrink-0">
                    <ReceiptText className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">08</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2.5">
                  Boletos e Gestão Financeira
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Pague boletos, tributos e contas de consumo por código de barras ou DDA, e
                  acompanhe gastos categorizados em tempo real pelo celular.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-500">
                DDA automático · Controle por categoria
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Spotlight de Cartões */}
      <section id="cartoes" className="py-16 lg:py-24 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] rounded-2xl overflow-hidden bg-[#0B192C] border border-slate-200">
                {!cardsImgError ? (
                  <img
                    src={CARDS_IMAGE}
                    alt="Cartões metálicos azul-marinho e dourado do Nascimento Bank sem anuidade"
                    referrerPolicy="no-referrer"
                    onError={() => setCardsImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#0B192C] to-[#1D3A5F] text-white">
                    <CreditCard className="w-12 h-12 text-[#D4AF37]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-[#B89323] mb-2">
                Cartões Nascimento Bank
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] leading-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                Sem anuidade, aceito no mundo inteiro e pronto para compras online.
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-7">
                Escolha entre o cartão Platinum azul-marinho para o dia a dia ou o cartão Black
                dourado com benefícios de viagem e atendimento prioritário. Gere múltiplos cartões
                virtuais com limite dedicado em segundos.
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-slate-200">
                <div>
                  <dt className="text-sm font-bold text-[#0B192C]">Anuidade zero</dt>
                  <dd className="text-sm text-slate-600 mt-1">
                    Sem cobrança mensal ou exigência mínima de gasto na linha Platinum.
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-[#0B192C]">Cartão virtual instantâneo</dt>
                  <dd className="text-sm text-slate-600 mt-1">
                    Crie, bloqueie ou exclua cartões virtuais para assinaturas e e-commerce.
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-[#0B192C]">Aproximação e carteiras</dt>
                  <dd className="text-sm text-slate-600 mt-1">
                    Compatível com pagamentos por aproximação no celular e no relógio.
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-[#0B192C]">Cashback transparente</dt>
                  <dd className="text-sm text-slate-600 mt-1">
                    Retorno direto em conta ou convertido automaticamente em CDB.
                  </dd>
                </div>
              </dl>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenAccount('PF')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B192C] rounded-lg hover:bg-[#132844] transition-colors cursor-pointer"
                >
                  Solicitar meu cartão
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight de Investimentos */}
      <section id="investimentos" className="py-16 lg:py-24 bg-[#F1F5F9] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-[#059669] mb-2">
                Investimentos e gestão patrimonial
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] leading-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                Renda fixa, fundos e Tesouro com clareza de rentabilidade e liquidez.
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-7">
                Monte sua carteira de acordo com seu horizonte e tolerância a risco, sem sair da
                sua conta digital. Valores ilustrativos de referência do mercado:
              </p>

              <div className="divide-y divide-slate-200/90 border-y border-slate-200/90">
                {INVESTMENT_OPTIONS.map((item) => (
                  <div
                    key={item.name}
                    className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5"
                  >
                    <div>
                      <p className="font-display text-base font-bold text-[#0B192C]">{item.name}</p>
                      <p className="text-xs sm:text-sm text-slate-600">
                        {item.profile} <span aria-hidden="true">·</span> {item.liquidity}
                      </p>
                    </div>
                    <p className="font-mono text-sm font-semibold text-[#059669] tabular-nums whitespace-nowrap">
                      {item.rate}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenAccount('PF')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] rounded-lg hover:bg-[#E3C45B] transition-colors cursor-pointer"
                >
                  Começar a investir
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] rounded-2xl overflow-hidden bg-[#0B192C] border border-slate-200">
                {!investImgError ? (
                  <img
                    src={INVESTMENTS_IMAGE}
                    alt="Ambiente executivo de assessoria de investimentos com vista panorâmica da cidade ao entardecer"
                    referrerPolicy="no-referrer"
                    onError={() => setInvestImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#0B192C] to-[#132844] text-white">
                    <TrendingUp className="w-12 h-12 text-[#10B981]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
