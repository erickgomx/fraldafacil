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
      'Convite, RSVP e bolão inclusos',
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
          'Coloque os nomes, data, local e escolha seu link. A vitrine já vem pronta.',
      },
      {
        step: '02',
        title: 'Mande no WhatsApp',
        description:
          'Envie o link ou o convite ilustrado com QR Code. A família confirma presença e presenteia sem baixar app.',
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
      title: 'Vitrine de fraldas pronta',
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
      description: 'Confirmação de presença (RSVP), recados da família e controle de agradecimentos no painel.',
      author: 'Vovó Cida',
      quote: 'Que venha com muita saúde para iluminar nossa família!',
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
      'Sem mensalidade. Aplicamos 4,99% + tarifa do Mercado Pago (0,99% Pix ou 3,99% cartão).',
    freePrice: 'R$ 0',
    freeLabel: 'para criar e usar',
    guestTitle: 'Repassar ao convidado',
    guestBadge: 'Recomendado',
    guestPix: 'Pix: convidado paga R$ 106,04 → você recebe R$ 100,00',
    guestCard: 'Cartão: convidado paga R$ 109,35 → você recebe R$ 100,00',
    parentsTitle: 'Ou os pais assumem',
    parentsPix: 'Pix: de R$ 100,00 → você recebe R$ 94,02 líquidos',
    parentsCard: 'Cartão: de R$ 100,00 → você recebe R$ 91,02 líquidos',
    securityLine: 'Pagamentos processados direto para sua conta via',
    footnote: 'Você escolhe quem assume a taxa a qualquer momento nas configurações.',
  },
  faq: {
    eyebrow: 'Dúvidas comuns',
    title: 'Perguntas frequentes sobre chá de fraldas e revelação online',
    items: [
      {
        q: 'Os convidados enviam fraldas físicas ou o valor?',
        a: 'Eles escolhem pacotes na sua vitrine virtual e você recebe o valor em dinheiro via Mercado Pago para comprar a marca e o tamanho certos.',
      },
      {
        q: 'Os convidados precisam baixar aplicativo ou criar conta?',
        a: 'Não. Eles abrem o link direto no navegador do celular e pagam por Pix ou cartão usando o próprio banco.',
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
      'Invite, RSVP & poll included',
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
          'Add names, date, location, and choose your link. The gift showcase comes ready.',
      },
      {
        step: '02',
        title: 'Share on WhatsApp',
        description:
          'Share the link or illustrated QR invite. Guests confirm attendance and send gifts with no app needed.',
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
      title: 'Ready diaper showcase',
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
      description: 'RSVP attendance, family messages, and thank-you tracking right in your dashboard.',
      author: 'Grandma Cida',
      quote: 'Wishing endless health to brighten our whole family!',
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
      'No monthly fee. We apply 4.99% + Mercado Pago processing (0.99% Pix or 3.99% card).',
    freePrice: 'R$ 0',
    freeLabel: 'to create & share',
    guestTitle: 'Pass fees to guest',
    guestBadge: 'Recommended',
    guestPix: 'Pix: guest pays R$ 106.04 → you receive R$ 100.00',
    guestCard: 'Card: guest pays R$ 109.35 → you receive R$ 100.00',
    parentsTitle: 'Or parents cover fees',
    parentsPix: 'Pix: out of R$ 100.00 → you receive R$ 94.02 net',
    parentsCard: 'Card: out of R$ 100.00 → you receive R$ 91.02 net',
    securityLine: 'Payments processed directly into your account via',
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
        q: 'Do guests need to download an app or sign up?',
        a: 'No. They open the link right in their mobile browser and pay via Pix or card through their own bank.',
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
      'Invitación, RSVP y quiniela incluidos',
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
          'Agrega los nombres, fecha, lugar y elige tu enlace. La vitrina ya viene lista.',
      },
      {
        step: '02',
        title: 'Envía por WhatsApp',
        description:
          'Envía el enlace o la invitación ilustrada con QR. La familia confirma asistencia y regala sin bajar apps.',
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
      title: 'Vitrina de pañales lista',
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
      description: 'Confirmación de asistencia (RSVP), mensajes de la familia y control de agradecimientos en el panel.',
      author: 'Abuela Cida',
      quote: '¡Que venga con mucha salud para iluminar nuestra familia!',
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
    eyebrow: 'Tarifas transparentes',
    title: 'Gratis para crear. Solo pagas cuando recibes.',
    subtitle:
      'Sin mensualidad. Aplicamos 4,99% + tarifa de Mercado Pago (0,99% Pix o 3,99% tarjeta).',
    freePrice: 'R$ 0',
    freeLabel: 'para crear y usar',
    guestTitle: 'Trasladar al invitado',
    guestBadge: 'Recomendado',
    guestPix: 'Pix: invitado paga R$ 106,04 → recibes R$ 100,00',
    guestCard: 'Tarjeta: invitado paga R$ 109,35 → recibes R$ 100,00',
    parentsTitle: 'O los padres asumen',
    parentsPix: 'Pix: de R$ 100,00 → recibes R$ 94,02 netos',
    parentsCard: 'Tarjeta: de R$ 100,00 → recibes R$ 91,02 netos',
    securityLine: 'Pagos procesados directo a tu cuenta vía',
    footnote: 'Eliges quién asume la tarifa en cualquier momento desde Configuración.',
  },
  faq: {
    eyebrow: 'Dudas comunes',
    title: 'Preguntas rápidas',
    items: [
      {
        q: '¿Los invitados envían pañales físicos o el dinero?',
        a: 'Eligen paquetes en tu vitrina virtual y tú recibes el monto equivalente vía Mercado Pago para comprar la marca y talla exactas.',
      },
      {
        q: '¿Mis invitados necesitan descargar una app o registrarse?',
        a: 'No. Abren el enlace directo desde su navegador móvil y pagan por Pix o tarjeta desde su banco.',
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
};

export const landingDict: Record<Locale, LandingDict> = { pt, en, es };
