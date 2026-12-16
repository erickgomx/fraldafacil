import type { Locale } from '../types';

const pt = {
  nav: {
    ariaLabel: 'Navegação principal',
    fees: 'Taxas',
    viewDemo: 'Ver Exemplo',
    login: 'Entrar',
    createShower: 'Criar meu Chá',
  },
  hero: {
    handNote: 'para curtir a espera sem estresse',
    titlePrefix: 'Site de chá de fraldas online.',
    titleHighlight: 'Receba no Pix.',
    subtitle:
      'Em 2 minutos você cria a página do seu chá e compartilha no WhatsApp. Os convidados escolhem os presentes e você recebe o valor no Mercado Pago.',
    primaryCta: 'Criar meu chá grátis',
    secondaryCta: 'Ver página de exemplo',
    pills: [
      'Grátis para criar',
      'Convite, confirmação de presença e bolão',
      'Pix direto na sua conta',
    ],
  },
  heroPreview: {
    liveBadge: 'Ao vivo',
    eventTypeLabel: 'Chá de Bebê & Revelação',
    pollTitle: 'Bolão do Bebê · toque para votar',
    votesCount: '{count} votos',
    teamBoy: 'Menino',
    teamGirl: 'Menina',
    giftTitle: 'Pacote Mega Fraldas M',
    giftPrice: 'R$ 85',
    raffleChip: 'Nº #027 no sorteio',
    toastSender: 'Tia Camila enviou 1 pacote',
    toastAmount: '+ R$ 85 no Pix',
  },
  steps: {
    eyebrow: 'Como funciona',
    title: 'Como funciona o chá de fraldas online em 3 passos',
    cards: [
      {
        step: '01',
        title: 'Crie sua página',
        description:
          'Coloque os nomes, data, local e escolha seu link. A lista de presentes já vem pronta.',
      },
      {
        step: '02',
        title: 'Mande no WhatsApp',
        description:
          'Envie o link ou o convite pronto para mandar no WhatsApp. A família confirma presença e presenteia sem instalar nada.',
      },
      {
        step: '03',
        title: 'Receba no Mercado Pago',
        description:
          'O dinheiro cai direto na sua conta para comprar as fraldas quando o bebê precisar.',
      },
    ],
  },
  pillars: {
    eyebrow: 'O que vem na página',
    title: 'Lista de fraldas virtual, bolão de revelação e chá rifa',
    card1: {
      title: 'Lista de presentes pronta',
      description: 'Tamanhos RN, P, M, G e kits. O convidado pode escolher um ou vários itens na sacola.',
      samples: [
        { title: 'Tam. P', price: 'R$ 55' },
        { title: 'Tam. M', price: 'R$ 85' },
        { title: 'Kit Banho', price: 'R$ 120' },
      ],
    },
    card2: {
      title: 'Bolão Menino ou Menina',
      description: 'Placar divertido em tempo real antes do dia da revelação.',
      boyLabel: 'Menino · 58%',
      girlLabel: '42% · Menina',
    },
    cardRaffle: {
      title: 'Sorteio opcional (Chá Rifa)',
      description: 'Cada presente gera 1 Número da Sorte automático, com consulta direto na página.',
      prizeLabel: 'Prêmio exemplo: Vale-Presente R$ 200',
      ticketSample: 'Nº #027',
    },
    card3: {
      title: 'Mural de recados da família',
      description: 'Confirmação de presença, recados da família e controle de agradecimentos no painel.',
      author: 'Vovó Cida',
      quote: 'Que venha com muita saúde para iluminar nossa família!',
    },
  },
  panelShowcase: {
    eyebrow: 'Por dentro do painel',
    title: 'Tudo simples de acompanhar, direto do celular',
    subtitle:
      'Veja como fica o seu painel depois de criar o chá — sem planilhas e sem complicação.',
    cards: [
      {
        badge: 'Presentes e Pix',
        title: 'Acompanhe cada presente e agradeça em 1 toque',
        description:
          'Veja quem presenteou, o valor recebido e envie um agradecimento carinhoso direto no WhatsApp.',
      },
      {
        badge: 'Quem vai',
        title: 'Lista de presença sempre atualizada',
        description:
          'Saiba exatamente quantos adultos e crianças confirmaram presença, sem precisar anotar em caderno.',
      },
      {
        badge: 'Convite pronto',
        title: 'Baixe o convite ilustrado para mandar no WhatsApp',
        description:
          'Seu convite já fica pronto com o nome do bebê, data e link do chá — é só salvar e enviar para a família.',
      },
    ],
    mock: {
      totalLabel: 'Total recebido',
      giftsCount: '14 presentes',
      guest1: 'Tia Camila',
      gift1: 'Pacote Mega M · R$ 85',
      whatsappBtn: 'Agradecer no WhatsApp',
      confirmedCount: '28 confirmados',
      rsvpGuest1: 'Vovó Cida e Vovô João',
      rsvpDetail1: '2 adultos',
      rsvpStatus: 'Confirmado',
      inviteTitle: 'Chá da Helena',
      inviteSub: 'Sáb, 18 Out · 15h',
      downloadBtn: 'Baixar convite',
    },
  },
  calculator: {
    eyebrow: 'Planejador simples',
    title: 'Calculadora de fraldas: quantos pacotes pedir?',
    subtitle: 'Toque no tempo que deseja cobrir e veja a quantidade por tamanho.',
    horizonOptions: ['3 meses', '6 meses', '9 meses', '1 ano'],
    goalLabel: 'Meta sugerida no Pix',
    handCaption: '~{packs} pacotes · cerca de {diapers} fraldas',
    sizeWeights: ['até 4 kg', '3–6 kg', '5–9,5 kg', '9–12,5 kg', '12–15 kg'],
    packsUnit: '{count} pct',
    basisNote:
      'Baseado em média de R$ 75 por pacote. Como você recebe no Pix, compra cada tamanho só quando o bebê precisar.',
    cta: 'Criar minha lista grátis',
  },
  fees: {
    eyebrow: 'Taxas transparentes',
    title: 'Grátis para criar sua lista no Pix. Pague só quando receber.',
    subtitle:
      'Sem mensalidade. Cobramos 4,99% + taxa do Mercado Pago (0,99% no Pix ou 3,99% no cartão).',
    freePrice: 'R$ 0',
    freeLabel: 'para criar e usar',
    guestTitle: 'Repassar ao convidado',
    guestBadge: 'Recomendado',
    guestPix: 'Pix: convidado paga R$ 106,04 → você recebe R$ 100,00',
    guestCard: 'Cartão: convidado paga R$ 109,35 → você recebe R$ 100,00',
    parentsTitle: 'Ou os pais assumem',
    parentsPix: 'Pix: de R$ 100,00 → cai R$ 94,02 na sua conta',
    parentsCard: 'Cartão: de R$ 100,00 → cai R$ 91,02 na sua conta',
    securityLine: 'O dinheiro vai direto para sua conta com segurança pelo',
    footnote: 'Você escolhe quem assume a taxa a qualquer momento nas configurações.',
  },
  faq: {
    eyebrow: 'Dúvidas comuns',
    title: 'Perguntas frequentes sobre chá de fraldas e revelação online',
    items: [
      {
        q: 'Os convidados enviam fraldas físicas ou o valor?',
        a: 'Eles escolhem os pacotes na sua lista de presentes e você recebe o valor no Mercado Pago para comprar a marca e o tamanho certos.',
      },
      {
        q: 'Os convidados precisam instalar alguma coisa ou criar conta?',
        a: 'Não! Eles abrem o link direto no celular, sem instalar nada, e pagam no Pix ou cartão pelo próprio banco.',
      },
      {
        q: 'Preciso ter conta no Mercado Pago?',
        a: 'Sim. Para segurança bancária, os pagamentos caem direto na sua conta Mercado Pago — você pode criar uma de graça durante a configuração.',
      },
      {
        q: 'Serve para Chá Revelação e Sorteio (Chá Rifa)?',
        a: 'Sim. Você pode ativar o Bolão Menino ou Menina e o sorteio com Número da Sorte automático direto no painel.',
      },
      {
        q: 'Tem mensalidade ou custo para publicar a lista?',
        a: 'Zero. Criar e compartilhar a lista é gratuito; a taxa só existe sobre presentes confirmados.',
      },
    ],
  },
  ctaFinal: {
    handNote: 'leva só 2 minutinhos',
    title: 'Deixe tudo pronto para o seu bebê.',
    subtitle: 'Crie sua página grátis e compartilhe hoje mesmo com quem você ama.',
    primary: 'Criar página grátis',
    secondary: 'Ver exemplo pronto',
  },
  footer: {
    tagline: 'Chá de fraldas e revelação online',
    paymentsVia: 'Pagamentos via',
    support: 'Suporte',
    terms: 'Termos',
    privacy: 'Privacidade',
  },
  demo: {
    topBanner: 'Modo Demonstração Interativo — Esta é a experiência exata que seus convidados terão',
    createShower: 'Criar meu Chá',
    simulatorLabel: 'Simulador do Chá:',
    revealBoy: 'Revelar: Menino',
    revealGirl: 'Revelar: Menina',
    drawRaffle: 'Simular Sorteio',
    raffleDrawnBadge: 'Sorteado (#012)',
    rafflePrize: 'Vale-Presente de R$ 200',
    raffleWinnerName: 'Tia Camila & Tio Bruno',
    reset: 'Resetar',
    resetTitle: 'Voltar ao início',
    storyMessage:
      'Estamos muito felizes e ansiosos pela chegada do nosso primeiro bebê. Criamos este espaço para compartilhar essa alegria com quem amamos.',
    initialMessages: [
      {
        id: 'msg-1',
        name: 'Tia Camila & Tio Bruno',
        message:
          'Estamos tão ansiosos para ver o rostinho desse anjinho! Que venha com muita saúde para encher a casa de risadas.',
      },
      {
        id: 'msg-2',
        name: 'Vovó Cida',
        message:
          'O coração da vovó já transborda de alegria! Meu palpite é que vai ser um menino com a calma da mãe.',
      },
      {
        id: 'msg-3',
        name: 'Dinda Carol',
        message:
          'Presentinho de coração para o amor da dinda! Mal posso esperar para segurar no colo.',
      },
      {
        id: 'msg-4',
        name: 'Lucas & Família',
        message:
          'Mari e Rafa, parabéns por esse momento abençoado! Toda a felicidade do mundo para vocês.',
      },
    ],
    guestYouName: 'Você (Convidado)',
    guestYouMessageGirl: 'Parabéns Mariana e Rafael! Muita saúde para a Helena!',
    guestYouMessageBoy: 'Parabéns Mariana e Rafael! Muita saúde para o Leonardo!',
    guestYouMessageNeutral: 'Parabéns Mariana e Rafael! Muita saúde para esse bebê tão esperado!',
    floatingTitle: 'Pronto para o seu próprio Chá?',
    floatingSubtitle: 'Crie sua página e receba via Pix em menos de 2 minutos.',
    floatingCta: 'Criar Página',
  },
  home: {
    navbar: {
      logoAria: 'Fralda Online — Página inicial',
      navAria: 'Navegação principal',
      mobileNavAria: 'Menu móvel',
      openMenuAria: 'Abrir menu de navegação',
      closeMenuAria: 'Fechar menu de navegação',
      anchors: {
        howItWorks: 'Como funciona',
        whyDigital: 'Por que digital?',
        realLists: 'Listas reais',
        pricing: 'Preço (Grátis)',
        faq: 'Dúvidas',
      },
      login: 'Entrar',
      createFree: 'Criar Lista Grátis',
    },
    hero: {
      handNote: 'para curtir a espera sem estresse',
      titlePrefix: 'O chá de fraldas digital onde você recebe o valor',
      titleHighlight: 'direto no Pix.',
      subtitle:
        'Crie sua lista personalizada em 2 minutos, compartilhe no WhatsApp e receba os presentes em dinheiro — sem estocar pacotes que o bebê vai perder em semanas.',
      primaryCta: 'Criar minha lista grátis',
      secondaryCta: 'Ver lista de exemplo',
      facts: [
        { value: '2 min', label: 'para criar e compartilhar' },
        { value: 'R$ 0', label: 'de mensalidade' },
        { value: 'Pix', label: 'direto no Mercado Pago' },
      ],
      pills: [
        '100% gratuito para começar',
        'Pix direto na sua conta',
        'Convidados não baixam nada',
      ],
      paymentsSafeVia: 'Pagamentos seguros via',
    },
    phoneMockup: {
      simulateBadge: 'Simule como convidado',
      reset: 'Resetar',
      coverAlt: 'Léo e Marina esperando o bebê',
      showerTitle: 'Chá do Léo & Marina',
      raisedSummary: '{pct}% arrecadado',
      ofWord: 'de',
      tabListAria: 'Visualizar recursos da página do chá',
      tabGifts: 'Lista de Fraldas',
      tabPoll: 'Bolão & Recados',
      giftButton: 'Presentear',
      gifts: [
        'Fralda Pampers Confort Sec G',
        'Kit Lenços Umedecidos',
        'Kit Hora do Banho',
      ],
      pollTitle: 'Bolão do Bebê · toque para votar',
      votesCount: '{count} votos',
      teamBoy: 'Menino',
      teamGirl: 'Menina',
      guestbookQuote:
        'Que venha com muita saúde para encher a casa de alegria!',
      guestbookLabel: 'Mural da família',
      guestbookAuthor: 'Vovó Cida',
      dialogAria: 'Simular presente: {title}',
      closeDialogAria: 'Fechar simulação',
      giftSentTitle: 'Presente enviado via Pix!',
      giftSentSubtitle: 'Total da lista atualizado em tempo real.',
      backToList: 'Voltar à lista',
      qrAria: 'QR Code Pix ilustrativo',
      pixInstantBadge: 'Pix instantâneo • Léo & Marina',
      simulateGiftCta: 'Simular presente',
      simulatedToastTitle: 'Você simulou {title}',
      simulatedToastMsg: '+ {price} direto no Pix',
      initialToasts: [
        {
          title: 'Tiago acabou de enviar 2x Fralda M',
          msg: '"Que venha com muita saúde!"',
        },
        {
          title: 'Tia Helena presenteou Kit Banho',
          msg: '"Muitas bênçãos pro bebê!"',
        },
        {
          title: 'Mariana enviou Cota Fralda G via Pix',
          msg: '"Parabéns ao casal!"',
        },
      ],
    },
    benefits: {
      eyebrow: 'Por que escolher o digital',
      title: 'Por que o Chá Digital é muito melhor que o tradicional?',
      sizeOnDemand: 'Tam. M sob demanda',
      usefulBadge: '100% útil',
      pixFastBadge: 'Pix 10s',
      noAppNote: 'Sem aplicativo e sem frete caro para parentes distantes',
      quoteText: 'Que venha com muita saúde para iluminar nossa família!',
      quoteAuthor: 'Vovó Cida',
      cards: [
        {
          title: 'Zero desperdício',
          description:
            'O bebê cresce rápido. Com o Pix, você compra o tamanho exato na hora que precisar.',
        },
        {
          title: 'Prático para quem mora longe',
          description:
            'Avós, tios e amigos de qualquer lugar presenteiam pelo WhatsApp em 10 segundos.',
        },
        {
          title: 'Mural de carinho',
          description:
            'Receba recados emocionantes junto com cada presente e guarde de lembrança.',
        },
      ],
    },
    comparison: {
      eyebrow: 'Comparativo real',
      title: 'Menos trabalho e zero fralda sobrando no armário',
      subtitle:
        'Veja na prática por que famílias trocam o chá tradicional pela lista digital.',
      traditionalTitle: 'Chá Tradicional Físico',
      traditionalPoints: [
        'Pacotes P e RN sobrando fechados porque o bebê cresceu rápido',
        'Convidados de outras cidades ficam de fora ou pagam frete caro',
        'Difícil controlar quem deu o quê e agradecer todo mundo',
        'Gasto alto com salão, decoração e logística de entrega',
      ],
      recommendedBadge: 'Recomendado',
      digitalTitle: 'Chá Digital na Fralda Online',
      digitalPoints: [
        'Dinheiro direto no Pix para comprar o tamanho e a marca certos sob demanda',
        'Qualquer pessoa presenteia pelo WhatsApp em segundos, de qualquer lugar',
        'Painel automático com histórico de presentes, RSVP e mural de recados',
        'Criação 100% gratuita e online em 2 minutos, sem precisar de festa presencial',
      ],
      formatsTitle: 'Formatos prontos para o seu momento',
      formatsDemoCta: 'Ver lista de exemplo interativa',
      formatCards: [
        {
          title: 'Chá de Fraldas Online',
          description: 'Lista de fraldas por tamanho convertida direto no Pix.',
        },
        {
          title: 'Chá Revelação com Bolão',
          description: 'Palpites divertidos dos convidados com presentes via Pix.',
        },
        {
          title: 'Chá Rifa com Sorteio',
          description: 'Cartela digital com escolha de números e sorteio integrado.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'Simples assim',
      title: 'Pronto em 3 passos simples',
      subtitle:
        'Sem planilhas, sem complicação e sem pedir para ninguém baixar aplicativo.',
      steps: [
        {
          title: 'Personalize sua página',
          description:
            'Escolha a foto de capa, o nome do bebê, a meta e os itens da lista.',
          chip: 'Capa + Meta + Lista pronta',
        },
        {
          title: 'Compartilhe um único link',
          description:
            'Envie no grupo da família, no Instagram ou junto com o convite digital no WhatsApp.',
          chip: 'fralda.online/seu-cha',
        },
        {
          title: 'Acompanhe e receba no Pix',
          description:
            'Veja os recados chegando em tempo real e receba o valor diretamente na sua conta.',
          chip: 'Mercado Pago',
        },
      ],
      cta: 'Criar minha lista grátis',
    },
    calculatorGuideLink: 'Abrir guia completo da calculadora de fraldas',
    trustFees: {
      freePrice: 'R$ 0',
      freeLabel: 'para criar e usar',
      eyebrow: 'Preço & Transparência',
      title: 'Grátis para criar. Você só paga se receber presentes.',
      subtitle:
        'Sem mensalidade. Cobramos 4,99% + taxa do Mercado Pago (0,99% no Pix ou 3,99% no cartão).',
      pillars: [
        {
          title: 'Grátis para criar',
          description:
            'R$ 0 para montar, personalizar sua página e compartilhar no WhatsApp, sem mensalidade.',
        },
        {
          title: 'Checkout seguro via Pix',
          description:
            'Pix ou cartão processados com segurança pelo Mercado Pago, direto para a sua conta.',
        },
        {
          title: 'Controle total no painel',
          description:
            'Escolha quem cobre a taxa e acompanhe cada centavo e recado em tempo real.',
        },
      ],
      simEyebrow: 'Simule quanto cai na sua conta',
      simTitle: 'Escolha o valor do presente e quem assume a taxa',
      feePayerAria: 'Quem assume as taxas',
      guestPays: 'Convidado assume',
      parentsPay: 'Pais assumem',
      giftValueLabel: 'Valor do presente:',
      pixTitle: 'Pagamento via Pix',
      pixBadge: '4,99% + 0,99% MP',
      cardTitle: 'Cartão de Crédito',
      cardBadge: '4,99% + 3,99% MP',
      guestPaysLabel: 'Convidado paga',
      youReceiveLabel: 'Você recebe líquido',
      securityLine: 'O dinheiro vai direto para sua conta com segurança pelo',
      footnote:
        'Você escolhe quem assume a taxa a qualquer momento nas configurações do painel.',
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Tudo o que você precisa saber',
      subtitle: 'Respostas diretas para você montar sua lista com tranquilidade.',
      items: [
        {
          q: 'Preciso pagar alguma coisa para criar minha lista?',
          a: 'Não! Criar, personalizar sua página com fotos e compartilhar o link com os convidados é 100% gratuito (R$ 0) e sem mensalidade. Só existe taxa quando um presente é confirmado (4,99% da plataforma + 0,99% no Pix ou 3,99% no cartão do Mercado Pago), e no painel vocês escolhem se ela é repassada ao convidado ou assumida pelos pais.',
        },
        {
          q: 'Como e quando o dinheiro dos presentes cai na minha conta?',
          a: 'Os pagamentos são processados diretamente pelo Mercado Pago via Pix ou cartão de crédito. O valor cai direto na conta Mercado Pago conectada pelos pais, sem precisar acumular saldo mínimo nem aguardar liberação manual nossa.',
        },
        {
          q: 'Funciona para Chá Revelação ou Chá de Bebê tradicional?',
          a: 'Sim! Além do Chá de Fraldas Online, você pode configurar sua página como Chá Revelação (com bolão de palpites divertido para os convidados votarem) ou Chá Rifa, tudo no mesmo lugar e com mural de recados.',
        },
        {
          q: 'Os convidados precisam criar conta ou baixar algum aplicativo?',
          a: 'De jeito nenhum. Basta abrir o link que vocês enviaram no WhatsApp, escolher o pacote de fraldas ou cota desejada, escrever um recado carinhoso e concluir pelo Pix ou cartão em poucos segundos — direto no navegador do celular.',
        },
        {
          q: 'Posso personalizar os itens e valores das fraldas?',
          a: 'Sim, totalmente. Você pode usar nossa lista pronta como ponto de partida ou editar nomes, tamanhos (RN, P, M, G, XG), valores e fotos dos itens, além de personalizar a meta do chá e a mensagem de boas-vindas.',
        },
        {
          q: 'É indelicado pedir o valor em dinheiro no Pix?',
          a: 'Pelo contrário! Em vez de mandar uma chave Pix fria no grupo da família, o convidado entra em uma página acolhedora com a foto de vocês, escolhe "pacotes de fraldas" com fotos de forma lúdica e deixa uma mensagem afetuosa no mural — mantendo todo o carinho do chá tradicional com muito mais praticidade.',
        },
      ],
    },
    finalCta: {
      handNote: 'leva só 2 minutinhos',
      title: 'Monte seu chá de fraldas digital em menos de 2 minutos.',
      subtitle:
        'Comece gratuitamente agora mesmo, receba os presentes via Pix direto na sua conta e guarde para sempre as mensagens de carinho no mural.',
      primaryCta: 'Criar minha lista grátis',
      secondaryCta: 'Ver lista de exemplo',
    },
    footer: {
      description:
        'Chá de fraldas, chá revelação e chá rifa online com recebimento em dinheiro direto via Pix.',
      paymentsVia: 'Pagamentos via',
      navTitle: 'Navegação',
      toolsTitle: 'Ferramentas & Formatos',
      legalTitle: 'Transparência & Suporte',
      toolLinks: [
        'Ver lista de exemplo',
        'Chá de Fraldas Online',
        'Chá Revelação Online',
        'Chá Rifa Online',
        'Calculadora de Fraldas',
      ],
      terms: 'Termos de Uso',
      privacy: 'Política de Privacidade',
      copyright: '© {year} Fralda Online — Todos os direitos reservados.',
      madeWithCare: 'Feito com carinho para famílias no Brasil.',
    },
  },
};

export type LandingDict = typeof pt;

const en: LandingDict = {
  nav: {
    ariaLabel: 'Main navigation',
    fees: 'Pricing',
    viewDemo: 'View Example',
    login: 'Sign in',
    createShower: 'Create Shower',
  },
  hero: {
    handNote: 'enjoy the wait without the stress',
    titlePrefix: 'Diapers from a link.',
    titleHighlight: 'Paid straight via Pix.',
    subtitle:
      'In 2 minutes you create your baby shower page and share it on WhatsApp. Guests pick gifts and you receive the funds in Mercado Pago.',
    primaryCta: 'Create my free shower',
    secondaryCta: 'See example page',
    pills: [
      'Free to create',
      'Invite, guest list & attendance included',
      'Direct account payouts',
    ],
  },
  heroPreview: {
    liveBadge: 'Live',
    eventTypeLabel: 'Baby Shower & Gender Reveal',
    pollTitle: 'Baby Poll · tap to vote',
    votesCount: '{count} votes',
    teamBoy: 'Boy',
    teamGirl: 'Girl',
    giftTitle: 'Mega Diaper Pack M',
    giftPrice: 'R$ 85',
    raffleChip: 'No. #027 in raffle',
    toastSender: 'Aunt Camila sent 1 pack',
    toastAmount: '+ R$ 85 via Pix',
  },
  steps: {
    eyebrow: 'How it works',
    title: 'As simple as 3 quick steps.',
    cards: [
      {
        step: '01',
        title: 'Create your page',
        description:
          'Add names, date, location, and choose your link. Your gift list comes ready.',
      },
      {
        step: '02',
        title: 'Share on WhatsApp',
        description:
          'Share the link or ready-to-send WhatsApp invite. Guests confirm attendance and send gifts without installing anything.',
      },
      {
        step: '03',
        title: 'Receive in Mercado Pago',
        description:
          'Money settles directly into your account so you buy diapers only when baby needs them.',
      },
    ],
  },
  pillars: {
    eyebrow: 'Included features',
    title: 'Everything ready to delight your guests.',
    card1: {
      title: 'Ready diaper gift list',
      description: 'Sizes NB, S, M, L, and kits. Guests can pick one or multiple items in the bag.',
      samples: [
        { title: 'Size P', price: 'R$ 55' },
        { title: 'Size M', price: 'R$ 85' },
        { title: 'Bath Kit', price: 'R$ 120' },
      ],
    },
    card2: {
      title: 'Boy or Girl guessing poll',
      description: 'Live interactive scoreboard ahead of the reveal moment.',
      boyLabel: 'Boy · 58%',
      girlLabel: '42% · Girl',
    },
    cardRaffle: {
      title: 'Optional prize raffle',
      description: 'Every gift generates 1 automatic Lucky Number, with instant lookup on the page.',
      prizeLabel: 'Sample prize: R$ 200 Gift Card',
      ticketSample: 'No. #027',
    },
    card3: {
      title: 'Family guestbook wall',
      description: 'Guest list & attendance, family messages, and thank-you tracking right in your dashboard.',
      author: 'Grandma Cida',
      quote: 'Wishing endless health to brighten our whole family!',
    },
  },
  panelShowcase: {
    eyebrow: 'Inside your dashboard',
    title: 'Everything easy to follow, right from your phone',
    subtitle:
      'See how your dashboard looks after creating your shower — no spreadsheets, no hassle.',
    cards: [
      {
        badge: 'Gifts & Pix',
        title: 'Track every gift and say thanks in 1 tap',
        description:
          'See who sent a gift, how much you received, and send a warm thank-you right on WhatsApp.',
      },
      {
        badge: 'Guest list',
        title: 'Attendance list always up to date',
        description:
          'Know exactly how many adults and kids are coming, without keeping track on paper.',
      },
      {
        badge: 'Ready invite',
        title: 'Download your illustrated WhatsApp invite',
        description:
          'Your invite is ready with baby’s name, date, and shower link — just save and share with family.',
      },
    ],
    mock: {
      totalLabel: 'Total received',
      giftsCount: '14 gifts',
      guest1: 'Aunt Camila',
      gift1: 'Mega Pack M · R$ 85',
      whatsappBtn: 'Thank on WhatsApp',
      confirmedCount: '28 confirmed',
      rsvpGuest1: 'Grandma Cida & Grandpa João',
      rsvpDetail1: '2 adults',
      rsvpStatus: 'Confirmed',
      inviteTitle: 'Helena’s Shower',
      inviteSub: 'Sat, Oct 18 · 3pm',
      downloadBtn: 'Download invite',
    },
  },
  calculator: {
    eyebrow: 'Simple planner',
    title: 'How many diapers will baby need?',
    subtitle: 'Tap how many months you want to cover and see the breakdown by size.',
    horizonOptions: ['3 months', '6 months', '9 months', '1 year'],
    goalLabel: 'Suggested Pix goal',
    handCaption: '~{packs} packs · roughly {diapers} diapers',
    sizeWeights: ['up to 4 kg', '3–6 kg', '5–9.5 kg', '9–12.5 kg', '12–15 kg'],
    packsUnit: '{count} pks',
    basisNote:
      'Based on an R$ 75 pack average. Because payouts go via Pix, you buy each size only when baby grows into it.',
    cta: 'Create my free registry',
  },
  fees: {
    eyebrow: 'Transparent pricing',
    title: 'Free to create. Only pay when you receive.',
    subtitle:
      'No monthly fee. Just 4.99% + Mercado Pago fee (0.99% Pix or 3.99% card).',
    freePrice: 'R$ 0',
    freeLabel: 'to create & share',
    guestTitle: 'Pass fees to guest',
    guestBadge: 'Recommended',
    guestPix: 'Pix: guest pays R$ 106.04 → you receive R$ 100.00',
    guestCard: 'Card: guest pays R$ 109.35 → you receive R$ 100.00',
    parentsTitle: 'Or parents cover fees',
    parentsPix: 'Pix: out of R$ 100.00 → you get R$ 94.02 in your account',
    parentsCard: 'Card: out of R$ 100.00 → you get R$ 91.02 in your account',
    securityLine: 'Money goes straight to your account safely via',
    footnote: 'Switch who covers fees anytime in your dashboard settings.',
  },
  faq: {
    eyebrow: 'Common questions',
    title: 'Quick answers',
    items: [
      {
        q: 'Do guests send physical diapers or money?',
        a: 'They pick diaper packs on your page and you receive the cash equivalent via Mercado Pago to buy the right brand and size.',
      },
      {
        q: 'Do guests need to install anything or create an account?',
        a: 'No! They open the link right on their phone without installing anything and pay via Pix or card through their own bank.',
      },
      {
        q: 'Do I need a Mercado Pago account?',
        a: 'Yes. For banking safety, funds go straight into your Mercado Pago account — you can open one for free during setup.',
      },
      {
        q: 'Does it include Gender Reveal Poll and Lucky Raffle?',
        a: 'Yes. Both the Boy or Girl Poll and automatic Lucky Number raffle can be enabled right from your dashboard.',
      },
      {
        q: 'Are there monthly fees to keep the list online?',
        a: 'None. Creating and sharing your registry is completely free; fees apply only when gifts are confirmed.',
      },
    ],
  },
  ctaFinal: {
    handNote: 'takes just 2 minutes',
    title: 'Get everything ready for your baby.',
    subtitle: 'Create your free page and share it today with everyone you love.',
    primary: 'Create free page',
    secondary: 'See live example',
  },
  footer: {
    tagline: 'Online diaper shower & reveal',
    paymentsVia: 'Payments via',
    support: 'Support',
    terms: 'Terms',
    privacy: 'Privacy',
  },
  demo: {
    topBanner: 'Interactive Demo Mode — This is the exact experience your guests will see',
    createShower: 'Create my Shower',
    simulatorLabel: 'Shower Simulator:',
    revealBoy: 'Reveal: Boy',
    revealGirl: 'Reveal: Girl',
    drawRaffle: 'Simulate Raffle',
    raffleDrawnBadge: 'Winner (#012)',
    rafflePrize: 'R$ 200 Gift Card',
    raffleWinnerName: 'Aunt Camila & Uncle Bruno',
    reset: 'Reset',
    resetTitle: 'Back to start',
    storyMessage:
      'We are overjoyed and counting the days to meet our first baby. We created this space to share this happiness with the people we love.',
    initialMessages: [
      {
        id: 'msg-1',
        name: 'Aunt Camila & Uncle Bruno',
        message:
          'We are so excited to meet this little angel! Wishing loads of health and laughter to fill your home.',
      },
      {
        id: 'msg-2',
        name: 'Grandma Cida',
        message:
          'Grandma’s heart is bursting with joy! My guess is a sweet baby boy with Mom’s calm personality.',
      },
      {
        id: 'msg-3',
        name: 'Godmother Carol',
        message:
          'A heartfelt little gift for Godmom’s sweetheart! Cannot wait to hold this baby.',
      },
      {
        id: 'msg-4',
        name: 'Lucas & Family',
        message:
          'Mari and Rafa, congratulations on this blessed chapter! Wishing your family all the happiness in the world.',
      },
    ],
    guestYouName: 'You (Guest)',
    guestYouMessageGirl: 'Congratulations Mariana & Rafael! Wishing baby Helena so much health!',
    guestYouMessageBoy: 'Congratulations Mariana & Rafael! Wishing baby Leonardo so much health!',
    guestYouMessageNeutral:
      'Congratulations Mariana & Rafael! Wishing this eagerly awaited baby endless health!',
    floatingTitle: 'Ready for your own Baby Shower?',
    floatingSubtitle: 'Create your page and receive via Pix in under 2 minutes.',
    floatingCta: 'Create Page',
  },
  home: {
    navbar: {
      logoAria: 'Fralda Online — Home',
      navAria: 'Main navigation',
      mobileNavAria: 'Mobile menu',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      anchors: {
        howItWorks: 'How it works',
        whyDigital: 'Why digital?',
        realLists: 'Formats',
        pricing: 'Pricing (Free)',
        faq: 'FAQ',
      },
      login: 'Sign in',
      createFree: 'Create Free List',
    },
    hero: {
      handNote: 'enjoy the wait without the stress',
      titlePrefix: 'The digital baby shower where you receive gifts',
      titleHighlight: 'straight via Pix.',
      subtitle:
        'Create your custom registry in 2 minutes, share on WhatsApp, and receive cash gifts — without stockpiling diaper packs your baby will outgrow in weeks.',
      primaryCta: 'Create my free list',
      secondaryCta: 'See example list',
      facts: [
        { value: '2 min', label: 'to create and share' },
        { value: 'R$ 0', label: 'monthly fee' },
        { value: 'Pix', label: 'direct to Mercado Pago' },
      ],
      pills: [
        '100% free to get started',
        'Direct Pix payouts to your account',
        'No app download for guests',
      ],
      paymentsSafeVia: 'Secure payments via',
    },
    phoneMockup: {
      simulateBadge: 'Try as a guest',
      reset: 'Reset',
      coverAlt: 'Léo and Marina expecting their baby',
      showerTitle: 'Léo & Marina’s Shower',
      raisedSummary: '{pct}% raised',
      ofWord: 'of',
      tabListAria: 'Preview shower page features',
      tabGifts: 'Diaper List',
      tabPoll: 'Poll & Notes',
      giftButton: 'Send Gift',
      gifts: [
        'Pampers Confort Sec Size G',
        'Baby Wipes Bundle',
        'Bath Time Kit',
      ],
      pollTitle: 'Baby Poll · tap to vote',
      votesCount: '{count} votes',
      teamBoy: 'Boy',
      teamGirl: 'Girl',
      guestbookQuote:
        'Wishing endless health to fill your home with joy!',
      guestbookLabel: 'Family guestbook',
      guestbookAuthor: 'Grandma Cida',
      dialogAria: 'Simulate gift: {title}',
      closeDialogAria: 'Close simulation',
      giftSentTitle: 'Gift sent via Pix!',
      giftSentSubtitle: 'Registry total updated in real time.',
      backToList: 'Back to list',
      qrAria: 'Illustrative Pix QR Code',
      pixInstantBadge: 'Instant Pix • Léo & Marina',
      simulateGiftCta: 'Simulate gift',
      simulatedToastTitle: 'You simulated {title}',
      simulatedToastMsg: '+ {price} straight via Pix',
      initialToasts: [
        {
          title: 'Tiago just sent 2x Diapers M',
          msg: '"Wishing baby lots of health!"',
        },
        {
          title: 'Aunt Helena gifted Bath Kit',
          msg: '"So many blessings for baby!"',
        },
        {
          title: 'Mariana sent Diaper G Share via Pix',
          msg: '"Congratulations to you both!"',
        },
      ],
    },
    benefits: {
      eyebrow: 'Why go digital',
      title: 'Why is a Digital Shower so much better than a traditional one?',
      sizeOnDemand: 'Size M on demand',
      usefulBadge: '100% useful',
      pixFastBadge: 'Pix 10s',
      noAppNote: 'No app and no expensive shipping for distant relatives',
      quoteText: 'Wishing endless health to brighten our whole family!',
      quoteAuthor: 'Grandma Cida',
      cards: [
        {
          title: 'Zero waste',
          description:
            'Babies grow fast. With Pix, you buy the exact size right when your baby needs it.',
        },
        {
          title: 'Easy for distant loved ones',
          description:
            'Grandparents, aunts, and friends anywhere can send a gift via WhatsApp in 10 seconds.',
        },
        {
          title: 'Warm guestbook wall',
          description:
            'Receive heartfelt notes along with every gift and keep them as a lasting memory.',
        },
      ],
    },
    comparison: {
      eyebrow: 'Side-by-side comparison',
      title: 'Less work and zero unused diapers piling up',
      subtitle:
        'See why families choose an online registry over a traditional physical diaper shower.',
      traditionalTitle: 'Traditional Physical Shower',
      traditionalPoints: [
        'Newborn and S packs left unopened because baby outgrew them quickly',
        'Out-of-town guests miss out or pay steep shipping costs',
        'Hard to track who gave what and thank everyone properly',
        'High expenses on venue, decor, and delivery logistics',
      ],
      recommendedBadge: 'Recommended',
      digitalTitle: 'Digital Shower on Fralda Online',
      digitalPoints: [
        'Cash straight via Pix to buy the exact brand and size on demand',
        'Anyone can send a gift via WhatsApp in seconds from anywhere',
        'Automatic dashboard with gift history, RSVP, and guestbook wall',
        '100% free online setup in 2 minutes with no in-person party required',
      ],
      formatsTitle: 'Ready formats for your celebration',
      formatsDemoCta: 'See interactive example list',
      formatCards: [
        {
          title: 'Online Diaper Shower',
          description: 'Diaper registry by size converted straight into Pix.',
        },
        {
          title: 'Gender Reveal & Poll',
          description: 'Fun Boy or Girl guest guesses paired with Pix gifts.',
        },
        {
          title: 'Online Baby Raffle',
          description: 'Digital raffle board with automatic lucky numbers.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'Simple as that',
      title: 'Ready in 3 simple steps',
      subtitle:
        'No spreadsheets, no hassle, and no need for anyone to download an app.',
      steps: [
        {
          title: 'Customize your page',
          description:
            'Add your cover photo, baby name, goal, and customize your gift items.',
          chip: 'Cover + Goal + Ready list',
        },
        {
          title: 'Share a single link',
          description:
            'Send it to the family group chat, Instagram, or with your digital WhatsApp invite.',
          chip: 'fralda.online/your-shower',
        },
        {
          title: 'Track and receive via Pix',
          description:
            'Watch heartfelt messages arrive in real time and receive funds directly in your account.',
          chip: 'Mercado Pago',
        },
      ],
      cta: 'Create my free list',
    },
    calculatorGuideLink: 'Open complete diaper calculator guide',
    trustFees: {
      freePrice: 'R$ 0',
      freeLabel: 'to create & use',
      eyebrow: 'Pricing & Transparency',
      title: 'Free to create. You only pay when you receive gifts.',
      subtitle:
        'No monthly fee. We charge 4.99% + Mercado Pago fee (0.99% Pix or 3.99% card).',
      pillars: [
        {
          title: 'Free to create',
          description:
            'R$ 0 to set up, customize your page, and share on WhatsApp with zero monthly fees.',
        },
        {
          title: 'Secure Pix checkout',
          description:
            'Pix or credit card processed securely by Mercado Pago straight to your account.',
        },
        {
          title: 'Full dashboard control',
          description:
            'Choose who covers processing fees and track every gift and message in real time.',
        },
      ],
      simEyebrow: 'Simulate your net payout',
      simTitle: 'Pick a gift amount and who covers the fee',
      feePayerAria: 'Who covers processing fees',
      guestPays: 'Guest covers fee',
      parentsPay: 'Parents cover fee',
      giftValueLabel: 'Gift amount:',
      pixTitle: 'Pix Payment',
      pixBadge: '4.99% + 0.99% MP',
      cardTitle: 'Credit Card',
      cardBadge: '4.99% + 3.99% MP',
      guestPaysLabel: 'Guest pays',
      youReceiveLabel: 'You receive net',
      securityLine: 'Funds settle straight into your account safely via',
      footnote:
        'Switch who covers the fee anytime inside your dashboard settings.',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'Everything you need to know',
      subtitle: 'Straightforward answers so you can build your registry with peace of mind.',
      items: [
        {
          q: 'Do I need to pay anything to create my registry?',
          a: 'No! Creating, customizing your page with photos, and sharing the link with guests is 100% free (R$ 0) with no monthly fees. Fees apply only when a gift is confirmed (4.99% platform fee + 0.99% Pix or 3.99% card from Mercado Pago), and you choose in settings whether guests or parents cover it.',
        },
        {
          q: 'How and when does gift money reach my account?',
          a: 'Payments are processed directly through Mercado Pago via Pix or credit card. Funds go straight into the Mercado Pago account connected by the parents, with no minimum balance or manual payout hold.',
        },
        {
          q: 'Does it work for Gender Reveal or traditional Baby Showers?',
          a: 'Yes! Besides an Online Diaper Shower, you can set up your page as a Gender Reveal (with a fun Boy or Girl guessing poll) or Baby Raffle, all in one place with a guestbook wall.',
        },
        {
          q: 'Do guests need to create an account or install an app?',
          a: 'Not at all. They just tap the link you shared on WhatsApp, choose a diaper pack or cash gift, write a warm note, and pay via Pix or card in seconds right from their mobile browser.',
        },
        {
          q: 'Can I customize the diaper items and prices?',
          a: 'Yes, completely. You can start from our ready-made list or edit titles, sizes (NB, S, M, L, XL), prices, and photos, as well as your shower goal and welcome story.',
        },
        {
          q: 'Is it awkward to ask for cash via Pix?',
          a: 'Quite the opposite! Instead of dropping a cold Pix key in the family chat, guests visit a warm page featuring your photo, pick illustrated "diaper packs," and leave a heartfelt message on the wall — keeping all the charm of a traditional shower with far more convenience.',
        },
      ],
    },
    finalCta: {
      handNote: 'takes just 2 minutes',
      title: 'Launch your digital diaper shower in under 2 minutes.',
      subtitle:
        'Get started for free today, receive gifts via Pix directly in your account, and treasure every loving message on your wall.',
      primaryCta: 'Create my free list',
      secondaryCta: 'See example list',
    },
    footer: {
      description:
        'Online diaper shower, gender reveal, and baby raffle with direct cash payouts via Pix.',
      paymentsVia: 'Payments via',
      navTitle: 'Navigation',
      toolsTitle: 'Tools & Formats',
      legalTitle: 'Transparency & Support',
      toolLinks: [
        'See example list',
        'Online Diaper Shower',
        'Online Gender Reveal',
        'Online Baby Raffle',
        'Diaper Calculator',
      ],
      terms: 'Terms of Use',
      privacy: 'Privacy Policy',
      copyright: '© {year} Fralda Online — All rights reserved.',
      madeWithCare: 'Made with care for families in Brazil.',
    },
  },
};

const es: LandingDict = {
  nav: {
    ariaLabel: 'Navegación principal',
    fees: 'Tarifas',
    viewDemo: 'Ver Ejemplo',
    login: 'Entrar',
    createShower: 'Crear Shower',
  },
  hero: {
    handNote: 'disfruta la espera sin estrés',
    titlePrefix: 'Recibe pañales por enlace.',
    titleHighlight: 'Cobra directo por Pix.',
    subtitle:
      'En 2 minutos creas la página de tu baby shower y la envías por WhatsApp. Tus invitados eligen regalos y tú recibes el valor en Mercado Pago.',
    primaryCta: 'Crear mi shower gratis',
    secondaryCta: 'Ver página de ejemplo',
    pills: [
      'Gratis para crear',
      'Invitación, confirmación de asistencia y porra',
      'Pix directo a tu cuenta',
    ],
  },
  heroPreview: {
    liveBadge: 'En vivo',
    eventTypeLabel: 'Baby Shower y Revelación',
    pollTitle: 'Porra del Bebé · toca para votar',
    votesCount: '{count} votos',
    teamBoy: 'Niño',
    teamGirl: 'Niña',
    giftTitle: 'Pack Mega Pañales M',
    giftPrice: 'R$ 85',
    raffleChip: 'N.º #027 en el sorteo',
    toastSender: 'Tía Camila envió 1 paquete',
    toastAmount: '+ R$ 85 en Pix',
  },
  steps: {
    eyebrow: 'Cómo funciona',
    title: 'Así de simple, en 3 pasos.',
    cards: [
      {
        step: '01',
        title: 'Crea tu página',
        description:
          'Agrega los nombres, fecha, lugar y elige tu enlace. La lista de regalos ya viene lista.',
      },
      {
        step: '02',
        title: 'Envía por WhatsApp',
        description:
          'Envía el enlace o la invitación lista para WhatsApp. La familia confirma asistencia y regala sin instalar nada.',
      },
      {
        step: '03',
        title: 'Recibe en Mercado Pago',
        description:
          'El saldo cae directo a tu cuenta para comprar los pañales cuando tu bebé los necesite.',
      },
    ],
  },
  pillars: {
    eyebrow: 'Qué incluye la página',
    title: 'Todo listo para encantar a tus invitados.',
    card1: {
      title: 'Lista de regalos lista',
      description: 'Tallas RN, P, M, G y kits. Los invitados pueden elegir uno o varios artículos en la bolsa.',
      samples: [
        { title: 'Talla P', price: 'R$ 55' },
        { title: 'Talla M', price: 'R$ 85' },
        { title: 'Kit Baño', price: 'R$ 120' },
      ],
    },
    card2: {
      title: 'Porra Niño o Niña',
      description: 'Marcador en tiempo real antes del día de la revelación.',
      boyLabel: 'Niño · 58%',
      girlLabel: '42% · Niña',
    },
    cardRaffle: {
      title: 'Sorteo opcional (Baby Rifa)',
      description: 'Cada regalo genera 1 Número de la Suerte automático, con consulta directa en la página.',
      prizeLabel: 'Premio ejemplo: Tarjeta de Regalo R$ 200',
      ticketSample: 'N.º #027',
    },
    card3: {
      title: 'Muro de mensajes familiar',
      description: 'Confirmación de asistencia, mensajes de la familia y control de agradecimientos en el panel.',
      author: 'Abuela Cida',
      quote: '¡Que venga con mucha salud para iluminar nuestra familia!',
    },
  },
  panelShowcase: {
    eyebrow: 'Por dentro del panel',
    title: 'Todo fácil de seguir, directo desde tu celular',
    subtitle:
      'Mira cómo se ve tu panel después de crear el shower — sin hojas de cálculo y sin complicaciones.',
    cards: [
      {
        badge: 'Regalos y Pix',
        title: 'Sigue cada regalo y agradece en 1 toque',
        description:
          'Mira quién regaló, el monto recibido y envía un agradecimiento cariñoso directo por WhatsApp.',
      },
      {
        badge: 'Quién asiste',
        title: 'Lista de asistencia siempre al día',
        description:
          'Sabe exactamente cuántos adultos y niños confirmaron asistencia, sin anotar nada en papel.',
      },
      {
        badge: 'Invitación lista',
        title: 'Descarga la invitación ilustrada para WhatsApp',
        description:
          'Tu invitación ya queda lista con el nombre del bebé, fecha y enlace — solo guarda y comparte con tu familia.',
      },
    ],
    mock: {
      totalLabel: 'Total recibido',
      giftsCount: '14 regalos',
      guest1: 'Tía Camila',
      gift1: 'Pack Mega M · R$ 85',
      whatsappBtn: 'Agradecer por WhatsApp',
      confirmedCount: '28 confirmados',
      rsvpGuest1: 'Abuela Cida y Abuelo João',
      rsvpDetail1: '2 adultos',
      rsvpStatus: 'Confirmado',
      inviteTitle: 'Shower de Helena',
      inviteSub: 'Sáb, 18 Oct · 15h',
      downloadBtn: 'Descargar invitación',
    },
  },
  calculator: {
    eyebrow: 'Planificador simple',
    title: '¿Cuántos pañales usará tu bebé?',
    subtitle: 'Elige cuántos meses quieres cubrir y mira la cantidad por talla.',
    horizonOptions: ['3 meses', '6 meses', '9 meses', '1 año'],
    goalLabel: 'Meta sugerida en Pix',
    handCaption: '~{packs} paquetes · cerca de {diapers} pañales',
    sizeWeights: ['hasta 4 kg', '3–6 kg', '5–9,5 kg', '9–12,5 kg', '12–15 kg'],
    packsUnit: '{count} paq',
    basisNote:
      'Basado en un promedio de R$ 75 por paquete. Como recibes por Pix, compras cada talla solo cuando haga falta.',
    cta: 'Crear mi lista gratis',
  },
  fees: {
    eyebrow: 'Costos transparentes',
    title: 'Gratis para crear. Solo pagas cuando recibes.',
    subtitle:
      'Sin mensualidad. Cobramos 4,99% + costo de Mercado Pago (0,99% Pix o 3,99% tarjeta).',
    freePrice: 'R$ 0',
    freeLabel: 'para crear y usar',
    guestTitle: 'Trasladar al invitado',
    guestBadge: 'Recomendado',
    guestPix: 'Pix: invitado paga R$ 106,04 → recibes R$ 100,00',
    guestCard: 'Tarjeta: invitado paga R$ 109,35 → recibes R$ 100,00',
    parentsTitle: 'O los padres asumen',
    parentsPix: 'Pix: de R$ 100,00 → llegan R$ 94,02 a tu cuenta',
    parentsCard: 'Tarjeta: de R$ 100,00 → llegan R$ 91,02 a tu cuenta',
    securityLine: 'El dinero llega directo a tu cuenta con seguridad por',
    footnote: 'Eliges quién cubre el costo en cualquier momento desde Configuración.',
  },
  faq: {
    eyebrow: 'Dudas comunes',
    title: 'Preguntas rápidas',
    items: [
      {
        q: '¿Los invitados envían pañales físicos o el dinero?',
        a: 'Eligen paquetes en tu lista de regalos y tú recibes el monto en Mercado Pago para comprar la marca y talla exactas.',
      },
      {
        q: '¿Mis invitados necesitan instalar algo o crear cuenta?',
        a: '¡No! Abren el enlace directo en su celular sin instalar nada y pagan por Pix o tarjeta desde su banco.',
      },
      {
        q: '¿Necesito cuenta en Mercado Pago?',
        a: 'Sí. Por seguridad bancaria, los cobros van directo a tu cuenta Mercado Pago — puedes abrir una gratis al configurar.',
      },
      {
        q: '¿Sirve para Revelación y Sorteo (Baby Rifa)?',
        a: 'Sí. Activas la Porra Niño o Niña y el sorteo con Número de la Suerte automático desde tu panel.',
      },
      {
        q: '¿Tiene mensualidad o costo publicar la lista?',
        a: 'Cero. Crear y compartir la página es gratis; la comisión aplica únicamente sobre regalos confirmados.',
      },
    ],
  },
  ctaFinal: {
    handNote: 'toma solo 2 minutos',
    title: 'Deja todo listo para tu bebé.',
    subtitle: 'Crea tu página gratis y compártela hoy con quienes más amas.',
    primary: 'Crear página gratis',
    secondary: 'Ver ejemplo listo',
  },
  footer: {
    tagline: 'Baby shower y revelación online',
    paymentsVia: 'Pagos vía',
    support: 'Soporte',
    terms: 'Términos',
    privacy: 'Privacidad',
  },
  demo: {
    topBanner: 'Modo Demostración Interactivo — Esta es la experiencia exacta que verán tus invitados',
    createShower: 'Crear mi Shower',
    simulatorLabel: 'Simulador del Evento:',
    revealBoy: 'Revelar: Niño',
    revealGirl: 'Revelar: Niña',
    drawRaffle: 'Simular Sorteo',
    raffleDrawnBadge: 'Sorteado (#012)',
    rafflePrize: 'Tarjeta de Regalo de R$ 200',
    raffleWinnerName: 'Tía Camila & Tío Bruno',
    reset: 'Reiniciar',
    resetTitle: 'Volver al inicio',
    storyMessage:
      'Estamos muy felices y ansiosos por la llegada de nuestro primer bebé. Creamos este espacio para compartir esta alegría con quienes amamos.',
    initialMessages: [
      {
        id: 'msg-1',
        name: 'Tía Camila & Tío Bruno',
        message:
          '¡Qué emoción esperar a este angelito! Que venga con mucha salud para llenar la casa de risas.',
      },
      {
        id: 'msg-2',
        name: 'Abuela Cida',
        message:
          '¡El corazón de la abuela ya rebosa de alegría! Mi voto es que será niño con la calma de mamá.',
      },
      {
        id: 'msg-3',
        name: 'Madrina Carol',
        message:
          '¡Un regalito de corazón para el amor de la madrina! Ya quiero tenerlo en mis brazos.',
      },
      {
        id: 'msg-4',
        name: 'Lucas & Familia',
        message:
          'Mari y Rafa, ¡felicidades por este momento bendecido! Toda la felicidad del mundo para ustedes.',
      },
    ],
    guestYouName: 'Tú (Invitado)',
    guestYouMessageGirl: '¡Felicidades Mariana y Rafael! ¡Mucha salud para Helena!',
    guestYouMessageBoy: '¡Felicidades Mariana y Rafael! ¡Mucha salud para Leonardo!',
    guestYouMessageNeutral:
      '¡Felicidades Mariana y Rafael! ¡Mucha salud para ese bebé tan esperado!',
    floatingTitle: '¿Listos para su propio Baby Shower?',
    floatingSubtitle: 'Crea tu página y cobra vía Pix en menos de 2 minutos.',
    floatingCta: 'Crear Página',
  },
  home: {
    navbar: {
      logoAria: 'Fralda Online — Inicio',
      navAria: 'Navegación principal',
      mobileNavAria: 'Menú móvil',
      openMenuAria: 'Abrir menú de navegación',
      closeMenuAria: 'Cerrar menú de navegación',
      anchors: {
        howItWorks: 'Cómo funciona',
        whyDigital: '¿Por qué digital?',
        realLists: 'Formatos',
        pricing: 'Precio (Gratis)',
        faq: 'Dudas',
      },
      login: 'Entrar',
      createFree: 'Crear Lista Gratis',
    },
    hero: {
      handNote: 'disfruta la espera sin estrés',
      titlePrefix: 'El baby shower digital donde recibes el valor',
      titleHighlight: 'directo por Pix.',
      subtitle:
        'Crea tu lista personalizada en 2 minutos, compártela por WhatsApp y recibe los regalos en dinero — sin acumular paquetes que el bebé dejará en semanas.',
      primaryCta: 'Crear mi lista gratis',
      secondaryCta: 'Ver lista de ejemplo',
      facts: [
        { value: '2 min', label: 'para crear y compartir' },
        { value: 'R$ 0', label: 'de mensualidad' },
        { value: 'Pix', label: 'directo en Mercado Pago' },
      ],
      pills: [
        '100% gratis para empezar',
        'Pix directo a tu cuenta',
        'Sin descargar apps',
      ],
      paymentsSafeVia: 'Pagos seguros vía',
    },
    phoneMockup: {
      simulateBadge: 'Prueba como invitado',
      reset: 'Reiniciar',
      coverAlt: 'Léo y Marina esperando a su bebé',
      showerTitle: 'Shower de Léo & Marina',
      raisedSummary: '{pct}% recaudado',
      ofWord: 'de',
      tabListAria: 'Ver funciones de la página del evento',
      tabGifts: 'Lista de Pañales',
      tabPoll: 'Porra y Mensajes',
      giftButton: 'Regalar',
      gifts: [
        'Pañal Pampers Confort Sec G',
        'Kit Toallitas Húmedas',
        'Kit Hora del Baño',
      ],
      pollTitle: 'Porra del Bebé · toca para votar',
      votesCount: '{count} votos',
      teamBoy: 'Niño',
      teamGirl: 'Niña',
      guestbookQuote:
        '¡Que venga con mucha salud para llenar la casa de alegría!',
      guestbookLabel: 'Muro familiar',
      guestbookAuthor: 'Abuela Cida',
      dialogAria: 'Simular regalo: {title}',
      closeDialogAria: 'Cerrar simulación',
      giftSentTitle: '¡Regalo enviado vía Pix!',
      giftSentSubtitle: 'Total de la lista actualizado en tiempo real.',
      backToList: 'Volver a la lista',
      qrAria: 'Código QR Pix ilustrativo',
      pixInstantBadge: 'Pix instantáneo • Léo & Marina',
      simulateGiftCta: 'Simular regalo',
      simulatedToastTitle: 'Simulaste {title}',
      simulatedToastMsg: '+ {price} directo por Pix',
      initialToasts: [
        {
          title: 'Tiago acaba de enviar 2x Pañal M',
          msg: '"¡Que venga con mucha salud!"',
        },
        {
          title: 'Tía Helena regaló Kit Baño',
          msg: '"¡Muchas bendiciones para el bebé!"',
        },
        {
          title: 'Mariana envió Cuota Pañal G por Pix',
          msg: '"¡Felicidades a los papás!"',
        },
      ],
    },
    benefits: {
      eyebrow: 'Por qué elegir lo digital',
      title: '¿Por qué el Shower Digital es mucho mejor que el tradicional?',
      sizeOnDemand: 'Talla M bajo demanda',
      usefulBadge: '100% útil',
      pixFastBadge: 'Pix 10s',
      noAppNote: 'Sin aplicación y sin envíos costosos para familiares lejanos',
      quoteText: '¡Que venga con mucha salud para iluminar nuestra familia!',
      quoteAuthor: 'Abuela Cida',
      cards: [
        {
          title: 'Cero desperdicio',
          description:
            'El bebé crece rápido. Con Pix, compras la talla exacta justo cuando la necesites.',
        },
        {
          title: 'Práctico para quienes viven lejos',
          description:
            'Abuelos, tíos y amigos de cualquier lugar regalan por WhatsApp en 10 segundos.',
        },
        {
          title: 'Muro de cariño',
          description:
            'Recibe mensajes emotivos junto con cada regalo y guárdalos de recuerdo.',
        },
      ],
    },
    comparison: {
      eyebrow: 'Comparativa real',
      title: 'Menos trabajo y cero pañales sobrando en el armario',
      subtitle:
        'Mira en la práctica por qué las familias prefieren la lista digital frente al evento físico.',
      traditionalTitle: 'Baby Shower Tradicional Físico',
      traditionalPoints: [
        'Paquetes RN y P sin abrir porque el bebé creció rápido',
        'Invitados de otras ciudades se quedan fuera o pagan envío caro',
        'Difícil controlar quién regaló qué y agradecer a todos',
        'Gasto alto en salón, decoración y logística de entrega',
      ],
      recommendedBadge: 'Recomendado',
      digitalTitle: 'Shower Digital en Fralda Online',
      digitalPoints: [
        'Dinero directo por Pix para comprar la talla y marca correctas bajo demanda',
        'Cualquier persona regala por WhatsApp en segundos desde donde esté',
        'Panel automático con historial de regalos, asistencia y muro de mensajes',
        'Creación 100% gratis y online en 2 minutos, sin fiesta presencial obligatoria',
      ],
      formatsTitle: 'Formatos listos para tu momento',
      formatsDemoCta: 'Ver lista de ejemplo interactiva',
      formatCards: [
        {
          title: 'Baby Shower Online',
          description: 'Lista de pañales por talla convertida directo a Pix.',
        },
        {
          title: 'Revelación con Porra',
          description: 'Apuestas divertidas de Niño o Niña con regalos vía Pix.',
        },
        {
          title: 'Baby Rifa con Sorteo',
          description: 'Cartilla digital con elección de números y sorteo integrado.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'Así de simple',
      title: 'Listo en 3 pasos simples',
      subtitle:
        'Sin hojas de cálculo, sin complicaciones y sin pedir a nadie que instale apps.',
      steps: [
        {
          title: 'Personaliza tu página',
          description:
            'Elige la foto de portada, el nombre del bebé, la meta y los artículos de la lista.',
          chip: 'Portada + Meta + Lista lista',
        },
        {
          title: 'Comparte un solo enlace',
          description:
            'Envíalo al grupo familiar, en Instagram o junto con tu invitación digital por WhatsApp.',
          chip: 'fralda.online/tu-shower',
        },
        {
          title: 'Sigue y recibe por Pix',
          description:
            'Mira los mensajes llegando en tiempo real y recibe el saldo directo en tu cuenta.',
          chip: 'Mercado Pago',
        },
      ],
      cta: 'Crear mi lista gratis',
    },
    calculatorGuideLink: 'Abrir guía completa de la calculadora de pañales',
    trustFees: {
      freePrice: 'R$ 0',
      freeLabel: 'para crear y usar',
      eyebrow: 'Precio y Transparencia',
      title: 'Gratis para crear. Solo pagas si recibes regalos.',
      subtitle:
        'Sin mensualidad. Cobramos 4,99% + tarifa de Mercado Pago (0,99% Pix o 3,99% tarjeta).',
      pillars: [
        {
          title: 'Gratis para crear',
          description:
            'R$ 0 para armar, personalizar tu página y compartir por WhatsApp, sin mensualidad.',
        },
        {
          title: 'Pago seguro vía Pix',
          description:
            'Pix o tarjeta procesados con seguridad por Mercado Pago, directo a tu cuenta.',
        },
        {
          title: 'Control total en el panel',
          description:
            'Elige quién cubre la comisión y sigue cada centavo y mensaje en tiempo real.',
        },
      ],
      simEyebrow: 'Simula cuánto llega a tu cuenta',
      simTitle: 'Elige el monto del regalo y quién asume la comisión',
      feePayerAria: 'Quién asume las comisiones',
      guestPays: 'Asume el invitado',
      parentsPay: 'Asumen los padres',
      giftValueLabel: 'Monto del regalo:',
      pixTitle: 'Pago vía Pix',
      pixBadge: '4,99% + 0,99% MP',
      cardTitle: 'Tarjeta de Crédito',
      cardBadge: '4,99% + 3,99% MP',
      guestPaysLabel: 'Invitado paga',
      youReceiveLabel: 'Recibes neto',
      securityLine: 'El dinero llega directo a tu cuenta con seguridad por',
      footnote:
        'Puedes cambiar quién cubre la comisión en cualquier momento desde Configuración.',
    },
    faq: {
      eyebrow: 'Dudas frecuentes',
      title: 'Todo lo que necesitas saber',
      subtitle: 'Respuestas directas para armar tu lista con total tranquilidad.',
      items: [
        {
          q: '¿Debo pagar algo para crear mi lista?',
          a: '¡No! Crear, personalizar tu página con fotos y compartir el enlace con tus invitados es 100% gratis (R$ 0) y sin mensualidad. Solo aplica comisión cuando se confirma un regalo (4,99% de la plataforma + 0,99% Pix o 3,99% tarjeta de Mercado Pago), y en el panel eliges si la asume el invitado o los padres.',
        },
        {
          q: '¿Cómo y cuándo llega el dinero de los regalos a mi cuenta?',
          a: 'Los pagos se procesan directamente por Mercado Pago vía Pix o tarjeta de crédito. El monto cae directo a la cuenta de Mercado Pago conectada por los padres, sin saldo mínimo ni esperas de liberación manual.',
        },
        {
          q: '¿Sirve para Revelación de Género o Baby Shower tradicional?',
          a: '¡Sí! Además de Baby Shower Online, puedes configurar tu página como Revelación (con porra interactiva Niño o Niña) o Baby Rifa, todo en el mismo lugar y con muro de mensajes.',
        },
        {
          q: '¿Los invitados necesitan crear cuenta o descargar una app?',
          a: 'Para nada. Solo abren el enlace que enviaste por WhatsApp, eligen el paquete de pañales o aporte, escriben un mensaje cariñoso y pagan por Pix o tarjeta en segundos desde su navegador móvil.',
        },
        {
          q: '¿Puedo personalizar los artículos y precios de los pañales?',
          a: 'Sí, totalmente. Puedes usar nuestra lista pronta como base o editar nombres, tallas (RN, P, M, G, XG), valores y fotos, además de ajustar la meta y el mensaje de bienvenida.',
        },
        {
          q: '¿Es incómodo pedir el monto en dinero por Pix?',
          a: '¡Al contrario! En lugar de mandar una clave fría en el chat familiar, el invitado entra a una página cálida con tu foto, elige "paquetes de pañales" ilustrados y deja un mensaje afectuoso en el muro, conservando toda la calidez con mucha más practicidad.',
        },
      ],
    },
    finalCta: {
      handNote: 'toma solo 2 minutos',
      title: 'Arma tu baby shower digital en menos de 2 minutos.',
      subtitle:
        'Empieza gratis ahora mismo, recibe los regalos por Pix directo en tu cuenta y guarda para siempre los mensajes de cariño en el muro.',
      primaryCta: 'Crear mi lista gratis',
      secondaryCta: 'Ver lista de ejemplo',
    },
    footer: {
      description:
        'Baby shower, revelación de género y baby rifa online con cobro en dinero directo vía Pix.',
      paymentsVia: 'Pagos vía',
      navTitle: 'Navegación',
      toolsTitle: 'Herramientas y Formatos',
      legalTitle: 'Transparencia y Soporte',
      toolLinks: [
        'Ver lista de ejemplo',
        'Baby Shower Online',
        'Revelación Online',
        'Baby Rifa Online',
        'Calculadora de Pañales',
      ],
      terms: 'Términos de Uso',
      privacy: 'Política de Privacidad',
      copyright: '© {year} Fralda Online — Todos los derechos reservados.',
      madeWithCare: 'Hecho con cariño para familias en Brasil.',
    },
  },
};

export const landingDict: Record<Locale, LandingDict> = { pt, en, es };
