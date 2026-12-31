export type MediaItem = {
  src: string
  srcSet?: string
  sizes?: string
  width?: number
  height?: number
  alt: string
  label: string
  ratio: '1:1' | '2:3' | '3:2' | '3:4'
}

export type ProductItem = MediaItem & {
  eyebrow: string
  title: string
  description: string
}

export type TestimonialItem = {
  id: string
  name: string
  role: string
  time: string
  topic: string
  messages: string[]
  highlight: string
}

export type LegalDocKey = 'terms' | 'privacy' | 'refund'

export const pageContent = {
  urgencyBar: {
    enabled: true,
    text: 'Condição especial válida hoje, dia',
  },
  hero: {
    image: '/assets/opt/hero-660.webp',
    imageSrcSet: '/assets/opt/hero-660.webp 660w, /assets/opt/hero-1140.webp 1140w',
    imageSizes: '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) min(100vw - 64px, 760px), 520px',
    imageWidth: 660,
    imageHeight: 440,
    imageAlt:
      'Mockup principal mostrando os Mapas Mentais de Farmacologia em notebook, tablet, celular, apostilas e páginas impressas',
    headline:
      'Entenda cada medicamento em até **10\u00A0minutos** com **+200\u00A0Mapas\u00A0Mentais** de Farmacologia atualizados para\u00A0**2027**.',
    body: 'Estude com mais segurança e clareza. Revise indicações, mecanismos de\u00A0ação, efeitos adversos e contraindicações em **uma\u00A0única\u00A0página** ilustrada por medicamento, **sem\u00A0depender de\u00A0decoreba**.',
    ctaLabel: 'QUERO DOMINAR FARMACOLOGIA',
    securityImage: '/images/selos-seguranca-compra.svg',
    securityImageAlt: 'Selos de compra segura, satisfação garantida e privacidade protegida',
    subTrust: '',
  },
  results: {
    title: 'DEPOIMENTOS DE QUEM JÁ USOU NOSSO MATERIAL.',
    items: [
      {
        src: '/assets/opt/dep-thiago-400.webp',
        srcSet: '/assets/opt/dep-thiago-400.webp 400w, /assets/opt/dep-thiago-672.webp 672w',
        sizes: '(max-width: 767px) 218px, 224px',
        width: 400,
        height: 711,
        alt: 'Depoimento no WhatsApp do Thiago Lima destacando que o material resume sem enrolar',
        label: 'Depoimento Thiago Lima',
        ratio: '2:3' as const,
      },
      {
        src: '/assets/opt/dep-patricia-400.webp',
        srcSet: '/assets/opt/dep-patricia-400.webp 400w, /assets/opt/dep-patricia-672.webp 672w',
        sizes: '(max-width: 767px) 218px, 224px',
        width: 400,
        height: 711,
        alt: 'Depoimento no WhatsApp da Patrícia destacando que o material ajuda na revisão',
        label: 'Depoimento Patrícia',
        ratio: '2:3' as const,
      },
      {
        src: '/assets/opt/dep-marina-400.webp',
        srcSet: '/assets/opt/dep-marina-400.webp 400w, /assets/opt/dep-marina-672.webp 672w',
        sizes: '(max-width: 767px) 218px, 224px',
        width: 400,
        height: 711,
        alt: 'Depoimento no WhatsApp da Marina Rocha comentando que os mapas ajudam visualmente sem cansar',
        label: 'Depoimento Marina Rocha',
        ratio: '2:3' as const,
      },
      {
        src: '/assets/opt/dep-larissa-400.webp',
        srcSet: '/assets/opt/dep-larissa-400.webp 400w, /assets/opt/dep-larissa-672.webp 672w',
        sizes: '(max-width: 767px) 218px, 224px',
        width: 400,
        height: 711,
        alt: 'Depoimento no WhatsApp da Larissa mostrando páginas impressas perfeitas para revisar',
        label: 'Depoimento Larissa',
        ratio: '2:3' as const,
      },
      {
        src: '/assets/opt/dep-bruna-400.webp',
        srcSet: '/assets/opt/dep-bruna-400.webp 400w, /assets/opt/dep-bruna-672.webp 672w',
        sizes: '(max-width: 767px) 218px, 224px',
        width: 400,
        height: 711,
        alt: 'Depoimento no WhatsApp da Bruna Alves mostrando os mapas impressos e elogiando a memorização',
        label: 'Depoimento Bruna Alves',
        ratio: '2:3' as const,
      },
    ] satisfies MediaItem[],
  },
  modulesSection: {
    eyebrow: 'O QUE VOCÊ VAI RECEBER',
    title: 'Domine os principais conteúdos de **Farmacologia** para estudar em **2027**.',
    subtitle:
      'Comece seus estudos com um material organizado, ilustrado e atualizado, sem precisar perder horas buscando informações em diferentes fontes.',
  },
  deliverables: [
    {
      src: '/assets/opt/amoxicilina-CbpdI7Dc-400.webp',
      srcSet:
        '/assets/opt/amoxicilina-CbpdI7Dc-400.webp 400w, /assets/aistudio/amoxicilina-CbpdI7Dc_f49b54ea.webp 720w',
      sizes: '(max-width: 767px) 220px, 224px',
      width: 400,
      height: 566,
      alt: 'Mapa mental de Farmacologia: Amoxicilina — Penicilina aminopenicilina',
      label: 'Amoxicilina',
      ratio: '3:4' as const,
    },
    {
      src: '/assets/opt/apixabana-DNaYZRaE-400.webp',
      srcSet:
        '/assets/opt/apixabana-DNaYZRaE-400.webp 400w, /assets/aistudio/apixabana-DNaYZRaE_a9499e8a.webp 720w',
      sizes: '(max-width: 767px) 220px, 224px',
      width: 400,
      height: 566,
      alt: 'Mapa mental de Farmacologia: Apixabana — Anticoagulante oral direto anti-Xa',
      label: 'Apixabana',
      ratio: '3:4' as const,
    },
    {
      src: '/assets/opt/azitromicina-Bu-4tJHl-400.webp',
      srcSet:
        '/assets/opt/azitromicina-Bu-4tJHl-400.webp 400w, /assets/aistudio/azitromicina-Bu-4tJHl_4367f317.webp 720w',
      sizes: '(max-width: 767px) 220px, 224px',
      width: 400,
      height: 566,
      alt: 'Mapa mental de Farmacologia: Azitromicina — Antibiótico macrolídeo',
      label: 'Azitromicina',
      ratio: '3:4' as const,
    },
    {
      src: '/assets/opt/insulina-nph-DMS0ZMXq-400.webp',
      srcSet:
        '/assets/opt/insulina-nph-DMS0ZMXq-400.webp 400w, /assets/aistudio/insulina-nph-DMS0ZMXq_e02c0820.webp 720w',
      sizes: '(max-width: 767px) 220px, 224px',
      width: 400,
      height: 566,
      alt: 'Mapa mental de Farmacologia: Insulina NPH — Insulina humana de ação intermediária',
      label: 'Insulina NPH',
      ratio: '3:4' as const,
    },
    {
      src: '/assets/opt/metolazona-D6g-400.webp',
      srcSet:
        '/assets/opt/metolazona-D6g-400.webp 400w, /assets/aistudio/metolazona-D6g_1Auz_d6e18347.webp 720w',
      sizes: '(max-width: 767px) 220px, 224px',
      width: 400,
      height: 566,
      alt: 'Mapa mental de Farmacologia: Metolazona — Diurético semelhante a tiazídico',
      label: 'Metolazona',
      ratio: '3:4' as const,
    },
    {
      src: '/assets/opt/furosemida-DD3CTKRv-400.webp',
      srcSet:
        '/assets/opt/furosemida-DD3CTKRv-400.webp 400w, /assets/aistudio/furosemida-DD3CTKRv_fe50178c.webp 720w',
      sizes: '(max-width: 767px) 220px, 224px',
      width: 400,
      height: 566,
      alt: 'Mapa mental de Farmacologia: Furosemida — Diurético de alça',
      label: 'Furosemida',
      ratio: '3:4' as const,
    },
    {
      src: '/assets/opt/salbutamol-CludFF7d-400.webp',
      srcSet:
        '/assets/opt/salbutamol-CludFF7d-400.webp 400w, /assets/aistudio/salbutamol-CludFF7d_4bb8630d.webp 720w',
      sizes: '(max-width: 767px) 220px, 224px',
      width: 400,
      height: 566,
      alt: 'Mapa mental de Farmacologia: Salbutamol — Agonista beta-2 adrenérgico de curta ação',
      label: 'Salbutamol',
      ratio: '3:4' as const,
    },
    {
      src: '/assets/opt/paracetamol-Ck5zN4of-400.webp',
      srcSet:
        '/assets/opt/paracetamol-Ck5zN4of-400.webp 400w, /assets/aistudio/paracetamol-Ck5zN4of_be4e9239.webp 720w',
      sizes: '(max-width: 767px) 220px, 224px',
      width: 400,
      height: 566,
      alt: 'Mapa mental de Farmacologia: Paracetamol — Analgésico e antitérmico',
      label: 'Paracetamol',
      ratio: '3:4' as const,
    },
  ] satisfies MediaItem[],
  modules: [
    {
      src: '/assets/opt/mod-1-660.webp',
      srcSet: '/assets/opt/mod-1-660.webp 660w, /assets/opt/mod-1-960.webp 960w',
      sizes: '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 46vw, 384px',
      width: 660,
      height: 722,
      alt: 'Módulo 01: +200 Mapas de Fármacos em páginas A4 ilustradas',
      label: 'Módulo 01 · +200 Mapas de Fármacos',
      ratio: '1:1' as const,
      eyebrow: 'MÓDULO 01',
      title: '+200 Mapas de Fármacos',
      description:
        'Revise **mais de 200 medicamentos** com páginas ilustradas que reúnem nome genérico, classe farmacológica, **mecanismos de ação, indicações, efeitos adversos e contraindicações**.\n\nIdeal para revisar cada medicamento em **até 10 minutos**.',
    },
    {
      src: '/assets/opt/mod-2-660.webp',
      srcSet: '/assets/opt/mod-2-660.webp 660w, /assets/opt/mod-2-960.webp 960w',
      sizes: '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 46vw, 384px',
      width: 660,
      height: 722,
      alt: 'Módulo 02: Classes Farmacológicas organizadas por sistemas do organismo',
      label: 'Módulo 02 · Classes Farmacológicas',
      ratio: '1:1' as const,
      eyebrow: 'MÓDULO 02',
      title: 'Classes Farmacológicas',
      description:
        'Entenda as **principais classes de medicamentos** organizadas por sistemas do organismo.\n\nCompare os mecanismos de ação e **memorize as diferenças entre os grupos farmacológicos**.',
    },
    {
      src: '/assets/opt/mod-3-algoritmos-660.webp',
      srcSet: '/assets/opt/mod-3-algoritmos-660.webp 660w, /assets/opt/mod-3-algoritmos-960.webp 960w',
      sizes: '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 46vw, 384px',
      width: 660,
      height: 722,
      alt: 'Módulo 03: Algoritmos de Prática Clínica com protocolos, tomada de decisão e condutas baseadas em evidências',
      label: 'Módulo 03 · Algoritmos de Prática Clínica',
      ratio: '1:1' as const,
      eyebrow: 'MÓDULO 03',
      title: 'Algoritmos de Prática Clínica',
      description:
        'Explore fluxogramas que ajudam a compreender o **raciocínio clínico e a organização das condutas**.\n\nUma forma visual de **relacionar a teoria com situações clínicas**.',
    },
  ],
  formatHighlights: [
    'Arquivos em PDF de fácil acesso',
    'Páginas ilustradas em formato A4',
    'Acesse pelo celular, tablet ou computador',
    'Imprima quantas vezes precisar para uso pessoal',
    'Acesso vitalício, sem mensalidades',
  ],
  bonusesSection: {
    title: 'E para começar **2027** com o pé direito, você recebe **3 bônus exclusivos**.',
    subtitle:
      'Complementos exclusivos para **revisar interações, memorizar conceitos e praticar o raciocínio clínico**.',
    summaryLabel: 'Valor individual dos 3 bônus:',
    summaryOriginal: 'R$ 59,70',
    summaryFree: 'R$ 0,00',
    summaryNote: 'Inclusos no Material Completo.',
  },
  bonuses: [
    {
      id: 'interacoes',
      src: '/assets/opt/bonus-1-v2-480.webp',
      srcSet: '/assets/opt/bonus-1-v2-480.webp 480w, /assets/opt/bonus-1-v2-800.webp 800w',
      sizes: '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 46vw, 384px',
      width: 480,
      height: 480,
      portrait: false,
      alt: 'Bônus 01: Guia Prático de Interações Medicamentosas — incluso no material completo',
      eyebrow: 'Bônus 01',
      eyebrowSuffix: 'incluso no material completo',
      title: 'Guia Prático de Interações Medicamentosas',
      value: 'De R$ 19,90',
      freeLabel: 'GRÁTIS',
    },
    {
      id: 'flashcards',
      src: '/assets/opt/bonus-2-v2-480.webp',
      srcSet: '/assets/opt/bonus-2-v2-480.webp 480w, /assets/opt/bonus-2-v2-800.webp 800w',
      sizes: '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 46vw, 384px',
      width: 480,
      height: 480,
      portrait: false,
      alt: 'Bônus 02: 100 Flashcards de Farmacologia — incluso no material completo',
      eyebrow: 'Bônus 02',
      eyebrowSuffix: 'incluso no material completo',
      title: '100 Flashcards de Farmacologia',
      value: 'De R$ 19,90',
      freeLabel: 'GRÁTIS',
    },
    {
      id: 'casos',
      src: '/assets/opt/bonus-3-v2-480.webp',
      srcSet: '/assets/opt/bonus-3-v2-480.webp 480w, /assets/opt/bonus-3-v2-800.webp 800w',
      sizes: '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 46vw, 384px',
      width: 480,
      height: 480,
      portrait: false,
      alt: 'Bônus 03: +100 Casos Clínicos — incluso no material completo',
      eyebrow: 'Bônus 03',
      eyebrowSuffix: 'incluso no material completo',
      title: '+100 Casos Clínicos',
      value: 'De R$ 19,90',
      freeLabel: 'GRÁTIS',
    },
  ],
  offersSection: {
    title: 'Vai começar **2027** estudando por **materiais desatualizados**?',
    paragraphs: [
      'Na farmacologia, novas evidências e recomendações podem mudar a forma como você estuda determinados medicamentos.',
    ],
    paymentSecurityImage: '/images/metodos-pagamento-seguranca.svg',
    paymentSecurityAlt:
      'Métodos de pagamento e selos de compra segura, satisfação garantida e privacidade protegida',
  },
  offers: {
    simple: {
      title: 'Material Simples 2027',
      included: [
        '+200 Mapas Mentais de Farmacologia',
        'Material digital em PDF',
        'Acesso vitalício',
      ],
      previousPrice: 'R$ 47,90',
      installmentCount: 4,
      installmentValue: 'R$ 4,98',
      cashValue: 'R$ 19,90',
      ctaLabel: 'QUERO O MATERIAL SIMPLES',
      trustNote: 'Acesso imediato',
    },
    complete: {
      badge: '⭐ MELHOR CUSTO-BENEFÍCIO',
      title: 'Material Completo · Edição 2027',
      items: [
        { label: '+200 Mapas Mentais de Farmacologia' },
        { label: 'Medicamentos explicados individualmente' },
        { label: 'Classes Farmacológicas por sistemas' },
        { label: 'Algoritmos de Prática Clínica' },
        { label: 'Guia Prático de Interações Medicamentosas', value: 'R$ 19,90' },
        { label: '100 Flashcards de Farmacologia', value: 'R$ 19,90' },
        { label: '+100 Casos Clínicos', value: 'R$ 19,90' },
        { label: 'PDFs ilustrados para imprimir' },
        { label: 'Acesso vitalício' },
      ],
      previousPrice: 'R$ 107,60',
      installmentCount: 6,
      installmentValue: 'R$ 6,65',
      cashValue: 'R$ 39,90',
      savingsLabel: '',
      ctaLabel: 'QUERO MEUS MAPAS DE FARMACOLOGIA 2027',
      trustNote: '',
    },
    popup: {
      eyebrow: 'CONDIÇÃO ESPECIAL',
      title: 'ESPERE! Não finalize sua compra ainda...',
      message:
        'Por **apenas R$ 10,00 a mais**, leve o **Material Completo com todos os bônus**!',
      items: [
        { label: '+200 Mapas Mentais de Farmacologia' },
        { label: 'Guia Prático de Interações Medicamentosas', value: 'R$ 19,90' },
        { label: '100 Flashcards de Farmacologia', value: 'R$ 19,90' },
        { label: '+100 Casos Clínicos', value: 'R$ 19,90' },
        { label: 'Acesso vitalício' },
      ],
      previousPrice: 'R$ 39,90',
      installmentCount: 5,
      installmentValue: 'R$ 5,98',
      cashValue: 'R$ 29,90',
      ctaLabel: 'SIM! QUERO TODOS OS BÔNUS',
      secondaryLabel: 'Não, prefiro continuar com o Material Simples.',
    },
  },
  guarantee: {
    image: '/images/selo-garantia-7-dias.svg',
    imageAlt: 'Selo de garantia incondicional de 7 dias',
    days: 7,
    title: 'Você tem **7 dias para experimentar**. O risco é nosso!',
    body: 'Acesse os materiais, explore os mapas mentais e utilize-os na sua rotina de estudos. Se dentro de **7 dias** você perceber que o conteúdo não atende às suas expectativas, basta solicitar o reembolso e receber **100% do valor pago de volta**. Ou você fica satisfeito com o material, ou recebe seu dinheiro de volta.',
  },
  faqSection: {
    title: 'Perguntas frequentes',
  },
  faq: [
    {
      question: 'Preciso ter conhecimentos avançados em farmacologia?',
      answer:
        'Não. Os mapas foram estruturados com **linguagem clara, direta e visual** para que tanto estudantes iniciantes quanto quem já está em períodos avançados, estágios, concursos ou atuação profissional consiga **revisar cada medicamento com rapidez**.',
    },
    {
      question: 'Como vou receber os materiais após a compra?',
      answer:
        'Assim que o pagamento for confirmado, você recebe o **acesso imediato por e-mail** para baixar os arquivos digitais em PDF. Pagamentos via **PIX ou cartão** costumam ser liberados em poucos minutos.',
    },
    {
      question: 'Posso acessar pelo celular ou imprimir?',
      answer:
        'Sim. Todo o material está em **formato PDF de alta qualidade diagramado em página A4**. Você pode estudar diretamente pelo **celular, tablet ou computador** e também **imprimir quantas vezes quiser** para uso pessoal.',
    },
    {
      question: 'Qual é a diferença entre o Material Simples e o Completo?',
      answer:
        'O Material Simples inclui os **+200 Mapas Mentais de Farmacologia em PDF** com acesso vitalício e 7 dias de garantia. Já o Material Completo inclui todo esse material principal mais os **3 bônus exclusivos**: Guia Prático de Interações Medicamentosas, 100 Flashcards de Farmacologia e +100 Casos Clínicos comentados.',
    },
    {
      question: 'Preciso pagar mensalidade para continuar acessando?',
      answer:
        'Não há mensalidades nem taxas recorrentes. O **pagamento é único** e garante **acesso vitalício** aos arquivos adquiridos para consultar e revisar sempre que precisar.',
    },
  ],
  footer: {
    brand: 'Mapas Mentais de Farmacologia',
    copyright: '© 2026 — Mapas Mentais de Farmacologia. Todos os direitos reservados.',
    disclaimer:
      'Material destinado ao estudo e à revisão de conhecimentos farmacológicos. Não substitui orientação profissional, bulas oficiais, protocolos clínicos ou referências atualizadas para decisões assistenciais.',
  },
  legalDocs: {
    terms: {
      title: 'Termos de Uso',
      paragraphs: [
        'Ao adquirir os Mapas Mentais de Farmacologia, você recebe uma licença pessoal, intransferível e vitalícia para acessar, baixar e imprimir o material exclusivamente para seus estudos individuais.',
        'É proibida a revenda, redistribuição gratuita, compartilhamento em grupos abertos ou reprodução comercial parcial ou total deste conteúdo sem autorização prévia.',
        'Este produto tem finalidade exclusivamente educacional e de revisão acadêmica, não substituindo orientação médica, farmacêutica, bulas oficiais ou protocolos institucionais.',
      ],
    },
    privacy: {
      title: 'Política de Privacidade',
      paragraphs: [
        'Os dados informados no momento da compra são utilizados exclusivamente para processamento do pagamento, liberação do acesso aos arquivos digitais e suporte ao aluno.',
        'Não comercializamos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins publicitários.',
        'Parâmetros de campanha podem ser armazenados localmente no navegador apenas para atribuição técnica do pedido no momento do checkout.',
      ],
    },
    refund: {
      title: 'Política de Reembolso',
      paragraphs: [
        'Você conta com garantia incondicional de 7 dias corridos a contar da data de confirmação da compra.',
        'Caso entenda que o material não atendeu às suas expectativas dentro desse período, basta solicitar o reembolso pelo canal de atendimento indicado no e-mail de confirmação para receber 100% do valor pago, sem burocracia.',
      ],
    },
  } satisfies Record<LegalDocKey, { title: string; paragraphs: string[] }>,
}
