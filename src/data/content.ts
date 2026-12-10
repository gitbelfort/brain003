export interface SolutionItem {
  id: string;
  code: string;
  name: string;
  technicalTag: string;
  tagline: string;
  problem: string;
  description: string;
  value: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface HowItWorksStep {
  step: string;
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  takeaway: string;
  tags: string[];
  image: string;
  imageAlt: string;
}

export interface SectorItem {
  id: string;
  name: string;
  headline: string;
  summary: string;
  detail: string;
  applications: string[];
  image: string;
  imageAlt: string;
}

export const BRAND = {
  name: 'Brain003',
  tagline: 'sinapses conectadas, negócios expandidos.',
  ecosystem: 'Uma empresa do ecossistema Grupo Arka',
  links: {
    minu: 'https://www.minu.co/',
    core: 'https://www.instagram.com/heycore.midia',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Soluções', href: '/#solucoes' },
  { label: 'Como funciona', href: '/#como-funciona' },
  { label: 'Setores', href: '/#setores' },
  { label: 'Ecossistema', href: '/#ecossistema' },
  { label: 'Quem somos', href: '/#quem-somos' },
] as const;

export const SCALE_METRICS = [
  {
    value: '21 bilhões+',
    label: 'Registros ativos',
    detail: 'Acesso a registros ativos no ecossistema de dados conectado à Brain003.',
  },
  {
    value: '1 TB+',
    label: 'Informações acumuladas',
    detail: 'Volume consolidado de sinais de consumo, mídia, comportamento e fidelidade.',
  },
  {
    value: 'Quase 2 décadas',
    label: 'Trajetória operacional',
    detail: 'Histórico do ecossistema Grupo Arka operando engajamento para grandes marcas.',
  },
] as const;

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    id: 'conecte',
    title: 'Conecte',
    subtitle: 'Dados organizados com contexto vivo',
    summary:
      'Mídia, vendas, ERP, CRM e fidelidade reunidos em estrutura organizada, com camada semântica importada de conversas, documentos e projetos do time.',
    takeaway: 'O dado mostra o que aconteceu. O contexto mostra por quê.',
    tags: ['Mídia & Vendas', 'ERP & CRM', 'Fidelidade', 'Camada Semântica'],
    image: '/assets/images/how-conecte.jpg',
    imageAlt:
      'Cinco fluxos translúcidos de vidro e cromo convergindo em um núcleo cristalino azul cobalto, representando a conexão de fontes de dados',
  },
  {
    step: '02',
    id: 'pergunte',
    title: 'Pergunte',
    subtitle: 'Descreva o objetivo em linguagem natural',
    summary:
      'Seu time formula objetivos sem tecniquês. Agentes analistas e estrategistas traduzem perguntas em consultas e modelos de dados, comparam cenários e propõem planos de ação.',
    takeaway: 'Decisões sustentadas por cenários comparáveis, não por suposições.',
    tags: ['Linguagem Natural', 'Modelos de Dados', 'Cenários', 'Plano de Ação'],
    image: '/assets/images/how-pergunte.jpg',
    imageAlt:
      'Prisma óptico luminoso em ciano e azul cobalto ramificando-se em três caminhos iluminados de decisão, representando análise e cenários por agentes',
  },
  {
    step: '03',
    id: 'execute',
    title: 'Execute',
    subtitle: 'Ação direta com aprendizado contínuo',
    summary:
      'Os agentes executam o plano nas ferramentas da operação. Quando a decisão pede supervisão humana, o time atua por dashboards, painéis e kanbans — e cada resultado realimenta o ciclo.',
    takeaway: 'O ciclo não termina no relatório: cada resultado melhora o próximo passo.',
    tags: ['Execução por Agentes', 'Supervisão Humana', 'Painéis & Kanbans', 'Loop Contínuo'],
    image: '/assets/images/rede-inteligencia.jpg',
    imageAlt:
      'Ondas esculturais contínuas de filamentos luminosos em azul elétrico e cromo simbolizando execução e aprendizado contínuo',
  },
];

export const DIFFERENTIATORS = [
  {
    id: 'ecossistema',
    number: '01',
    title: 'Integração estratégica do ecossistema',
    description:
      'Acesso, por meio de parcerias diretas, a dados de consumo, fidelização, mídia e comportamento — sem depender apenas de integrações genéricas.',
  },
  {
    id: 'consumo',
    number: '02',
    title: 'Dados reais de consumo',
    description:
      'Enriquecimento e comparação do comportamento dos seus clientes com milhões de datapoints reais do ecossistema Arka.',
  },
  {
    id: 'loop',
    number: '03',
    title: 'Loop de ação fechado',
    description:
      'Insights que se convertem em planos executados pelos agentes nas ferramentas da operação, com participação humana sempre que necessário.',
  },
] as const;

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'repositorio-campanhas',
    code: '01',
    name: 'Planejamento Baseado em Campanhas Reais',
    technicalTag: 'Repositório de Milhares de Campanhas',
    tagline: 'Não saia mais do zero ao planejar mídia.',
    problem: 'Planejamento sem histórico comparável por indústria e canal.',
    description:
      'Organiza campanhas, criativos, audiências e segmentações por indústria e canal. Alimentado por dados de mídia paga e canais do ecossistema, como Bora, Amplifica, AKM e parceiros.',
    value:
      'Compara campanhas, atribuição, impacto e custo, transformando o histórico em aprendizado cumulativo para orientar novas ativações.',
    highlights: ['Repositório de Campanhas', 'Bora · Amplifica · AKM', 'Atribuição e custo'],
    image: '/assets/images/how-conecte.jpg',
    imageAlt:
      'Feixes convergentes em vidro óptico e cromo simbolizando o histórico organizado de campanhas e canais',
  },
  {
    id: 'agentic-campaign-analytics',
    code: '02',
    name: 'Diagnóstico e Score de Campanhas',
    technicalTag: 'Agentic Campaign Analytics',
    tagline: 'Entenda o que realmente gera compra ou troca.',
    problem: 'Otimização baseada apenas em impressões e métricas parciais.',
    description:
      'Agentes reúnem dados dos canais utilizados e atribuem score e diagnóstico por metodologia, canal, criativo, cluster e segmentação com base no histórico Brain003.',
    value:
      'Relaciona exposição (clique, visualização e impacto) à efetivação (compra ou troca), comparando com o histórico para estimar custo e impacto.',
    highlights: ['Agentic Campaign Analytics', 'Exposição → Efetivação', 'Expectativa de custo'],
    image: '/assets/images/solucao-analytics.jpg',
    imageAlt:
      'Composição tridimensional abstrata de prismas de vidro azul cobalto convergindo feixes de luz em clareza analítica',
  },
  {
    id: 'agentes-criacao-campanha',
    code: '03',
    name: 'Criação Automatizada de Campanhas',
    technicalTag: 'Agentes de Criação de Campanha',
    tagline: 'Do objetivo de negócio ao plano completo da campanha.',
    problem: 'Ciclos lentos de planejamento e escolhas apoiadas em intuição.',
    description:
      'A partir do objetivo, os agentes estruturam audiência, segmentação, canal, horário, formato e criativo com apoio do histórico da empresa e do Repositório Brain003.',
    value:
      'Encurta o planejamento e substitui decisões intuitivas por recomendações apoiadas em evidências de campanhas comparáveis.',
    highlights: ['Agentes de Criação', 'Audiência, canal e horário', 'Baseado em evidência'],
    image: '/assets/images/how-pergunte.jpg',
    imageAlt:
      'Prisma luminoso e anéis metálicos ramificando caminhos estratégicos de criação de campanha',
  },
  {
    id: 'know-your-client-360',
    code: '04',
    name: 'Visão Completa da Jornada do Cliente',
    technicalTag: 'Know Your Client 360º',
    tagline: 'Compras, cartão, recorrência e mídia em uma só camada.',
    problem: 'Dados fragmentados em dezenas de bases e planilhas isoladas.',
    description:
      'Visão analítica integrada de compras, interações, trocas, uso de cartão, recorrências, reclamações, renda, pontos e impactos de mídia.',
    value:
      'Modelos descritivos e preditivos com clusters comportamentais para identificar sinais relacionados a crédito, churn e recompra.',
    highlights: ['Know Your Client 360º', 'Clusters comportamentais', 'Sinais de churn e crédito'],
    image: '/assets/images/solucao-kyc360.jpg',
    imageAlt:
      'Anéis orbitais abstratos em cromo acetinado e vidro cobalto representando a visão 360 graus da jornada do cliente',
  },
  {
    id: 'painel-produtos-mercado',
    code: '05',
    name: 'Precificação e Inteligência de Mercado',
    technicalTag: 'Painel de Produtos & SKU',
    tagline: 'Preço, concorrência e elasticidade por SKU.',
    problem: 'Descontos genéricos e decisões de preço sem visão de campo.',
    description:
      'Visão por produto e segmento: preço, concorrência, geolocalização de compra, volume de venda, pontos de venda, performance de SKU e elasticidade de preço.',
    value:
      'Orienta decisões de preço por elasticidade e acompanhamento da concorrência por SKU, incluindo coleta de preços em campo por missões.',
    highlights: ['Painel de Produtos & SKU', 'Elasticidade de preço', 'Coleta em campo'],
    image: '/assets/images/solucao-produtos.jpg',
    imageAlt:
      'Grade tridimensional minimalista de blocos escuros e metálicos sobre ondas luminosas azuis representando inteligência de produtos e mercado',
  },
  {
    id: 'pesquisas-qualy-quant',
    code: '06',
    name: 'Pesquisa Rápida de Mercado com IA',
    technicalTag: 'Pesquisas Qualy e Quant',
    tagline: 'Segmentação por comportamento observado, com agilidade.',
    problem: 'Demora e viés de painéis recrutados baseados só em perfil declarado.',
    description:
      'Pesquisas aplicadas em missões, push e demais mídias logadas do ecossistema, sobre base própria segmentada por IA, com opt-in LGPD.',
    value:
      'Combina profundidade qualitativa e escala quantitativa com segmentação orientada por comportamento observado.',
    highlights: ['Pesquisas Qualy e Quant', 'Missões & mídias logadas', 'Opt-in LGPD'],
    image: '/assets/images/rede-inteligencia.jpg',
    imageAlt:
      'Ondas de sinais luminosos em azul cobalto e ciano simbolizando pesquisas segmentadas por comportamento observado',
  },
];

export const SECTORS: SectorItem[] = [
  {
    id: 'varejo',
    name: 'Varejo',
    headline: 'Sortimento e precificação guiados por comportamento real de compra.',
    summary:
      'Teste a precificação de uma peça antes de produzir em escala e reduza decisões baseadas apenas em planilhas passadas.',
    detail:
      'Com inteligência de produtos e mercado, operações de varejo compreendem elasticidade, concorrência por SKU e resposta de oferta para criar produtos e promoções mais assertivos.',
    applications: [
      'Testes de preço antes de escalar produção',
      'Inteligência de sortimento por SKU',
      'Leitura de comportamento de compra',
    ],
    image: '/assets/images/setor-varejo.jpg',
    imageAlt:
      'Arcos arquitetônicos de vidro fosco e cromo iluminados por azul elétrico representando o setor de varejo',
  },
  {
    id: 'financeiro',
    name: 'Financeiro',
    headline: 'Perfis comportamentais, tendências e sinais de risco com antecipação.',
    summary:
      'Desenhe e teste estratégias de crescimento, cross-selling, retenção e jornadas que estimulam comportamentos desejados.',
    detail:
      'Ao unir sinais de transação, recorrência, mídia e engajamento, instituições financeiras ganham contexto para estruturar ofertas mais aderentes e identificar sinais de crédito, churn e recompra.',
    applications: [
      'Estratégias de cross-selling e retenção',
      'Identificação de tendências e sinais de risco',
      'Jornadas que incentivam comportamentos desejados',
    ],
    image: '/assets/images/setor-financeiro.jpg',
    imageAlt:
      'Blocos monolíticos de vidro fumê e cromo com arestas em azul cobalto simbolizando estabilidade e precisão no setor financeiro',
  },
  {
    id: 'industria',
    name: 'Indústria',
    headline: 'Enxergue a performance do produto além do pedido do distribuidor.',
    summary:
      'Use padrões identificados em dados de notas fiscais para gerar inteligência por canal, região, produto, preço e pagamento.',
    detail:
      'A leitura de padrões de consumo na ponta amplia a visibilidade sobre tipo de estabelecimento, dinâmica competitiva e oportunidades concretas para expandir market share.',
    applications: [
      'Inteligência por tipo de estabelecimento e região',
      'Análise de produto, preço e forma de pagamento',
      'Mapeamento de oportunidades de market share',
    ],
    image: '/assets/images/setor-industria.jpg',
    imageAlt:
      'Módulos geométricos em titânio escovado e cromo conectados por feixes azuis representando inteligência industrial',
  },
  {
    id: 'supermercado',
    name: 'Supermercado',
    headline: 'Conheça o cliente no detalhe para personalizar ofertas e estoque.',
    summary:
      'Personalize experiências, busque aumento do ticket médio e apoie decisões mais inteligentes de abastecimento e estoque.',
    detail:
      'Conectando frequência de compra, cesta, elasticidade e mídias do ecossistema, redes supermercadistas transformam dados de alto giro em ações práticas na ponta.',
    applications: [
      'Personalização de experiências e ofertas',
      'Apoio ao aumento de ticket médio',
      'Decisões mais inteligentes de estoque',
    ],
    image: '/assets/images/setor-supermercado.jpg',
    imageAlt:
      'Corredores esculturais minimalistas de vidro translúcido iluminados por ondas azuis representando inteligência para supermercados',
  },
];

export const ABOUT_PILLARS = [
  {
    label: 'O Papel',
    title: 'Capacidade organizacional AI-first',
    description:
      'Construir uma empresa AI-first desde a origem e desenvolver capacidades organizacionais, do letramento à cocriação de inteligências proprietárias.',
  },
  {
    label: 'O Princípio',
    title: 'IA como sistema operacional',
    description:
      'A inteligência artificial não é apenas um recurso isolado: ela orienta decisões, workflows e processos de ponta a ponta.',
  },
  {
    label: 'A Missão',
    title: 'Dados e contexto em resultado contínuo',
    description:
      'Conectar dados dispersos e contexto operacional para transformar informação em decisões, ações e resultados mensuráveis em melhoria contínua.',
  },
] as const;

export const FORM_SOLUTIONS_OPTIONS = [
  'Planejamento Baseado em Campanhas Reais',
  'Diagnóstico e Score de Campanhas',
  'Criação Automatizada de Campanhas',
  'Visão Completa da Jornada do Cliente',
  'Precificação e Inteligência de Mercado',
  'Pesquisa Rápida de Mercado com IA',
  'Ainda não sei',
] as const;
