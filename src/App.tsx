/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { CreditSimulator } from './components/CreditSimulator';
import { SecuritySection } from './components/SecuritySection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { AccountModal } from './components/AccountModal';
import { LoginModal } from './components/LoginModal';

export default function App() {
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [accountInitialType, setAccountInitialType] = useState<'PF' | 'PJ'>('PF');
  const [simulationSummary, setSimulationSummary] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const handleOpenAccount = (type: 'PF' | 'PJ' = 'PF') => {
    setSimulationSummary(null);
    setAccountInitialType(type);
    setLoginModalOpen(false);
    setAccountModalOpen(true);
  };

  const handleApplySimulation = (summary: string) => {
    setSimulationSummary(summary);
    setAccountInitialType('PF');
    setLoginModalOpen(false);
    setAccountModalOpen(true);
  };

  const handleOpenLogin = () => {
    setAccountModalOpen(false);
    setLoginModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B192C] overflow-x-clip">
      <Header onOpenLogin={handleOpenLogin} onOpenAccount={handleOpenAccount} />

      <main className="flex-1">
        <Hero onOpenAccount={handleOpenAccount} />
        <Services onOpenAccount={handleOpenAccount} />
        <CreditSimulator onApplySimulation={handleApplySimulation} />
        <SecuritySection />
        <FaqSection />

        {/* Chamada final para abertura de conta */}
        <section className="py-14 lg:py-20 bg-white border-t border-slate-200/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B192C]"
                style={{ textWrap: 'balance' }}
              >
                Pronto para simplificar sua vida financeira no Nascimento Bank?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Abra sua conta digital PF ou PJ gratuitamente em poucos minutos e gerencie tudo
                em um só lugar.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
              <button
                type="button"
                onClick={() => handleOpenAccount('PF')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B192C] rounded-lg hover:bg-[#132844] transition-colors whitespace-nowrap cursor-pointer"
              >
                Abrir Conta Grátis
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </button>
              <button
                type="button"
                onClick={() => handleOpenAccount('PJ')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#0B192C] border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-[#0B192C] transition-colors whitespace-nowrap cursor-pointer"
              >
                Conta Empresa (PJ)
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />

      <AccountModal
        isOpen={accountModalOpen}
        initialType={accountInitialType}
        simulationSummary={simulationSummary}
        onClose={() => setAccountModalOpen(false)}
        onSwitchToLogin={handleOpenLogin}
      />

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSwitchToAccount={() => handleOpenAccount('PF')}
      />
    </div>
  );
}
