import type { Metadata } from 'next';
import SeoLandingTemplate from '@/components/SeoLandingTemplate';

export const metadata: Metadata = {
  title: 'Chá Revelação Online com Bolão e Lista no Pix',
  description:
    'Crie seu site de chá revelação online grátis. Bolão interativo Menino ou Menina em tempo real, lista de presentes via Pix e mural de recados para a família.',
  alternates: {
    canonical: '/cha-revelacao-online',
  },
  openGraph: {
    title: 'Chá Revelação Online com Bolão e Lista no Pix | Fralda Online',
    description:
      'Envolva toda a família com bolão Menino ou Menina ao vivo, revelação interativa e presentes direto no Pix.',
    url: '/cha-revelacao-online',
    type: 'website',
    locale: 'pt_BR',
  },
};

const FAQ_ITEMS = [
  {
    q: 'Como funciona o bolão no site de chá revelação online?',
    a: 'Ao acessar o link da sua página, cada convidado escolhe se acha que é Menino ou Menina. O placar percentual atualiza em tempo real, criando torcida e engajamento antes do grande momento.',
  },
  {
    q: 'Posso usar a página apenas no dia da revelação ou semanas antes?',
    a: 'O ideal é compartilhar o link de 2 a 4 semanas antes da revelação. Assim os convidados votam no bolão, enviam presentes de fraldas via Pix e deixam recados com seus palpites.',
  },
  {
    q: 'Como acontece a revelação dentro do Fralda Online?',
    a: 'No seu painel de organizador, basta um clique para anunciar se é Menino ou Menina. A página pública ganha o tema revelado com o nome escolhido e celebração interativa para quem acessar o link.',
  },
  {
    q: 'Dá para combinar chá revelação e chá de fraldas na mesma página?',
    a: 'Sim! A plataforma une o Bolão de Revelação, a vitrine de fraldas no Pix, o mural de recados e até o sorteio opcional (Chá Rifa) em um único link prático para o WhatsApp.',
  },
  {
    q: 'Os convidados pagam alguma coisa para votar no bolão?',
    a: 'Votar no bolão é totalmente gratuito. Além disso, quem envia um presente pela vitrine também pode registrar seu palpite junto ao recado de carinho.',
  },
] as const;

export default function ChaRevelacaoOnlinePage() {
  return (
    <SeoLandingTemplate
      path="/cha-revelacao-online"
      breadcrumbLabel="Chá Revelação Online"
      eyebrow="Bolão Menino ou Menina + Pix"
      h1Prefix="Chá revelação online"
      h1Highlight="com bolão ao vivo."
      subtitle="Transforme a espera em uma torcida inesquecível. Crie sua página personalizada com votação Menino ou Menina em tempo real, lista de fraldas no Pix e revelação interativa para compartilhar no WhatsApp."
      pills={[
        'Bolão interativo em tempo real',
        'Revelação com nomes personalizados',
        'Presentes convertidos em Pix',
      ]}
      softwareName="Fralda Online — Chá Revelação Online"
      softwareDescription="Site para chá revelação online com bolão interativo Menino ou Menina, lista de fraldas via Pix e mural de palpites."
      softwareFeatures={[
        'Placar ao vivo de votos Menino vs Menina',
        'Botão de revelação com tema personalizado e nomes do bebê',
        'Lista de fraldas e mimos convertida em dinheiro via Pix',
        'Mural de palpites e recados exportável em PDF',
      ]}
      stepsEyebrow="Experiência completa"
      stepsTitle="Como organizar seu chá revelação online em 3 passos"
      steps={[
        {
          step: '01',
          title: 'Configure os dois nomes possíveis',
          description:
            'Cadastre o nome de menino e o nome de menina (ou deixe em aberto) e publique a página em menos de 2 minutos.',
        },
        {
          step: '02',
          title: 'Abra a votação no grupo da família',
          description:
            'Compartilhe o link no WhatsApp. Familiares votam no time Menino ou Menina, enviam fraldas via Pix e deixam palpites no mural.',
        },
        {
          step: '03',
          title: 'Revele o sexo do bebê com um clique',
          description:
            'No dia do chá (ou durante a live), acione a revelação no painel para atualizar o placar final, celebrar com confetes e agradecer a todos.',
        },
      ]}
      featuresEyebrow="Para emocionar à distância"
      featuresTitle="Tudo o que torna seu site de chá revelação especial"
      features={[
        {
          title: 'Placar visual em tempo real',
          description:
            'Acompanhe a porcentagem de votos entre Time Menino e Time Menina diretamente na página pública, alimentando a curiosidade até o dia do anúncio.',
        },
        {
          title: 'Palpite vinculado ao presente e ao recado',
          description:
            'No mural de recados, você vê exatamente quem acertou o palpite — ótimo para fazer brincadeiras ou homenagear quem apostou certo.',
        },
        {
          title: 'Perfeito para quem tem família longe',
          description:
            'Avós, padrinhos e amigos de outros estados ou países participam da mesma torcida sem precisar de aplicativo nem cadastro.',
        },
        {
          title: 'Arrecadação de enxoval via Pix',
          description:
            'Antes mesmo de saber as cores do quartinho, você já começa a montar o fundo de fraldas direto na sua conta Mercado Pago.',
        },
      ]}
      faqTitle="Perguntas frequentes sobre chá revelação online"
      faqItems={FAQ_ITEMS}
      relatedLinks={[
        {
          href: '/cha-de-fraldas-online',
          title: 'Chá de Fraldas Online',
          description: 'Veja como funciona a vitrine de fraldas convertida em Pix.',
        },
        {
          href: '/cha-rifa-online',
          title: 'Chá Rifa Online',
          description: 'Premie quem acertar ou participar usando Números da Sorte automáticos.',
        },
        {
          href: '/calculadora-de-fraldas',
          title: 'Calculadora de Fraldas',
          description: 'Calcule quantos pacotes o bebê usa nos primeiros meses.',
        },
        {
          href: '/demo',
          title: 'Simulador de Revelação',
          description: 'Teste agora os botões "Revelar: Menino" e "Revelar: Menina" na demo.',
        },
      ]}
      ctaTitle="Pronto para abrir o bolão do seu bebê?"
      ctaSubtitle="Crie sua página de chá revelação grátis em 2 minutos e veja a família torcer junto."
    >
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-white border-t border-warm-border/60">
        <div className="max-w-3xl mx-auto rounded-3xl bg-cream-50 border border-warm-border p-6 sm:p-8 shadow-subtle">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block">
                Prévia do Bolão Interativo
              </span>
              <h2 className="t-h3 mt-1">A família escolhe o time direto pelo celular</h2>
            </div>
            <span className="badge bg-terracotta/10 text-terracotta self-start sm:self-center">
              Atualiza ao vivo
            </span>
          </div>

          <div className="rounded-2xl bg-white border border-warm-border/80 p-5 space-y-3">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-dusty-blue">Time Menino · 58%</span>
              <span className="text-dusty-rose">42% · Time Menina</span>
            </div>
            <div className="h-3.5 rounded-full overflow-hidden flex bg-cream-200">
              <div className="w-[58%] bg-dusty-blue" />
              <div className="w-[42%] bg-dusty-rose" />
            </div>
            <p className="text-xs text-charcoal-600 pt-1">
              Dica: na página de demonstração você pode simular o momento exato da revelação com um clique.
            </p>
          </div>
        </div>
      </section>
    </SeoLandingTemplate>
  );
}
