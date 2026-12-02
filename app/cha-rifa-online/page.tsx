import type { Metadata } from 'next';
import SeoLandingTemplate from '@/components/SeoLandingTemplate';

export const metadata: Metadata = {
  title: 'Chá Rifa Online com Sorteio Automático e Pix',
  description:
    'Faça seu chá rifa online grátis com geração automática de Números da Sorte por presente confirmado, pagamento no Pix e sorteador integrado no painel.',
  alternates: {
    canonical: '/cha-rifa-online',
  },
  openGraph: {
    title: 'Chá Rifa Online com Sorteio Automático e Pix | Fralda Online',
    description:
      'Organize seu chá rifa virtual sem planilhas: cada presente no Pix gera automaticamente um Número da Sorte para você sortear.',
    url: '/cha-rifa-online',
    type: 'website',
    locale: 'pt_BR',
  },
};

const FAQ_ITEMS = [
  {
    q: 'Como funciona o chá rifa online no Fralda Online?',
    a: 'Você ativa o sorteio opcional no painel e define o prêmio (por exemplo, um Pix de R$ 200 ou vale-presente). Cada vez que um convidado envia um pacote da lista via Pix ou cartão, o sistema gera automaticamente um Número da Sorte exclusivo para ele.',
  },
  {
    q: 'Preciso anotar números manualmente em planilha ou caderno?',
    a: 'Não! A atribuição do Número da Sorte é 100% automática após a confirmação do pagamento no Mercado Pago, evitando números repetidos, esquecimentos ou confusão no WhatsApp.',
  },
  {
    q: 'Como realizo o sorteio do ganhador?',
    a: 'No seu painel de organizador, há um sorteador integrado que sorteia de forma transparente entre os números confirmados e exibe na hora o nome e o número do convidado vencedor.',
  },
  {
    q: 'Quais prêmios funcionam melhor em um chá rifa virtual?',
    a: 'Os prêmios que mais geram adesão à distância são transferência via Pix (ex: R$ 150 a R$ 300), vale-compras de lojas conhecidas, cestas de chocolate/café ou kits gourmet entregues por aplicativo.',
  },
  {
    q: 'Posso usar o chá rifa junto com o chá de fraldas ou chá revelação?',
    a: 'Sim. O sorteio funciona integrado à sua vitrine de fraldas no Pix e pode ser combinado com o Bolão Menino ou Menina na mesma página.',
  },
] as const;

export default function ChaRifaOnlinePage() {
  return (
    <SeoLandingTemplate
      path="/cha-rifa-online"
      breadcrumbLabel="Chá Rifa Online"
      eyebrow="Sorteio Automático + Pix"
      h1Prefix="Chá rifa online"
      h1Highlight="sem planilhas manuais."
      subtitle="Chega de ficar controlando cartelas no WhatsApp e cobrando comprovante por foto. No Fralda Online, cada presente pago via Pix gera automaticamente um Número da Sorte e você sorteia o ganhador direto no painel."
      pills={[
        'Número da Sorte automático por presente',
        'Sorteador embutido no painel',
        'Sem controle manual de cartela',
      ]}
      softwareName="Fralda Online — Chá Rifa Online"
      softwareDescription="Site para fazer chá rifa online com geração automática de números da sorte, recebimento via Pix e sorteador integrado."
      softwareFeatures={[
        'Geração automática de Número da Sorte após pagamento confirmado',
        'Sorteador transparente integrado no painel dos pais',
        'Integração direta com Pix e cartão via Mercado Pago',
        'Compatível com listas de fraldas e bolão de chá revelação',
      ]}
      stepsEyebrow="Simples e transparente"
      stepsTitle="Como fazer um chá rifa virtual em 3 passos"
      steps={[
        {
          step: '01',
          title: 'Ative o sorteio e defina o prêmio',
          description:
            'No cadastro ou no painel, ative o modo de sorteio e informe qual prêmio os participantes concorrem (ex: Pix de R$ 200).',
        },
        {
          step: '02',
          title: 'Convidados escolhem e ganham números',
          description:
            'Ao enviar um pacote de fraldas via Pix, o participante recebe seu Número da Sorte exclusivo automaticamente na tela e no comprovante.',
        },
        {
          step: '03',
          title: 'Realize o sorteio em 1 clique',
          description:
            'Quando encerrar a campanha, clique em sortear no painel (pode gravar a tela para os stories!) e anuncie o número vencedor.',
        },
      ]}
      featuresEyebrow="Por que automatizar"
      featuresTitle="Vantagens do chá rifa digital sobre a cartela tradicional"
      features={[
        {
          title: 'Zero risco de erro ou número duplicado',
          description:
            'Cada Número da Sorte só é liberado depois que o Mercado Pago confirma o Pix, eliminando reservas não pagas e confusão na lista.',
        },
        {
          title: 'Mais adesão entre amigos e colegas de trabalho',
          description:
            'A mecânica de sorteio incentiva até conhecidos mais distantes a participarem enviando pacotes menores em busca do prêmio.',
        },
        {
          title: 'Você não precisa comprar ou entregar fraldas',
          description:
            'O prêmio digital (como Pix ou vale-presente) e os presentes convertidos em dinheiro funcionam em qualquer cidade do Brasil.',
        },
        {
          title: 'Histórico completo para gravar e postar',
          description:
            'Todos os participantes confirmados ficam registrados com nome e número para você compartilhar o resultado com total transparência.',
        },
      ]}
      faqTitle="Perguntas frequentes sobre chá rifa online"
      faqItems={FAQ_ITEMS}
      relatedLinks={[
        {
          href: '/cha-de-fraldas-online',
          title: 'Chá de Fraldas Online',
          description: 'Monte sua vitrine de pacotes de fraldas convertida em Pix.',
        },
        {
          href: '/cha-revelacao-online',
          title: 'Chá Revelação Online',
          description: 'Combine o sorteio com o bolão interativo Menino ou Menina.',
        },
        {
          href: '/calculadora-de-fraldas',
          title: 'Calculadora de Fraldas',
          description: 'Estime a meta ideal de arrecadação para o seu chá rifa.',
        },
        {
          href: '/demo',
          title: 'Simular Sorteio Agora',
          description: 'Clique em "Simular Sorteio" na página de demo e veja como aparece.',
        },
      ]}
      ctaTitle="Lance seu chá rifa online em 2 minutos."
      ctaSubtitle="Automatize os números da sorte, receba via Pix e faça o sorteio direto pelo painel."
    >
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-white border-t border-warm-border/60">
        <div className="max-w-3xl mx-auto rounded-3xl bg-cream-50 border border-dashed border-terracotta/50 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block">
              Exemplo de bilhete automático
            </span>
            <h2 className="t-h3">Cada presente gera um número único na hora</h2>
            <p className="text-sm text-charcoal-600">
              Prêmio exemplo: Vale-Presente R$ 200 · Confirmado automaticamente após o Pix.
            </p>
          </div>
          <div className="px-5 py-3 rounded-2xl bg-terracotta text-white font-serif font-bold text-xl tabular-nums shrink-0 shadow-subtle">
            Nº #027
          </div>
        </div>
      </section>
    </SeoLandingTemplate>
  );
}
