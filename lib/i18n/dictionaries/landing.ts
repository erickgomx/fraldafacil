import type { Locale } from '../types';

const pt = {
  nav: {
    ariaLabel: 'Navegação principal',
    howItWorks: 'Como funciona',
    planner: 'Planejador',
    fees: 'Taxas',
    viewDemo: 'Ver Demonstração',
    login: 'Entrar',
    createShower: 'Criar meu Chá',
  },
  hero: {
    titlePrefix: 'Lista de fraldas online com',
    titleHighlight: 'recebimento direto no Pix.',
    subtitle:
      'Monte sua página em poucos minutos e mande o link no WhatsApp. Seus convidados escolhem pacotes de fraldas, participam do bolão e podem concorrer a um sorteio, enquanto você recebe o valor no Mercado Pago para comprar no momento certo.',
    primaryCta: 'Criar página do chá',
    secondaryCta: 'Ver página de exemplo',
    pills: [
      'Sem pilhas de pacotes repetidos',
      'Bolão e sorteio (Chá Rifa) inclusos',
      'Dinheiro direto na sua conta',
    ],
  },
  heroPreview: {
    liveBadge: 'Ao vivo',
    eventTypeLabel: 'Chá de Bebê & Revelação',
    pollTitle: 'Bolão do Bebê · vote para testar',
    votesCount: '{count} palpites',
    teamBoy: 'Menino',
    teamGirl: 'Menina',
    voteHint: 'Toque para simular a votação dos seus convidados',
    giftTitle: 'Pacote Mega Fraldas Tam. M',
    giftSubtitle: 'Presente via Pix com Nº da Sorte',
    giftPrice: 'R$ 85,00',
    raffleChip: 'Nº #027 no sorteio',
    toastSender: 'Tia Camila enviou 1 pacote + recado',
    toastMessage: 'Que venha com muita saúde!',
    toastAmount: '+ R$ 85 no Pix',
  },
  contrast: {
    eyebrow: 'Na prática',
    title: 'Menos espaço ocupado em casa, mais tranquilidade para os pais.',
    subtitle:
      'Em um chá tradicional, boa parte das fraldas vem no mesmo tamanho e acaba sobrando. Com a lista online, você converte os presentes em saldo para comprar conforme o bebê cresce.',
    traditional: {
      badge: 'Chá de fraldas tradicional',
      title: 'Limitações comuns',
      bullets: [
        'Excesso de pacotes RN ou P que o bebê perde em poucas semanas',
        'Marcas diferentes que nem sempre combinam com a pele do recém-nascido',
        'Familiares de outras cidades ficam de fora da comemoração',
      ],
    },
    online: {
      badge: 'Com o Fralda Online',
      title: 'Controle para os pais e carinho da família',
      bullets: [
        'O valor cai via Mercado Pago e você compra a marca e o tamanho certos',
        'Vitrine pronta com itens e valores claros para facilitar a escolha',
        'Bolão interativo, sorteio com número automático e mural de recados',
      ],
    },
  },
  calculator: {
    eyebrow: 'Planejador por tamanho',
    title: 'Planeje o estoque de fraldas por fase do bebê',
    subtitle:
      'Em vez de chutar um valor fechado, monte os pacotes por tamanho conforme a faixa de peso e descubra a meta ideal para a sua lista.',
    horizonLabel: 'Tempo de cobertura desejado',
    horizonOptions: ['3 meses', '6 meses', '9 meses', '12 meses'],
    tierLabel: 'Faixa de preço por pacote',
    tierOptions: ['Econômica (R$ 55)', 'Intermediária (R$ 75)', 'Premium (R$ 95)'],
    sizesHeader: 'Ajuste os pacotes por tamanho',
    resetButton: 'Restaurar sugestão',
    packsUnit: '{count} pct',
    decreaseSize: 'Diminuir tamanho {size}',
    increaseSize: 'Aumentar tamanho {size}',
    sizeWeights: ['até 4 kg', '4 a 6 kg', '6 a 9 kg', '9 a 12 kg', '12 a 15 kg'],
    summaryTitle: 'Resumo do seu planejamento',
    totalGoalLabel: 'Meta sugerida para a lista',
    distributionLabel: 'Distribuição por tamanho',
    totalPacksLabel: 'Pacotes planejados',
    totalPacksValue: '{count} pacotes',
    totalDiapersLabel: 'Volume estimado',
    totalDiapersValue: '~{count} fraldas',
    guestEstimateLabel: 'Média sugerida de convites',
    guestEstimateValue: '~{min} a {max} convidados',
    emptyState: 'Adicione ao menos 1 pacote para calcular sua meta.',
    pixTip:
      'Como cada presente cai em saldo na sua conta, você não fica preso a esses tamanhos: compra exatamente o que o bebê usar.',
    cta: 'Usar essa meta na minha lista',
  },
  steps: {
    eyebrow: 'Como funciona',
    title: 'Do link no WhatsApp até o Pix na conta.',
    cards: [
      {
        step: 'PASSO 01',
        title: 'Crie sua página em minutos',
        description:
          'Informe o nome dos pais, a data prevista e defina o endereço do chá. Uma vitrine completa com fraldas já vem pré-configurada.',
        footer: '10 itens essenciais prontos para editar',
      },
      {
        step: 'PASSO 02',
        title: 'Compartilhe com a família',
        description:
          'Os convidados abrem direto no navegador do celular, dão palpite no bolão, escolhem o presente e deixam um recado carinhoso.',
        footer: 'Funciona direto no WhatsApp, sem app',
      },
      {
        step: 'PASSO 03',
        title: 'Receba via Mercado Pago',
        description:
          'Para segurança bancária e jurídica, os pagamentos caem direto na sua conta do Mercado Pago. Quem ainda não tem pode criar de graça na hora.',
        footer: 'Intermediação oficial',
      },
    ],
  },
  security: {
    badge: 'Segurança e transparência',
    title: 'Intermediação oficial via Mercado Pago',
    processorLabel: 'Processador oficial',
    leftTitle: 'Sem retenção na plataforma',
    leftBody:
      'O Fralda Online não segura o dinheiro dos seus presentes. Toda cobrança é processada pela infraestrutura do Mercado Pago direto para a sua conta vinculada.',
    rightTitle: 'Por que vincular o Mercado Pago?',
    rightBody:
      'Por exigência bancária e fiscal, os valores vão direto para a titularidade dos pais. A conexão é feita no painel em poucos cliques.',
    checks: [
      'Integração direta pelo painel dos pais',
      'Convidado paga por Pix ou cartão sem criar conta',
      'Saldo disponível na sua conta Mercado Pago',
    ],
  },
  pillars: {
    eyebrow: 'Recursos da página',
    title: 'Tudo o que seus convidados veem em um só lugar.',
    subtitle:
      'Explore os recursos incluídos gratuitamente em todas as listas do Fralda Online.',
    tabs: [
      'Vitrine de Fraldas',
      'Bolão Revelação',
      'Sorteio (Chá Rifa)',
      'Mural de Recados',
    ],
    card1: {
      tag: '01 · VITRINE DE PRESENTES',
      title: 'Catálogo de fraldas e mimos pronto para usar',
      description:
        'Sua página já nasce com pacotes de fraldas RN, P, M, G, lenços umedecidos e itens de cuidado. Você pode ajustar nomes, quantidades e valores a qualquer momento.',
      samples: [
        { title: 'Fralda Tam. P', price: 'R$ 55' },
        { title: 'Fralda Tam. M', price: 'R$ 85' },
        { title: 'Kit Banho', price: 'R$ 120' },
      ],
    },
    card2: {
      tag: '02 · INTERATIVIDADE',
      title: 'Bolão Menino ou Menina',
      description:
        'Ideal para Chá Revelação. Cada convidado registra seu palpite e acompanha o placar da família em tempo real antes do grande dia.',
      boyLabel: 'Menino · 58%',
      girlLabel: '42% · Menina',
      liveNote: 'Votação gratuita e placar atualizado automaticamente na página.',
    },
    cardRaffle: {
      tag: '03 · SORTEIO OPCIONAL (CHÁ RIFA)',
      title: 'Sorteie um prêmio entre quem presentear',
      description:
        'Ative o sorteio no painel para que cada presente confirmado gere 1 Número da Sorte automático. No encerramento, você sorteia o vencedor com 1 clique.',
      prizeLabel: 'Prêmio exemplo: Vale-Presente de R$ 200',
      prizeHint: '1 presente confirmado = 1 bilhete automático',
      ticketSample: 'Nº #027',
      drawNote: 'Os convidados recebem o número da sorte no comprovante por e-mail.',
    },
    card3: {
      tag: '04 · RECORDAÇÃO DA FAMÍLIA',
      title: 'Mural de mensagens carinhosas',
      description:
        'Cada presente confirmado publica automaticamente o recado enviado pelo convidado no mural da página, formando uma lembrança para guardar.',
      author: 'Vovó Cida',
      badge: 'Mimo confirmado',
      quote:
        'O coração da vovó já transborda de alegria! Que venha com muita saúde para iluminar nossa família.',
      exportNote: 'Inclui botão para agradecer no WhatsApp e exportação completa em PDF.',
    },
  },
  fees: {
    eyebrow: 'Taxas transparentes',
    title: 'Grátis para criar. Você só paga quando recebe.',
    subtitle:
      'Sem mensalidade nem fidelidade. Aplicamos 4,99% da plataforma + tarifa do Mercado Pago (0,99% no Pix ou 3,99% no cartão) e você escolhe quem paga.',
    toggleGuest: 'Repassar ao convidado',
    toggleParents: 'Pais assumem a taxa',
    freeCard: {
      badge: 'Criar e usar a página',
      price: 'R$ 0',
      priceTag: 'Criação gratuita',
      description:
        'Publique sua lista sem pagar nada e sem mensalidade. Todos os recursos já vêm liberados.',
      bullets: [
        'Lista pronta e personalizável',
        'Bolão Menino ou Menina + Sorteio',
        'Mural com exportação em PDF',
      ],
    },
    guestCard: {
      badge: 'Repassar ao convidado',
      recommended: 'Recomendado',
      title: 'Receba 100% do valor do presente',
      description:
        'As tarifas são somadas no checkout com cálculo exato. Os pais recebem o valor integral do presente sem descontos.',
      pixLabel: 'Exemplo no Pix · Presente R$ 100,00',
      pixTextBefore: 'Convidado paga',
      pixPaid: 'R$ 106,04',
      pixTextMid: 'e',
      pixReceived: 'você recebe R$ 100,00 líquidos',
      cardLabel: 'Exemplo no Cartão · Presente R$ 100,00',
      cardTextBefore: 'Convidado paga',
      cardPaid: 'R$ 109,35',
      cardTextMid: 'e',
      cardReceived: 'você recebe R$ 100,00 líquidos',
    },
    parentsCard: {
      badge: 'Opcional · Pais assumem',
      title: 'Convidado paga o valor anunciado',
      description:
        'Prefere absorver as taxas? O convidado paga exatamente o preço exibido na vitrine (ex: R$ 100,00) e o desconto ocorre no repasse.',
      pixLabel: 'No Pix (4,99% + 0,99% MP)',
      pixPrefix: 'De R$ 100,00,',
      pixNet: 'você recebe R$ 94,02 líquidos',
      cardLabel: 'No Cartão (4,99% + 3,99% MP)',
      cardPrefix: 'De R$ 100,00,',
      cardNet: 'você recebe R$ 91,02 líquidos',
    },
    footnote:
      'Você pode alternar entre repassar ou assumir as taxas a qualquer momento nas Configurações do seu painel.',
  },
  faq: {
    eyebrow: 'Dúvidas frequentes',
    title: 'Perguntas e respostas',
    contactNote:
      'Ainda com alguma dúvida antes de criar a página? Nossa equipe atende pelo e-mail suporte@fralda.online.',
    items: [
      {
        q: 'Os convidados compram fraldas físicas ou enviam o valor?',
        a: 'Eles escolhem pacotes de fraldas e mimos na sua vitrine virtual, e você recebe o valor correspondente em dinheiro via Mercado Pago. Assim, compra a marca e o tamanho certos conforme o bebê cresce.',
      },
      {
        q: 'Meus convidados precisam baixar aplicativo ou criar conta?',
        a: 'Não. Seus convidados apenas abrem o link no WhatsApp pelo celular, escolhem o presente e pagam por Pix ou cartão usando o banco que já utilizam.',
      },
      {
        q: 'Como recebo o dinheiro dos presentes? Preciso ter conta no Mercado Pago?',
        a: 'Sim. Todos os pagamentos são intermediados oficialmente pelo Mercado Pago direto para a sua conta, sem que o Fralda Online retenha o saldo. Se ainda não tiver conta, você pode abrir uma gratuitamente durante a configuração.',
      },
      {
        q: 'Serve tanto para Chá Revelação quanto para Chá de Fraldas?',
        a: 'Sim. Você pode deixar o Bolão Menino ou Menina ativado para Chá Revelação ou usar apenas a vitrine de fraldas e o mural de recados se o sexo já foi escolhido.',
      },
      {
        q: 'Quanto custa criar o chá? Existem mensalidades ou taxas escondidas?',
        a: 'Criar e manter a página é gratuito, sem mensalidade e sem limite de presentes. Quando um presente é confirmado, há a taxa da plataforma (4,99%) mais a tarifa do Mercado Pago (0,99% no Pix ou 3,99% no cartão), e você define no painel se repassa ao convidado ou assume.',
      },
      {
        q: 'Posso fazer sorteio (Chá Rifa) e guardar os recados de recordação?',
        a: 'Sim. Ativando o sorteio opcional nas configurações do painel, cada presente confirmado gera 1 Número da Sorte automático. Os recados ficam salvos com agradecimento rápido no WhatsApp e exportação em PDF.',
      },
    ],
  },
  ctaFinal: {
    badge: 'Criação gratuita · Sem mensalidade',
    title: 'Monte a página do seu chá e compartilhe hoje mesmo.',
    subtitle:
      'Personalize os presentes, escolha se deseja bolão ou sorteio e receba com transparência pelo Mercado Pago.',
    primary: 'Criar página do meu chá',
    secondary: 'Testar demonstração',
  },
  footer: {
    tagline: 'Lista de fraldas e chá de bebê online',
    paymentsVia: 'Pagamentos via',
    support: 'Suporte',
    terms: 'Termos de Uso',
    privacy: 'Privacidade (LGPD)',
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
    howItWorks: 'How it works',
    planner: 'Planner',
    fees: 'Pricing',
    viewDemo: 'View Demo',
    login: 'Sign in',
    createShower: 'Create my Shower',
  },
  hero: {
    titlePrefix: 'Online diaper registry with',
    titleHighlight: 'direct payouts via Pix.',
    subtitle:
      'Build your page in minutes and share the link on WhatsApp. Guests pick diaper packs, vote in the gender poll, and can join a prize raffle while you receive the funds in Mercado Pago to buy whenever needed.',
    primaryCta: 'Create my baby page',
    secondaryCta: 'See example page',
    pills: [
      'No boxes piling up at home',
      'Gender poll and prize raffle included',
      'Funds straight to your account',
    ],
  },
  heroPreview: {
    liveBadge: 'Live',
    eventTypeLabel: 'Baby Shower & Gender Reveal',
    pollTitle: 'Baby Poll · click to try voting',
    votesCount: '{count} guesses',
    teamBoy: 'Boy',
    teamGirl: 'Girl',
    voteHint: 'Tap an option to preview how guests vote',
    giftTitle: 'Mega Diaper Pack Size M',
    giftSubtitle: 'Gift via Pix with Lucky Number',
    giftPrice: 'R$ 85.00',
    raffleChip: 'No. #027 in raffle',
    toastSender: 'Aunt Camila sent 1 pack + note',
    toastMessage: 'Wishing your baby endless health!',
    toastAmount: '+ R$ 85 via Pix',
  },
  contrast: {
    eyebrow: 'In practice',
    title: 'Less clutter at home, more freedom for parents.',
    subtitle:
      'In a traditional baby shower, guests bring dozens of newborn packs your baby outgrows fast. Online, gifts become flexible funds so you buy the right size on demand.',
    traditional: {
      badge: 'Traditional baby shower',
      title: 'Common drawbacks',
      bullets: [
        'Too many repeated Newborn or Size 1 packs outgrown in weeks',
        'Mixed brands that may irritate a newborn’s sensitive skin',
        'Out-of-town relatives often cannot join or send gifts easily',
      ],
    },
    online: {
      badge: 'With Fralda Online',
      title: 'Control for parents, warm memories for baby',
      bullets: [
        'Receive funds via Mercado Pago and buy exact sizes and brands later',
        'Pre-filled gift storefront with clear pricing for guests',
        'Interactive gender poll, automatic raffle tickets, and guestbook wall',
      ],
    },
  },
  calculator: {
    eyebrow: 'Size-by-size planner',
    title: 'Plan your diaper stock by baby stage',
    subtitle:
      'Instead of guessing a flat total, build packs across baby weight stages to find a realistic registry goal.',
    horizonLabel: 'Desired coverage window',
    horizonOptions: ['3 months', '6 months', '9 months', '12 months'],
    tierLabel: 'Pack price tier',
    tierOptions: ['Budget (R$ 55)', 'Standard (R$ 75)', 'Premium (R$ 95)'],
    sizesHeader: 'Adjust packs per diaper size',
    resetButton: 'Reset suggestion',
    packsUnit: '{count} pks',
    decreaseSize: 'Decrease size {size}',
    increaseSize: 'Increase size {size}',
    sizeWeights: ['up to 4 kg', '4 to 6 kg', '6 to 9 kg', '9 to 12 kg', '12 to 15 kg'],
    summaryTitle: 'Your registry plan summary',
    totalGoalLabel: 'Suggested registry goal',
    distributionLabel: 'Breakdown by size',
    totalPacksLabel: 'Planned packs',
    totalPacksValue: '{count} packs',
    totalDiapersLabel: 'Estimated volume',
    totalDiapersValue: '~{count} diapers',
    guestEstimateLabel: 'Suggested invite list',
    guestEstimateValue: '~{min} to {max} guests',
    emptyState: 'Add at least 1 pack to calculate your registry goal.',
    pixTip:
      'Because gifts settle as cash balance in your account, you are never locked into these sizes—buy whatever your baby uses.',
    cta: 'Use this goal in my registry',
  },
  steps: {
    eyebrow: 'How it works',
    title: 'From a WhatsApp link to funds in your account.',
    cards: [
      {
        step: 'STEP 01',
        title: 'Create your page in minutes',
        description:
          'Add the parents’ names, due date, and pick your custom link. A complete diaper catalog comes pre-loaded and ready to tweak.',
        footer: '10 essential items ready to edit',
      },
      {
        step: 'STEP 02',
        title: 'Share with friends and family',
        description:
          'Guests open the page right on their phone browser, vote in the guessing poll, pick a gift, and write a note.',
        footer: 'Works right in WhatsApp, no app needed',
      },
      {
        step: 'STEP 03',
        title: 'Receive via Mercado Pago',
        description:
          'For banking and compliance safety, gift payments go directly to your Mercado Pago account. You can open a free one during setup.',
        footer: 'Official processing',
      },
    ],
  },
  security: {
    badge: 'Security & transparency',
    title: 'Official processing via Mercado Pago',
    processorLabel: 'Official processor',
    leftTitle: 'Zero platform custody',
    leftBody:
      'Fralda Online never holds your baby shower funds. Every transaction runs through Mercado Pago directly to your linked account.',
    rightTitle: 'Why link Mercado Pago?',
    rightBody:
      'Banking and tax rules require payouts to settle in the parents’ own account. Linking takes only a few clicks inside your dashboard.',
    checks: [
      'Simple connection inside the parents dashboard',
      'Guests pay via Pix or card without creating an account',
      'Balance available directly in your Mercado Pago account',
    ],
  },
  pillars: {
    eyebrow: 'Page features',
    title: 'Everything your guests experience in one place.',
    subtitle:
      'Browse the built-in features included for free on every Fralda Online registry.',
    tabs: [
      'Diaper Showcase',
      'Gender Reveal Poll',
      'Prize Raffle',
      'Family Guestbook',
    ],
    card1: {
      tag: '01 · GIFT SHOWCASE',
      title: 'Ready-to-use diaper and care catalog',
      description:
        'Your page launches with Newborn, P, M, G diaper packs, wipes, and care kits. Rename items or update prices anytime.',
      samples: [
        { title: 'Diaper Size P', price: 'R$ 55' },
        { title: 'Diaper Size M', price: 'R$ 85' },
        { title: 'Bath Kit', price: 'R$ 120' },
      ],
    },
    card2: {
      tag: '02 · INTERACTIVITY',
      title: 'Boy or Girl Guessing Poll',
      description:
        'Great for Gender Reveals. Every guest casts a vote and watches the family scoreboard update live before reveal day.',
      boyLabel: 'Boy · 58%',
      girlLabel: '42% · Girl',
      liveNote: 'Free voting with live scoreboard updates directly on your page.',
    },
    cardRaffle: {
      tag: '03 · OPTIONAL PRIZE RAFFLE',
      title: 'Raffle a prize among gift givers',
      description:
        'Enable the optional raffle in your dashboard so each confirmed gift creates 1 automatic Lucky Number, then draw a winner in one click.',
      prizeLabel: 'Sample prize: R$ 200 Gift Card',
      prizeHint: '1 confirmed gift = 1 automatic ticket',
      ticketSample: 'No. #027',
      drawNote: 'Guests receive their lucky number right inside their confirmation email.',
    },
    card3: {
      tag: '04 · FAMILY KEEPSAKE',
      title: 'Warm family guestbook wall',
      description:
        'Each confirmed gift posts the guest’s note onto your event wall, creating a keepsake you can revisit anytime.',
      author: 'Grandma Cida',
      badge: 'Gift confirmed',
      quote:
        'Grandma’s heart is already overflowing with joy! Wishing endless health to brighten our family.',
      exportNote: 'Includes one-tap WhatsApp thank-you buttons and full PDF export.',
    },
  },
  fees: {
    eyebrow: 'Transparent pricing',
    title: 'Free to create. Only pay when you receive.',
    subtitle:
      'No monthly fees or contracts. Platform fee is 4.99% plus Mercado Pago processing (0.99% Pix or 3.99% card), and you choose who covers it.',
    toggleGuest: 'Pass fees to guest',
    toggleParents: 'Parents cover fees',
    freeCard: {
      badge: 'Create and run your page',
      price: 'R$ 0',
      priceTag: 'Free to create',
      description:
        'Publish your registry for free with no recurring subscription. Every feature is unlocked from day one.',
      bullets: [
        'Ready & customizable gift list',
        'Gender Poll + Lucky Raffle',
        'Guestbook with PDF export',
      ],
    },
    guestCard: {
      badge: 'Pass fees to guest',
      recommended: 'Recommended',
      title: 'Receive 100% of the gift value',
      description:
        'Fees are added transparently at checkout using exact gross-up math. Parents receive the full gift price with zero deductions.',
      pixLabel: 'Pix Example · R$ 100.00 Gift',
      pixTextBefore: 'Guest pays',
      pixPaid: 'R$ 106.04',
      pixTextMid: 'and',
      pixReceived: 'you receive R$ 100.00 net',
      cardLabel: 'Card Example · R$ 100.00 Gift',
      cardTextBefore: 'Guest pays',
      cardPaid: 'R$ 109.35',
      cardTextMid: 'and',
      cardReceived: 'you receive R$ 100.00 net',
    },
    parentsCard: {
      badge: 'Optional · Parents cover fees',
      title: 'Guest pays exact listed price',
      description:
        'Prefer covering fees yourself? Guests pay the exact listed amount (e.g., R$ 100.00) and fees are deducted from payout.',
      pixLabel: 'On Pix (4.99% + 0.99% MP)',
      pixPrefix: 'Out of R$ 100.00,',
      pixNet: 'you receive R$ 94.02 net',
      cardLabel: 'On Card (4.99% + 3.99% MP)',
      cardPrefix: 'Out of R$ 100.00,',
      cardNet: 'you receive R$ 91.02 net',
    },
    footnote:
      'You can switch between passing fees to guests or covering them anytime in your Dashboard Settings.',
  },
  faq: {
    eyebrow: 'Frequently asked',
    title: 'Questions and answers',
    contactNote:
      'Still have questions before getting started? Reach our team at suporte@fralda.online.',
    items: [
      {
        q: 'Do guests buy physical diapers or send cash?',
        a: 'They pick diaper packs and gifts from your virtual storefront, and you receive the cash equivalent via Mercado Pago so you can buy the right brand and size as your baby grows.',
      },
      {
        q: 'Do guests need to download an app or create an account?',
        a: 'No. Guests open your WhatsApp link right in their browser, pick a gift, and pay via Pix or card using their usual bank.',
      },
      {
        q: 'How do I receive gift money? Do I need a Mercado Pago account?',
        a: 'Yes. Payments are officially processed by Mercado Pago directly to your account without our platform holding your balance. You can open a free account during setup.',
      },
      {
        q: 'Does it work for both Gender Reveals and Diaper Showers?',
        a: 'Yes. You can keep the Boy or Girl Poll active for a Gender Reveal, or use only the diaper storefront and guestbook if the gender is already known.',
      },
      {
        q: 'How much does it cost? Are there monthly subscriptions or hidden fees?',
        a: 'Creating and hosting your page is free, with no monthly fee or gift limit. Confirmed gifts carry a 4.99% platform fee plus Mercado Pago processing (0.99% Pix or 3.99% Card), paid by the guest or absorbed by you.',
      },
      {
        q: 'Can I run a lucky raffle and export guestbook wishes?',
        a: 'Yes. Enable the optional raffle in dashboard settings so each confirmed gift creates 1 automatic Lucky Number. Guestbook notes are saved with one-tap WhatsApp thank-yous and PDF export.',
      },
    ],
  },
  ctaFinal: {
    badge: 'Free to create · No monthly fees',
    title: 'Build your baby shower page and share it today.',
    subtitle:
      'Customize your diaper list, add a poll or raffle if you want, and receive securely via Mercado Pago.',
    primary: 'Create my shower page',
    secondary: 'Try live demo',
  },
  footer: {
    tagline: 'Online diaper registry & baby shower platform',
    paymentsVia: 'Payments powered by',
    support: 'Support',
    terms: 'Terms of Use',
    privacy: 'Privacy (LGPD)',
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
    howItWorks: 'Cómo funciona',
    planner: 'Planificador',
    fees: 'Tarifas',
    viewDemo: 'Ver Demostración',
    login: 'Iniciar sesión',
    createShower: 'Crear mi Shower',
  },
  hero: {
    titlePrefix: 'Lista de pañales online con',
    titleHighlight: 'cobro directo por Pix.',
    subtitle:
      'Crea tu página en pocos minutos y envía el enlace por WhatsApp. Tus invitados eligen paquetes de pañales, votan en la porra y pueden participar en un sorteo mientras tú recibes el monto en Mercado Pago para comprar cuando toque.',
    primaryCta: 'Crear página del bebé',
    secondaryCta: 'Ver página de ejemplo',
    pills: [
      'Sin pilas de paquetes repetidos',
      'Porra y sorteo (Baby Rifa) incluidos',
      'Dinero directo a tu cuenta',
    ],
  },
  heroPreview: {
    liveBadge: 'En vivo',
    eventTypeLabel: 'Baby Shower y Revelación',
    pollTitle: 'Porra del Bebé · toca para probar',
    votesCount: '{count} votos',
    teamBoy: 'Niño',
    teamGirl: 'Niña',
    voteHint: 'Pulsa una opción para simular el voto de tus invitados',
    giftTitle: 'Pack Mega Pañales Talla M',
    giftSubtitle: 'Regalo vía Pix con Nº de la Suerte',
    giftPrice: 'R$ 85,00',
    raffleChip: 'N.º #027 en el sorteo',
    toastSender: 'Tía Camila envió 1 paquete + nota',
    toastMessage: '¡Que venga con mucha salud!',
    toastAmount: '+ R$ 85 en Pix',
  },
  contrast: {
    eyebrow: 'En la práctica',
    title: 'Menos cajas acumuladas en casa, más tranquilidad para los padres.',
    subtitle:
      'En un baby shower clásico suelen llegar decenas de paquetes de la misma talla que quedan chicos pronto. Aquí conviertes los regalos en saldo para comprar según crece el bebé.',
    traditional: {
      badge: 'Baby shower tradicional',
      title: 'Inconvenientes habituales',
      bullets: [
        'Exceso de paquetes RN o P que el bebé deja en pocas semanas',
        'Marcas variadas que no siempre van bien con su piel',
        'Familiares que viven lejos no pueden participar fácilmente',
      ],
    },
    online: {
      badge: 'Con Fralda Online',
      title: 'Control para los padres y cercanía familiar',
      bullets: [
        'El dinero llega por Mercado Pago y compras la talla y marca exactas',
        'Vitrina lista con precios claros para facilitar la elección',
        'Porra interactiva, sorteo con número automático y muro de mensajes',
      ],
    },
  },
  calculator: {
    eyebrow: 'Planificador por talla',
    title: 'Planifica tu reserva de pañales por etapa',
    subtitle:
      'En lugar de adivinar una cifra suelta, ajusta los paquetes por peso del bebé y obtén una meta realista para tu lista.',
    horizonLabel: 'Cobertura que deseas cubrir',
    horizonOptions: ['3 meses', '6 meses', '9 meses', '12 meses'],
    tierLabel: 'Rango de precio por paquete',
    tierOptions: ['Económica (R$ 55)', 'Intermedia (R$ 75)', 'Premium (R$ 95)'],
    sizesHeader: 'Ajusta los paquetes por talla',
    resetButton: 'Restaurar sugerencia',
    packsUnit: '{count} paq',
    decreaseSize: 'Reducir talla {size}',
    increaseSize: 'Aumentar talla {size}',
    sizeWeights: ['hasta 4 kg', '4 a 6 kg', '6 a 9 kg', '9 a 12 kg', '12 a 15 kg'],
    summaryTitle: 'Resumen de tu planificación',
    totalGoalLabel: 'Meta sugerida para tu lista',
    distributionLabel: 'Distribución por talla',
    totalPacksLabel: 'Paquetes planificados',
    totalPacksValue: '{count} paquetes',
    totalDiapersLabel: 'Volumen estimado',
    totalDiapersValue: '~{count} pañales',
    guestEstimateLabel: 'Lista sugerida de invitados',
    guestEstimateValue: '~{min} a {max} invitados',
    emptyState: 'Agrega al menos 1 paquete para calcular tu meta.',
    pixTip:
      'Como cada regalo llega como saldo a tu cuenta, no quedas atado a estas tallas: compras lo que necesite tu bebé.',
    cta: 'Usar esta meta en mi lista',
  },
  steps: {
    eyebrow: 'Cómo funciona',
    title: 'Del enlace por WhatsApp al dinero en tu cuenta.',
    cards: [
      {
        step: 'PASO 01',
        title: 'Crea tu página en minutos',
        description:
          'Agrega el nombre de los padres, la fecha estimada y elige tu enlace. Ya incluimos una lista base de pañales para adaptar.',
        footer: '10 artículos esenciales listos',
      },
      {
        step: 'PASO 02',
        title: 'Comparte con la familia',
        description:
          'Tus invitados abren la página directo en el navegador del celular, votan en la porra, eligen un regalo y dejan su mensaje.',
        footer: 'Funciona desde WhatsApp sin instalar apps',
      },
      {
        step: 'PASO 03',
        title: 'Recibe vía Mercado Pago',
        description:
          'Por seguridad bancaria y fiscal, los cobros llegan directo a tu cuenta de Mercado Pago. Si aún no tienes, se crea gratis al configurar.',
        footer: 'Intermediación oficial',
      },
    ],
  },
  security: {
    badge: 'Seguridad y transparencia',
    title: 'Intermediación oficial vía Mercado Pago',
    processorLabel: 'Procesador oficial',
    leftTitle: 'Sin retención en la plataforma',
    leftBody:
      'Fralda Online no retiene el dinero de tu evento. Cada pago pasa por la infraestructura de Mercado Pago directo a tu cuenta vinculada.',
    rightTitle: '¿Por qué vincular Mercado Pago?',
    rightBody:
      'Por normativa bancaria y fiscal, los fondos deben ir a la cuenta de los padres. La vinculación se hace en pocos clics desde el panel.',
    checks: [
      'Integración directa desde el panel de los padres',
      'El invitado paga con Pix o tarjeta sin registrarse',
      'Saldo disponible en tu cuenta de Mercado Pago',
    ],
  },
  pillars: {
    eyebrow: 'Funciones de la página',
    title: 'Todo lo que ven tus invitados en un solo lugar.',
    subtitle:
      'Explora las herramientas incluidas gratis en cada lista de Fralda Online.',
    tabs: [
      'Vitrina de Pañales',
      'Porra de Revelación',
      'Sorteo (Baby Rifa)',
      'Muro de Mensajes',
    ],
    card1: {
      tag: '01 · VITRINA DE REGALOS',
      title: 'Catálogo de pañales y detalles listo para usar',
      description:
        'Tu página incluye paquetes RN, P, M, G, toallitas húmedas y kits de cuidado. Edita nombres y montos cuando quieras.',
      samples: [
        { title: 'Pañal Talla P', price: 'R$ 55' },
        { title: 'Pañal Talla M', price: 'R$ 85' },
        { title: 'Kit Baño', price: 'R$ 120' },
      ],
    },
    card2: {
      tag: '02 · INTERACTIVIDAD',
      title: 'Porra Niño o Niña',
      description:
        'Ideal para Revelación de Género. Los invitados registran su voto y siguen el marcador familiar en tiempo real.',
      boyLabel: 'Niño · 58%',
      girlLabel: '42% · Niña',
      liveNote: 'Votación gratuita con marcador actualizado al instante.',
    },
    cardRaffle: {
      tag: '03 · SORTEO OPCIONAL (BABY RIFA)',
      title: 'Sortea un premio entre quienes regalen',
      description:
        'Activa el sorteo en tu panel para que cada regalo confirmado genere 1 Número de la Suerte automático y sortea al ganador en 1 clic.',
      prizeLabel: 'Premio ejemplo: Tarjeta de Regalo de R$ 200',
      prizeHint: '1 regalo confirmado = 1 boleto automático',
      ticketSample: 'N.º #027',
      drawNote: 'Los invitados reciben su número de la suerte en el comprobante por correo.',
    },
    card3: {
      tag: '04 · RECUERDO FAMILIAR',
      title: 'Muro de mensajes cariñosos',
      description:
        'Cada regalo confirmado publica automáticamente el mensaje del invitado en tu muro para guardarlo como recuerdo.',
      author: 'Abuela Cida',
      badge: 'Regalo confirmado',
      quote:
        '¡El corazón de la abuela ya rebosa de alegría! Que venga con mucha salud para iluminar nuestra familia.',
      exportNote: 'Incluye agradecimiento rápido por WhatsApp y descarga completa en PDF.',
    },
  },
  fees: {
    eyebrow: 'Tarifas transparentes',
    title: 'Gratis para crear. Solo pagas cuando recibes.',
    subtitle:
      'Sin mensualidades ni permanencia. La comisión de plataforma es 4,99% + tarifa de Mercado Pago (0,99% en Pix o 3,99% en tarjeta) y tú decides quién la paga.',
    toggleGuest: 'Trasladar al invitado',
    toggleParents: 'Padres asumen la tarifa',
    freeCard: {
      badge: 'Crear y usar la página',
      price: 'R$ 0',
      priceTag: 'Creación gratuita',
      description:
        'Publica tu lista sin pagar nada ni suscripciones. Todas las funciones ya vienen activadas.',
      bullets: [
        'Lista lista y personalizable',
        'Porra Niño o Niña + Sorteo',
        'Muro con exportación en PDF',
      ],
    },
    guestCard: {
      badge: 'Trasladar al invitado',
      recommended: 'Recomendado',
      title: 'Recibe el 100% del valor del regalo',
      description:
        'Las tarifas se suman en el checkout con cálculo exacto. Los padres reciben el valor íntegro del regalo sin descuentos.',
      pixLabel: 'Ejemplo en Pix · Regalo R$ 100,00',
      pixTextBefore: 'Invitado paga',
      pixPaid: 'R$ 106,04',
      pixTextMid: 'y',
      pixReceived: 'tú recibes R$ 100,00 netos',
      cardLabel: 'Ejemplo en Tarjeta · Regalo R$ 100,00',
      cardTextBefore: 'Invitado paga',
      cardPaid: 'R$ 109,35',
      cardTextMid: 'y',
      cardReceived: 'tú recibes R$ 100,00 netos',
    },
    parentsCard: {
      badge: 'Opcional · Padres asumen',
      title: 'Invitado paga el valor publicado',
      description:
        '¿Prefieres absorber las comisiones? El invitado paga exactamente el precio mostrado (ej: R$ 100,00) y el descuento ocurre al liquidar.',
      pixLabel: 'En Pix (4,99% + 0,99% MP)',
      pixPrefix: 'De R$ 100,00,',
      pixNet: 'recibes R$ 94,02 netos',
      cardLabel: 'En Tarjeta (4,99% + 3,99% MP)',
      cardPrefix: 'De R$ 100,00,',
      cardNet: 'recibes R$ 91,02 netos',
    },
    footnote:
      'Puedes cambiar entre trasladar o asumir las comisiones en cualquier momento desde la Configuración de tu panel.',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Resuelve tus dudas',
    contactNote:
      '¿Tienes alguna pregunta antes de comenzar? Escríbenos a suporte@fralda.online.',
    items: [
      {
        q: '¿Los invitados compran pañales físicos o envían el dinero?',
        a: 'Eligen paquetes de pañales y regalos en tu vitrina virtual, y tú recibes el monto correspondiente vía Mercado Pago para comprar la marca y talla exactas conforme crece el bebé.',
      },
      {
        q: '¿Mis invitados necesitan descargar una app o crear cuenta?',
        a: 'No. Solo abren el enlace en WhatsApp desde su celular, eligen el regalo y pagan por Pix o tarjeta desde su banco habitual.',
      },
      {
        q: '¿Cómo recibo el dinero? ¿Debo tener cuenta en Mercado Pago?',
        a: 'Sí. Todos los pagos son procesados oficialmente por Mercado Pago directo a tu cuenta sin que la plataforma retenga tu saldo. Puedes abrir una gratis al configurar.',
      },
      {
        q: '¿Sirve tanto para Revelación de Género como para Baby Shower?',
        a: 'Sí. Puedes activar la Porra Niño o Niña para Revelación o usar solo la vitrina de pañales y el muro si ya conocen el sexo del bebé.',
      },
      {
        q: '¿Cuánto cuesta crear el evento? ¿Hay mensualidades o cargos ocultos?',
        a: 'Crear y mantener tu página es gratis, sin mensualidades ni límite de regalos. Al confirmarse un regalo aplica la comisión de 4,99% más la tarifa de Mercado Pago (0,99% Pix o 3,99% tarjeta), y tú decides quién la paga.',
      },
      {
        q: '¿Puedo hacer sorteo (Baby Rifa) y guardar los mensajes de recuerdo?',
        a: 'Sí. Activando el sorteo opcional en tu panel, cada regalo confirmado genera 1 Número de la Suerte automático. Todos los mensajes se guardan con agradecimiento por WhatsApp y descarga en PDF.',
      },
    ],
  },
  ctaFinal: {
    badge: 'Creación gratuita · Sin mensualidad',
    title: 'Prepara la página de tu baby shower y compártela hoy.',
    subtitle:
      'Personaliza tu lista, activa la porra o el sorteo si lo deseas y cobra con tranquilidad por Mercado Pago.',
    primary: 'Crear página de mi shower',
    secondary: 'Probar demostración',
  },
  footer: {
    tagline: 'Lista de pañales y baby shower online',
    paymentsVia: 'Pagos vía',
    support: 'Soporte',
    terms: 'Términos de Uso',
    privacy: 'Privacidad (LGPD)',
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
