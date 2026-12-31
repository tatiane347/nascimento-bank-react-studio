export const CREDIT_TEXT = 'Criado por Tatiane Grupo Nascimento Solutions';

export const WHATSAPP_NUMBER = '5511910526709';
export const WHATSAPP_MESSAGE =
  'Olá! Acessei o site do banco e gostaria de atendimento para abrir minha conta ou tirar dúvidas sobre cartões, Pix, empréstimos e investimentos. Podem me ajudar?';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/tatiane-nascimento-68b0622bb?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/share/18uf5mWjQh/',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/tatianesouza.assessoria?avpt=MWRwbjUxYnE1MWI4aQ==',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/tatiane347',
  },
] as const;

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Contas', href: '#contas' },
  { label: 'Cartões', href: '#cartoes' },
  { label: 'Investimentos', href: '#investimentos' },
  { label: 'Empréstimos', href: '#emprestimos' },
  { label: 'Segurança', href: '#seguranca' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const CREDIBILITY_METRICS = [
  { value: '2,4 mi+', label: 'Clientes ativos PF e PJ', detail: 'em todo o Brasil' },
  { value: '94,2%', label: 'Índice de aprovação ágil', detail: 'análise em minutos' },
  { value: '24h / 7', label: 'Monitoramento antifraude', detail: 'criptografia ativa' },
  { value: '4 min', label: 'Atendimento humanizado', detail: 'tempo médio de resposta' },
] as const;

export const HERO_IMAGE = '/src/assets/images/hero_nascimento_bank_1798662870524.jpg';
export const CARDS_IMAGE = '/src/assets/images/cards_platinum_showcase_1798662871081.jpg';
export const INVESTMENTS_IMAGE = '/src/assets/images/investments_editorial_1798662871803.jpg';
export const SECURITY_IMAGE = '/src/assets/images/security_biometrics_1798662872335.jpg';

export interface CreditPreset {
  id: string;
  label: string;
  defaultAmount: number;
  maxAmount: number;
  defaultInstallments: number;
  maxInstallments: number;
  defaultRate: number;
  description: string;
}

export const CREDIT_PRESETS: CreditPreset[] = [
  {
    id: 'pessoal',
    label: 'Pessoal',
    defaultAmount: 15000,
    maxAmount: 150000,
    defaultInstallments: 24,
    maxInstallments: 60,
    defaultRate: 1.89,
    description: 'Liberação rápida direto na conta digital para qualquer objetivo.',
  },
  {
    id: 'consignado',
    label: 'Consignado',
    defaultAmount: 30000,
    maxAmount: 250000,
    defaultInstallments: 48,
    maxInstallments: 84,
    defaultRate: 1.29,
    description: 'Taxas reduzidas com desconto em folha para servidores, INSS e CLT.',
  },
  {
    id: 'veiculo',
    label: 'Veículos',
    defaultAmount: 65000,
    maxAmount: 400000,
    defaultInstallments: 48,
    maxInstallments: 60,
    defaultRate: 1.49,
    description: 'Financiamento para carros novos ou seminovos com aprovação digital.',
  },
  {
    id: 'imovel',
    label: 'Imóveis',
    defaultAmount: 280000,
    maxAmount: 1000000,
    defaultInstallments: 180,
    maxInstallments: 360,
    defaultRate: 0.89,
    description: 'Crédito imobiliário com prazos longos e assessoria dedicada.',
  },
];

export interface InvestmentOption {
  name: string;
  rate: string;
  liquidity: string;
  profile: string;
}

export const INVESTMENT_OPTIONS: InvestmentOption[] = [
  {
    name: 'CDB Liquidez Diária',
    rate: '104% do CDI',
    liquidity: 'Resgate imediato',
    profile: 'Reserva de emergência',
  },
  {
    name: 'LCI e LCA Selecionadas',
    rate: '93% do CDI',
    liquidity: 'Isenção de IR',
    profile: 'Médio prazo',
  },
  {
    name: 'Tesouro Direto e Renda Fixa',
    rate: 'IPCA+ 6,4% a.a.',
    liquidity: 'Vencimento flexível',
    profile: 'Proteção contra inflação',
  },
  {
    name: 'Fundos Multimercado',
    rate: 'Gestão ativa',
    liquidity: 'D+1 a D+30',
    profile: 'Diversificação patrimonial',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'A conta digital Nascimento Bank realmente não tem mensalidade?',
    answer:
      'Sim. Tanto a conta Pessoa Física (PF) quanto a conta Pessoa Jurídica (PJ) têm abertura 100% digital e zero tarifa de manutenção, com transferências Pix ilimitadas e gratuitas.',
  },
  {
    question: 'Como funciona o cartão de crédito sem anuidade e o cartão virtual?',
    answer:
      'Após a abertura da conta e análise rápida de perfil, você solicita o cartão físico e já pode gerar cartões virtuais imediatos no aplicativo para compras online com mais proteção e controle de limite.',
  },
  {
    question: 'O simulador de crédito já garante a aprovação do empréstimo?',
    answer:
      'O simulador apresenta uma estimativa fiel calculada pela Tabela Price com base nos valores e taxas informados. A aprovação final e a taxa exata são confirmadas após análise cadastral segura dentro da sua conta.',
  },
  {
    question: 'Meus investimentos contam com proteção e liquidez?',
    answer:
      'Aplicações em CDB, LCI e LCA contam com a cobertura do Fundo Garantidor de Créditos (FGC) até os limites regulamentares. Você encontra opções com liquidez diária para reserva de emergência e alternativas para médio e longo prazo.',
  },
  {
    question: 'Quais camadas de segurança protegem minha conta e minhas transações?',
    answer:
      'Utilizamos autenticação biométrica facial e digital, criptografia de ponta a ponta em todas as comunicações, limites personalizáveis por horário e monitoramento antifraude ativo 24 horas por dia.',
  },
  {
    question: 'Como falo com um atendente humano se precisar de suporte?',
    answer:
      'Além dos canais no aplicativo, você pode iniciar atendimento imediato pelo botão flutuante de WhatsApp no canto inferior direito da tela e falar diretamente com nossa equipe.',
  },
];
