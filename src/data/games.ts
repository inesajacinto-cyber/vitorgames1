export interface GameMechanic {
  number: string;
  title: string;
  description: string;
}

export interface GameBoss {
  stage: string;
  name: string;
  region: string;
  strategy: string;
}

export interface GameSpec {
  label: string;
  value: string;
}

export interface StudioGame {
  id: string;
  title: string;
  subtitle?: string;
  genre: string;
  releaseYear: string;
  platforms: string;
  players: string;
  coverUrl: string;
  coverAlt: string;
  playableHtmlUrl?: string;
  summary: string;
  fullDescription: string;
  mechanics: GameMechanic[];
  bosses?: GameBoss[];
  specs: GameSpec[];
  hasPlayableDemo?: boolean;
  isFlagship?: boolean;
}

export interface UpcomingGame {
  id: string;
  number: string;
  title: string;
  genre: string;
  window: string;
  platforms: string;
  status: string;
  summary: string;
  focus: string;
  accentColor: string;
  motif: 'skyline' | 'cyber' | 'dungeon';
}

export const INITIAL_GAMES: StudioGame[] = [
  {
    id: 'spider-hero-ny',
    title: 'Spider Hero: New York Adventure',
    genre: 'Ação e Plataforma 2D',
    releaseYear: '2026',
    platforms: 'PC (Teclado) e Mobile (Touch)',
    players: 'Um Jogador',
    coverUrl: '/assets/aistudio/upscalemedia-transformed__2__9d33e309.jpeg',
    coverAlt:
      'Capa oficial em alta definição de Spider Hero: New York Adventure desenvolvido pela VitorGames',
    playableHtmlUrl: '/assets/aistudio/spider_hero_new_york_adventure_polished_3cdb8901.html',
    summary:
      'Aventura de ação e plataforma em 130 fases por Nova York: atravesse telhados do Queens, explore túneis subterrâneos, enfrente 5 chefes clássicos e domine o céu até derrotar o Storm Lord.',
    fullDescription:
      'Em Spider Hero: New York Adventure, você patrulha telhados, becos, esgotos e ilhas nas nuvens com teias infinitas, escalada em prédios e saltos acrobáticos. Colete câmeras pela cidade, resgate civis, entre em canos verdes secretos abrindo portões com painéis de teia e desbloqueie novos poderes conforme avança pelo mapa de regiões.',
    mechanics: [
      {
        number: '01.',
        title: 'Balanço com Teia, Escalada e Planador',
        description:
          'Use postes aéreos para balançar entre arranha-céus, escale fachadas verticais (W), desbloqueie salto duplo na fase 2-1 e plane entre nuvens nas etapas finais.',
      },
      {
        number: '02.',
        title: 'Teia de Impacto e Teia Elétrica',
        description:
          'Dispare teias rápidas (J) para imobilizar capangas, teia de impacto (K) para romper painéis reforçados e teia elétrica (W + J) nos setores avançados.',
      },
      {
        number: '03.',
        title: 'Traje Simbionte e Iron Spider',
        description:
          'Encontre os módulos especiais pelas fases: o Traje Simbionte acelera seus disparos e dobra o dano em chefes; o Iron Spider garante velocidade máxima e invulnerabilidade por 12 segundos.',
      },
      {
        number: '04.',
        title: 'Canos Secretos e Painéis de Teia',
        description:
          'Entre nos túneis (S) e acerte painéis simples, elevados, reforçados ou em cadeia para liberar os portões até a saída do estágio.',
      },
    ],
    bosses: [
      {
        stage: '1-4',
        name: 'Shocker',
        region: 'Queens · Assalto ao Banco',
        strategy: 'Salte sobre as ondas de choque, prenda-o com teia e ataque por cima.',
      },
      {
        stage: '1-5',
        name: 'Vulture',
        region: 'Queens · Duelo em Altitude',
        strategy: 'Acerte uma teia durante o mergulho aéreo para derrubá-lo no telhado.',
      },
      {
        stage: '2-4',
        name: 'Chameleon',
        region: 'Esgotos · Emboscada no Escuro',
        strategy: 'Desvie dos dardos rápidos, imobilize com teia e pule sobre ele.',
      },
      {
        stage: '2-5',
        name: 'Lizard',
        region: 'Esgotos · O Covil Réptil',
        strategy: 'Evite a investida em alta velocidade, use teia e contra-ataque no momento certo.',
      },
      {
        stage: 'CÉU-20',
        name: 'Storm Lord',
        region: 'Nuvens · Batalha Final',
        strategy: 'Desvie dos raios múltiplos, prenda a nuvem tempestuosa e finalize no ar.',
      },
    ],
    specs: [
      { label: 'Estúdio', value: 'VitorGames' },
      { label: 'Gênero', value: 'Ação e Plataforma 2D' },
      { label: 'Total de Fases', value: '130 Estágios' },
      { label: 'Chefes de Fase', value: '5 Vilões Únicos' },
      { label: 'Controles', value: 'Teclado (PC) e Touch (Mobile)' },
      { label: 'Trilha Sonora', value: 'Sintetizada em Tempo Real' },
    ],
    hasPlayableDemo: true,
    isFlagship: true,
  },
];

export const UPCOMING_GAMES: UpcomingGame[] = [
  {
    id: 'neon-blade-protocol',
    number: '01.',
    title: 'Neon Blade: Metro Zero',
    genre: 'Ação e Hack-and-Slash 2D',
    window: 'Previsão 2027',
    platforms: 'PC e Mobile',
    status: 'Em Pré-Produção',
    summary:
      'Combate rápido de curta distância em estações de metrô futuristas, com foco em aparar projéteis no tempo exato e atravessar vagões em movimento.',
    focus: 'Sistema de aparo em milissegundos e fases em trens velozes',
    accentColor: '#38BDF8',
    motif: 'cyber',
  },
  {
    id: 'skyline-drift-courier',
    number: '02.',
    title: 'Turbo Courier: Midnight Express',
    genre: 'Corrida Arcade Top-Down',
    window: 'Previsão 2027',
    platforms: 'PC e Mobile',
    status: 'Protótipo de Física',
    summary:
      'Entregas noturnas contra o relógio por viadutos e avenidas chuvosas, combinando derrapagens precisas e atalhos verticais.',
    focus: 'Física de derrapagem arcade e tráfego dinâmico noturno',
    accentColor: '#F59E0B',
    motif: 'skyline',
  },
  {
    id: 'iron-citadel-descent',
    number: '03.',
    title: 'Iron Citadel',
    genre: 'Aventura e Exploração',
    window: 'Em Planejamento',
    platforms: 'PC e Mobile',
    status: 'Conceito e Arte',
    summary:
      'Explore uma fortaleza mecânica subterrânea cheia de engrenagens móveis, armadilhas de pressão e chefes colossais.',
    focus: 'Quebra-cabeças espaciais e progressão interconectada',
    accentColor: '#EF4444',
    motif: 'dungeon',
  },
];

export interface CraftPillar {
  number: string;
  title: string;
  description: string;
  spanWide?: boolean;
}

export const STUDIO_PILLARS: CraftPillar[] = [
  {
    number: '01.',
    title: 'Movimento como Pilar Central',
    description:
      'Cada projeto da VitorGames nasce pelo controle do personagem. Ajustamos gravidade, tempo de resposta e velocidade de deslocamento antes de desenhar qualquer cenário, garantindo que atravessar o mapa já seja divertido por si só.',
    spanWide: true,
  },
  {
    number: '02.',
    title: 'Arquitetura Vertical e Leitura Clara',
    description:
      'Construímos cidades e fases com silhuetas legíveis à distância, permitindo que o jogador planeje sua próxima rota em frações de segundo mesmo em alta velocidade.',
  },
  {
    number: '03.',
    title: 'Jogos Completos Direto no Navegador',
    description:
      'Projetamos experiências leves e responsivas que funcionam tanto no teclado do computador quanto nos controles táteis do celular, sem instalações pesadas.',
  },
  {
    number: '04.',
    title: 'Desenvolvimento Independente Iterativo',
    description:
      'Testamos cada fase continuamente para eliminar momentos ociosos, refinando o equilíbrio entre desafio justo, ritmo constante e recompensa imediata ao domínio dos controles.',
    spanWide: true,
  },
];
