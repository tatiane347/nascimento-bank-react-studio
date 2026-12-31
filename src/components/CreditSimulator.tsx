import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, RotateCcw } from 'lucide-react';
import { CREDIT_PRESETS } from '../data/bankData';
import {
  calculatePriceLoan,
  formatCurrency,
  formatCurrencyWhole,
} from '../utils/bankUtils';

interface CreditSimulatorProps {
  onApplySimulation: (summary: string) => void;
}

export const CreditSimulator: React.FC<CreditSimulatorProps> = ({
  onApplySimulation,
}) => {
  const [presetId, setPresetId] = useState<string>(CREDIT_PRESETS[0].id);
  const activePreset = useMemo(
    () => CREDIT_PRESETS.find((p) => p.id === presetId) ?? CREDIT_PRESETS[0],
    [presetId]
  );

  const [amount, setAmount] = useState<number>(CREDIT_PRESETS[0].defaultAmount);
  const [installments, setInstallments] = useState<number>(
    CREDIT_PRESETS[0].defaultInstallments
  );
  const [monthlyRate, setMonthlyRate] = useState<number>(
    CREDIT_PRESETS[0].defaultRate
  );

  const handleSelectPreset = (id: string) => {
    const preset = CREDIT_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setPresetId(preset.id);
    setAmount(preset.defaultAmount);
    setInstallments(preset.defaultInstallments);
    setMonthlyRate(preset.defaultRate);
  };

  const handleReset = () => {
    setAmount(activePreset.defaultAmount);
    setInstallments(activePreset.defaultInstallments);
    setMonthlyRate(activePreset.defaultRate);
  };

  const result = useMemo(
    () => calculatePriceLoan(amount, installments, monthlyRate),
    [amount, installments, monthlyRate]
  );

  const interestRatio = Math.max(0, 100 - result.principalRatio);

  const handleRequestProposal = () => {
    const summary = `${activePreset.label}: ${formatCurrencyWhole(amount)} em ${installments}x de ${formatCurrency(
      result.monthlyPayment
    )} (${monthlyRate.toFixed(2).replace('.', ',')}% a.m.)`;
    onApplySimulation(summary);
  };

  return (
    <section
      id="emprestimos"
      className="py-16 lg:py-24 bg-white border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-xs sm:text-sm font-semibold text-[#B89323] mb-2">
            Simulador de crédito interativo
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Calcule sua parcela e planeje seu próximo passo na hora.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Escolha a modalidade, ajuste valor, prazo e taxa mensal estimada para visualizar o
            cálculo pela Tabela Price em tempo real.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Painel de Controles */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-7">
              {/* Segmented control de modalidade */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-sm font-semibold text-[#0B192C]">
                    Modalidade de crédito
                  </span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0B192C] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Restaurar padrão
                  </button>
                </div>
                <div
                  role="tablist"
                  aria-label="Modalidade de crédito"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-slate-200/70 rounded-xl"
                >
                  {CREDIT_PRESETS.map((preset) => {
                    const isActive = preset.id === presetId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelectPreset(preset.id)}
                        className={`py-2.5 px-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'bg-white text-[#0B192C] shadow-sm'
                            : 'text-slate-600 hover:text-[#0B192C]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600">
                  {activePreset.description}
                </p>
              </div>

              {/* Valor desejado */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <label
                    htmlFor="sim-amount"
                    className="text-sm font-semibold text-[#0B192C]"
                  >
                    Valor desejado
                  </label>
                  <output
                    htmlFor="sim-amount"
                    className="font-mono text-lg sm:text-xl font-semibold text-[#0B192C] tabular-nums"
                  >
                    {formatCurrencyWhole(amount)}
                  </output>
                </div>
                <input
                  id="sim-amount"
                  type="range"
                  min={1000}
                  max={activePreset.maxAmount}
                  step={activePreset.maxAmount >= 250000 ? 5000 : 1000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="bank-slider"
                />
                <div className="mt-2 flex justify-between text-xs font-mono text-slate-500 tabular-nums">
                  <span>{formatCurrencyWhole(1000)}</span>
                  <span>{formatCurrencyWhole(activePreset.maxAmount)}</span>
                </div>
              </div>

              {/* Número de parcelas */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <label
                    htmlFor="sim-installments"
                    className="text-sm font-semibold text-[#0B192C]"
                  >
                    Número de parcelas
                  </label>
                  <output
                    htmlFor="sim-installments"
                    className="font-mono text-lg sm:text-xl font-semibold text-[#0B192C] tabular-nums"
                  >
                    {installments} {installments === 1 ? 'mês' : 'meses'}
                  </output>
                </div>
                <input
                  id="sim-installments"
                  type="range"
                  min={3}
                  max={activePreset.maxInstallments}
                  step={activePreset.maxInstallments > 84 ? 6 : 1}
                  value={installments}
                  onChange={(e) => setInstallments(Number(e.target.value))}
                  className="bank-slider"
                />
                <div className="mt-2 flex justify-between text-xs font-mono text-slate-500 tabular-nums">
                  <span>3 meses</span>
                  <span>{activePreset.maxInstallments} meses</span>
                </div>
              </div>

              {/* Taxa estimada */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <label
                    htmlFor="sim-rate"
                    className="text-sm font-semibold text-[#0B192C]"
                  >
                    Taxa de juros estimada
                  </label>
                  <output
                    htmlFor="sim-rate"
                    className="font-mono text-lg sm:text-xl font-semibold text-[#0B192C] tabular-nums"
                  >
                    {monthlyRate.toFixed(2).replace('.', ',')}% a.m.
                  </output>
                </div>
                <input
                  id="sim-rate"
                  type="range"
                  min={0.69}
                  max={4.99}
                  step={0.05}
                  value={monthlyRate}
                  onChange={(e) => setMonthlyRate(Number(e.target.value))}
                  className="bank-slider"
                />
                <div className="mt-2 flex justify-between text-xs font-mono text-slate-500 tabular-nums">
                  <span>0,69% a.m.</span>
                  <span>4,99% a.m.</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed pt-4 border-t border-slate-200">
              Simulação meramente informativa utilizando amortização fixa (Tabela Price). Taxas
              finais, IOF e CET variam conforme análise cadastral e relacionamento.
            </p>
          </div>

          {/* Painel de Resultados */}
          <div className="lg:col-span-5 bg-[#0B192C] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center gap-2.5 text-[#E3C45B] mb-6">
                <Calculator className="w-5 h-5" />
                <span className="text-sm font-semibold">Resumo estimado da proposta</span>
              </div>

              <div className="pb-6 border-b border-white/15">
                <p className="text-xs sm:text-sm text-slate-300 mb-1">
                  Valor estimado da parcela
                </p>
                <p
                  aria-live="polite"
                  className="font-display text-4xl sm:text-[2.65rem] font-bold text-[#E3C45B] tabular-nums tracking-tight leading-none"
                >
                  {formatCurrency(result.monthlyPayment)}
                </p>
                <p className="mt-2 text-xs text-slate-300 font-mono tabular-nums">
                  em {installments}x · {monthlyRate.toFixed(2).replace('.', ',')}% a.m. (
                  {result.annualEffectiveRate.toFixed(2).replace('.', ',')}% a.a.)
                </p>
              </div>

              <dl className="divide-y divide-white/10 text-sm my-4">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-300">Valor solicitado</dt>
                  <dd className="font-mono font-semibold text-white tabular-nums">
                    {formatCurrency(amount)}
                  </dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-300">Juros totais estimados</dt>
                  <dd className="font-mono font-semibold text-[#E3C45B] tabular-nums">
                    {formatCurrency(result.totalInterest)}
                  </dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-300">Total estimado a pagar</dt>
                  <dd className="font-mono font-semibold text-white tabular-nums">
                    {formatCurrency(result.totalPayment)}
                  </dd>
                </div>
              </dl>

              {/* Composição Principal vs Juros */}
              <div className="mt-6">
                <div className="flex justify-between text-xs text-slate-300 mb-2 font-mono tabular-nums">
                  <span>Principal ({result.principalRatio.toFixed(1).replace('.', ',')}%)</span>
                  <span>Juros ({interestRatio.toFixed(1).replace('.', ',')}%)</span>
                </div>
                <div
                  className="w-full h-2.5 rounded-full overflow-hidden bg-white/15 flex"
                  role="img"
                  aria-label={`Composição: ${result.principalRatio.toFixed(0)}% principal e ${interestRatio.toFixed(0)}% juros`}
                >
                  <div
                    className="h-full bg-[#10B981] transition-all duration-200"
                    style={{ width: `${result.principalRatio}%` }}
                  />
                  <div
                    className="h-full bg-[#D4AF37] transition-all duration-200"
                    style={{ width: `${interestRatio}%` }}
                  />
                </div>
                <div className="mt-2.5 flex items-center gap-5 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#10B981]" aria-hidden="true" />
                    Valor recebido
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#D4AF37]" aria-hidden="true" />
                    Encargos estimados
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRequestProposal}
              className="mt-8 w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm sm:text-base font-semibold text-[#0B192C] bg-[#D4AF37] rounded-lg hover:bg-[#E3C45B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Solicitar esta proposta
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
