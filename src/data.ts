import btlImg from "./assets/images/regenerated_image_1779500315008.avif";
import hmoImg from "./assets/images/regenerated_image_1779500315622.jpg";
import flipImg from "./assets/images/regenerated_image_1779500315927.avif";

export interface PrincipleValue {
  title: string;
  description: string;
  iconName: string;
}

export interface PortfolioItem {
  id: string;
  badge: string;
  badgeType: "opportunity" | "high-yield" | "premium";
  image: string;
  overline: string;
  title: string;
  description: string;
}

export interface InvestmentTierItem {
  id: string;
  tier: "SEED" | "GROWTH" | "PROSPEROUS";
  interest: string;
  investmentAmount: string;
  features: string[];
  highlighted: boolean;
}

export interface StatItem {
  figure: string;
  label: string;
  iconName: string;
}

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre Nós", href: "#sobre-nos" },
  { label: "Destinos", href: "#destinos" },
  { label: "Pacotes", href: "#pacotes" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Contato", href: "#contato" }
];

export const PRINCIPLES: PrincipleValue[] = [
  {
    title: "Clareza e Intenção",
    description: "Decisões baseadas em diagnóstico preciso e due diligence rigorosa.",
    iconName: "Zap"
  },
  {
    title: "Legado sobre Ganância",
    description: "Prosperidade com princípios, focada na herança familiar eterna.",
    iconName: "History"
  },
  {
    title: "Segurança e Conformidade",
    description: "Proteção via LTDs e total conformidade com HMRC/SDLT.",
    iconName: "ShieldCheck"
  },
  {
    title: "Execução Estratégica",
    description: "Alavancagem, ROI otimizado e operação remota de confiança.",
    iconName: "TrendingUp"
  },
  {
    title: "Mentalidade do Reino",
    description: "Visão de longo prazo, dedicação e responsabilidade real.",
    iconName: "Crown"
  }
];

export const STATS: StatItem[] = [
  {
    figure: "15,000+",
    label: "INVESTIDORES ATIVOS",
    iconName: "UserCheck"
  },
  {
    figure: "£250M+",
    label: "CAPITAL INVESTIDO",
    iconName: "Wallet"
  },
  {
    figure: "12% p.a.",
    label: "RETORNO MÉDIO",
    iconName: "TrendingUp"
  },
  {
    figure: "45",
    label: "LOCAIS ATIVOS",
    iconName: "MapPin"
  }
];

export const PORTFOLIOS: PortfolioItem[] = [
  {
    id: "btl",
    badge: "OPPORTUNITY",
    badgeType: "opportunity",
    image: btlImg,
    overline: "MANCHESTER / LIVERPOOL",
    title: "Buy-to-Let (BTL)",
    description: "Investimento focado em fluxo de caixa mensal e valorização de ativos a longo prazo."
  },
  {
    id: "hmo",
    badge: "HIGH YIELD",
    badgeType: "high-yield",
    image: hmoImg,
    overline: "HIGH DEMAND ZONES, UK",
    title: "HMO (Casas de Ocupação Múltipla)",
    description: "Estratégia de aluguel por quarto, maximizando o ROI e o rendimento mensal bruto."
  },
  {
    id: "flip",
    badge: "PREMIUM",
    badgeType: "premium",
    image: flipImg,
    overline: "DEVELOPING REGIONS",
    title: "Compra e Venda (Flip)",
    description: "Compre, reforme e venda rapidamente para capturar valorização forçada e lucro imediato."
  }
];

export const INVESTMENT_TIERS: InvestmentTierItem[] = [
  {
    id: "seed",
    tier: "SEED",
    interest: "8% p.a.",
    investmentAmount: "£10,000",
    features: [
      "Acesso a destinos nacionais",
      "Relatórios trimestrais"
    ],
    highlighted: false
  },
  {
    id: "growth",
    tier: "GROWTH",
    interest: "10% p.a.",
    investmentAmount: "£50,000",
    features: [
      "Acesso a destinos internacionais",
      "Gerente de conta dedicado"
    ],
    highlighted: true
  },
  {
    id: "prosperous",
    tier: "PROSPEROUS",
    interest: "14% p.a.",
    investmentAmount: "£100,000",
    features: [
      "Experiências VIP",
      "Participação nos lucros excedentes"
    ],
    highlighted: false
  }
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "btl-function",
    question: "Como funciona o investimento imobiliário no Reino Unido com a Prospera?",
    answer: "Nós atuamos no aconselhamento e engajamento estratégico completo. Isso inclui a orientação para abertura de uma LTD (empresa de responsabilidade limitada) no Reino Unido, busca ativa de propriedades subprecificadas com alta demanda de aluguel, estruturação tributária para mitigação do Stamp Duty (SDLT), e indicação de administradores locais (Property Managers) de primeira classe para que a rentabilidade de sua carteira seja totalmente passiva."
  },
  {
    id: "ltd-benefits",
    question: "Quais são as vantagens de investir através de uma LTD?",
    answer: "Investir por meio de uma LTD reduz sensivelmente a incidência do imposto sobre ganhos de aluguel para investidores estrangeiros de faixas fiscais mais elevadas. Além disso, a LTD proporciona proteção estrita de responsabilidade limitada para o patrimônio pessoal do acionista, facilidade na dedução de despesas com juros e financiamento, e flexibilidade incomparável para fins de planejamento florestal e holding sucessória."
  },
  {
    id: "min-capital",
    question: "Qual o aporte financeiro mínimo recomendado para começar?",
    answer: "Nossos planos estão estruturados a partir da categoria SEED (com acesso de coinvestimento visando rentabilidade recorrente a partir de £10,000). Estratégias portfólio Buy-to-Let completas e individuais iniciam tipicamente na categoria GROWTH (£50,000) e PROSPEROUS (£100,000+), onde há alavancagem bancária otimizada e assessoria VIP individual."
  },
  {
    id: "roi-calculation",
    question: "Como é calculada a rentabilidade esperada de até 14% ao ano?",
    answer: "Nossa metodologia projeta ganhos duplos consolidados: o rendimento regular de locação líquida mensal (Rental Yield, potencializado pelo aluguel por quarto em HMOs ou locação tradicional em áreas de alta empregabilidade) combinado com o vetor de valorização imobiliária histórica (Capital Growth) em regiões com grandes investimentos de regeneração urbana."
  },
  {
    id: "remote-management",
    question: "Preciso realizar viagens ou intermediar inquilinos diretamente?",
    answer: "Não. Fornecemos um serviço abrangente projetado especificamente para investidores brasileiros ausentes. Todas as etapas — desde a reforma, triagem rigorosa de inquilinos, contratos legais ingleses de locação (AST), até reparos na infraestrutura das casas — são delegadas a especialistas e gestores locais credenciados. Você apenas recebe os dividendos."
  },
  {
    id: "succession-planning",
    question: "Como proteger meu capital contra variações tributárias de sucessão?",
    answer: "O imposto de herança imobiliária britânico (IHT) de 40% sobre o patrimônio individual é um desafio real para investidores despreparados. Com nossa consultoria, o capital é gerido através de quotas de holdings societárias que permitem a transição estruturada de dividendos, além da contratação de apólices estratégicas de proteção patrimonial."
  }
];

