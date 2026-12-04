export interface ActivityItem {
  id: number;
  title: string;
  subtitle: string;
  accent: "blue" | "yellow" | "orange" | "purple";
  tag: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  placeholderNotice?: string;
}

export const offerConfig = {
  brand: {
    name: "Clube dos Pequenos Descobridores",
    slogan: "Brincar, Descobrir, Aprender!",
  },

  media: {
    coverImage: {
      src: "/images/clube-capa.jpg",
      width: 724,
      height: 1024,
      alt: "Capa ilustrada da apostila Clube dos Pequenos Descobridores — Brincar, descobrir e aprender! Para crianças de 6 a 10 anos",
    },
  },

  hero: {
    badge: "Material Digital Educativo em PDF • 6 a 10 anos",
    title: "Aprender pode ser uma grande aventura!",
    subtitle:
      "Conheça o Clube dos Pequenos Descobridores: atividades educativas e divertidas para transformar a aprendizagem em momentos de descoberta.",
    highlights: [
      "Material digital em PDF",
      "Atividades lúdicas e educativas",
      "Acesso digital após a compra, conforme configuração de entrega",
      "Preço especial de R$ 12,90",
    ],
    ctaLabel: "QUERO FAZER PARTE DO CLUBE!",
  },

  pricing: {
    currency: "R$",
    amount: "12,90",
    fullFormatted: "R$ 12,90",
    note: "Acesso digital após a compra, conforme configuração de entrega.",
  },

  checkout: {
    /**
     * CONFIGURAÇÃO DE CHECKOUT:
     * Cole aqui a URL real da sua página de pagamento (ex: "https://seu-checkout.com/...").
     * Enquanto estiver vazio (""), o botão exibirá um aviso orientando a configuração.
     */
    url: "https://pay.cakto.com.br/vurb9az_1410214",
    openInNewTab: true,
    offerCtaLabel: "QUERO MEU CLUBE AGORA!",
    unconfiguredNotice:
      "Link de checkout ainda não configurado. Defina checkout.url em src/config/offer.ts.",
  },

  marqueeItems: [
    "Brincar, Descobrir, Aprender!",
    "Para crianças de 6 a 10 anos",
    "Jogos e Atividades de Alfabetização",
    "Letras • Palavras • Frases • Desafios",
    "Material Digital em PDF",
    "10 Propostas Lúdicas",
  ],

  presentation: {
    eyebrow: "Uma experiência pensada para despertar a curiosidade",
    title:
      "Mais do que folhas de atividades: um convite para descobrir o mundo das palavras",
    description:
      "O Clube dos Pequenos Descobridores reúne propostas lúdicas que incentivam a criança a observar, pensar, associar sons e construir suas primeiras leituras de forma leve e envolvente.",
    pillars: [
      {
        title: "Estimular a leitura e a escrita",
        description:
          "Atividades visuais que aproximam a criança das palavras com clareza e entusiasmo.",
        accent: "blue" as const,
      },
      {
        title: "Desenvolver a consciência fonológica",
        description:
          "Desafios com sons iniciais, rimas e sílabas para fortalecer a percepção sonora.",
        accent: "purple" as const,
      },
      {
        title: "Reconhecer letras e palavras",
        description:
          "Associação entre traçados, letras e imagens para ampliar o vocabulário.",
        accent: "yellow" as const,
      },
      {
        title: "Trabalhar sílabas e formação de palavras",
        description:
          "Combinações divertidas para montar, completar e descobrir novas palavras.",
        accent: "orange" as const,
      },
      {
        title: "Estimular o raciocínio e a observação",
        description:
          "Pistas visuais e comparações que mantêm a atenção ativa durante cada desafio.",
        accent: "blue" as const,
      },
      {
        title: "Aprender brincando",
        description:
          "Dinâmicas com cara de jogo que transformam a rotina de estudo em momentos leves.",
        accent: "purple" as const,
      },
    ],
  },

  activities: [
    {
      id: 1,
      title: "Palavra Secreta",
      subtitle:
        "Descubra a palavra escondida seguindo as pistas iniciais de cada figura.",
      accent: "blue",
      tag: "Leitura & Pistas",
    },
    {
      id: 2,
      title: "Figura Intrusa",
      subtitle:
        "Observe o grupo de imagens e encontre qual elemento não combina com os outros.",
      accent: "orange",
      tag: "Observação",
    },
    {
      id: 3,
      title: "Detetives da Leitura",
      subtitle:
        "Investigue palavras, associe pistas e conecte cada descoberta à imagem certa.",
      accent: "purple",
      tag: "Compreensão",
    },
    {
      id: 4,
      title: "Sílabas Embaralhadas",
      subtitle:
        "Organize os pedacinhos fora de ordem para revelar a palavra completa.",
      accent: "yellow",
      tag: "Sílabas",
    },
    {
      id: 5,
      title: "Gerador de Frases",
      subtitle:
        "Combine elementos e construa pequenas frases de forma criativa e guiada.",
      accent: "blue",
      tag: "Escrita Criativa",
    },
    {
      id: 6,
      title: "Palavra Dentro de Palavra",
      subtitle:
        "Identifique novas palavras escondidas dentro de palavras maiores.",
      accent: "purple",
      tag: "Atenção Lexical",
    },
    {
      id: 7,
      title: "Forma Palavras",
      subtitle:
        "Junte letras e sílabas disponíveis para dar vida a diferentes combinações.",
      accent: "orange",
      tag: "Construção",
    },
    {
      id: 8,
      title: "Cubra e Descubra",
      subtitle:
        "Interação prática de cobrir, revelar e conferir letras e palavras.",
      accent: "yellow",
      tag: "Coordenação & Foco",
    },
    {
      id: 9,
      title: "Rima que Combina",
      subtitle:
        "Encontre pares que terminam com o mesmo som e desenvolva a musicalidade.",
      accent: "purple",
      tag: "Fonologia",
    },
    {
      id: 10,
      title: "Alfabeto 3 em 1",
      subtitle:
        "Exploração completa com letra, referência visual e reconhecimento em três formas.",
      accent: "blue",
      tag: "Alfabeto",
    },
  ] satisfies ActivityItem[],

  benefitsSection: {
    title: "Pequenas descobertas, grandes aprendizagens!",
    subtitle:
      "Cada proposta foi pensada para tornar o contato com as letras natural, visual e estimulante.",
    cards: [
      {
        title: "Aprendizagem divertida",
        description:
          "Desafios variados com visual amigável que mantêm a curiosidade acesa sem tornar o momento cansativo.",
        accent: "yellow" as const,
      },
      {
        title: "Desenvolvimento da linguagem",
        description:
          "Estímulo progressivo entre sons, letras, sílabas, rimas e construção de pequenas frases.",
        accent: "blue" as const,
      },
      {
        title: "Estímulo à criatividade",
        description:
          "Atividades abertas e investigativas que convidam a criança a imaginar, testar e criar combinações.",
        accent: "purple" as const,
      },
      {
        title: "Atividades para aprender brincando",
        description:
          "Formato prático em PDF para usar em casa ou em momentos educativos com leveza e proximidade.",
        accent: "orange" as const,
      },
    ],
  },

  offerSection: {
    eyebrow: "Acesso digital em PDF",
    title: "Comece hoje uma nova aventura de aprendizagem!",
    includedItems: [
      "Material digital em PDF — Clube dos Pequenos Descobridores",
      "10 propostas educativas ilustradas de leitura, sílabas, rimas e alfabeto",
      "Acesso digital após a compra, conforme configuração de entrega",
    ],
  },

  faq: [
    {
      id: "como-recebo",
      question: "Como recebo o material?",
      answer:
        "O acesso é digital após a confirmação da compra, conforme a configuração de entrega vinculada ao checkout.",
      placeholderNotice:
        "Configurar canal/prazo exato de envio em src/config/offer.ts quando o checkout estiver definido.",
    },
    {
      id: "material-digital",
      question: "O material é digital?",
      answer:
        "Sim. O Clube dos Pequenos Descobridores é um material digital em formato PDF, com atividades lúdicas e educativas ilustradas.",
    },
    {
      id: "preciso-imprimir",
      question: "Preciso imprimir as atividades?",
      answer:
        "O arquivo em PDF permite que você imprima as páginas em casa ou em gráfica sempre que quiser realizar as atividades no papel, podendo também visualizá-lo em tela conforme sua preferência.",
    },
    {
      id: "faixa-etaria",
      question: "Para qual faixa etária é indicado?",
      answer:
        "Conforme indicado no material, as atividades e jogos de alfabetização são voltados para crianças de 6 a 10 anos, trabalhando letras, palavras, frases, sílabas, rimas e desafios de leitura.",
    },
    {
      id: "como-utilizar",
      question: "Como posso utilizar as atividades?",
      answer:
        "Você pode selecionar as atividades de acordo com o interesse e o ritmo da criança, imprimindo as folhas avulsas ou montando uma apostila com espiral para usar em momentos de brincadeira e estudo.",
    },
    {
      id: "como-funciona-pagamento",
      question: "Como funciona o pagamento?",
      answer:
        "O valor do material é R$ 12,90 e o pagamento é realizado diretamente no ambiente de checkout após clicar no botão de compra.",
      placeholderNotice:
        "Configurar meios de pagamento aceitos em src/config/offer.ts.",
    },
  ] satisfies FaqItem[],

  footer: {
    /**
     * Preencha apenas se possuir informações reais de contato e políticas.
     * Campos vazios não são exibidos na página.
     */
    contactEmail: "",
    whatsappLabel: "",
    whatsappUrl: "",
    privacyPolicyUrl: "",
    termsUrl: "",
  },
} as const;
