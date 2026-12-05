import type { Metadata } from 'next';
import Link from 'next/link';
import SeoLandingTemplate from '@/components/SeoLandingTemplate';
import { Check, X } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Site de Chá de Fraldas Online com Lista no Pix',
  description:
    'Crie grátis seu site de chá de fraldas online em 2 minutos. Lista virtual de fraldas RN a XG convertida em dinheiro via Pix direto no Mercado Pago.',
  alternates: {
    canonical: '/cha-de-fraldas-online',
  },
  openGraph: {
    title: 'Site de Chá de Fraldas Online com Lista no Pix | Fralda Online',
    description:
      'Crie grátis seu site de chá de fraldas online em 2 minutos. Receba os presentes em dinheiro via Pix direto no Mercado Pago.',
    url: '/cha-de-fraldas-online',
    type: 'website',
    locale: 'pt_BR',
  },
};

const FAQ_ITEMS = [
  {
    q: 'Como funciona um site de chá de fraldas online via Pix?',
    a: 'Você cria sua página grátis em 2 minutos com uma vitrine pronta de pacotes de fraldas (RN, P, M, G, XG e kits). Os convidados escolhem o presente pelo link no WhatsApp, pagam via Pix ou cartão e o dinheiro cai direto na sua conta Mercado Pago.',
  },
  {
    q: 'Como pedir dinheiro ou Pix no chá de fraldas sem parecer indelicado?',
    a: 'Ao usar uma lista virtual de fraldas, o convidado escolhe pacotes simbólicos (como "Pacote Fraldas M" ou "Kit Banho") em vez de ver apenas uma chave Pix solta. Isso torna o presente afetivo, divertido e evita constrangimentos.',
  },
  {
    q: 'Os convidados precisam instalar aplicativo ou fazer cadastro?',
    a: 'Não. A página abre instantaneamente no navegador do celular (inclusive dentro do WhatsApp). O convidado escolhe o pacote, deixa um recado no mural e paga no aplicativo do próprio banco em segundos.',
  },
  {
    q: 'É seguro receber os presentes pelo Fralda Online?',
    a: 'Sim. Todos os pagamentos são processados diretamente pela infraestrutura do Mercado Pago para a conta conectada dos pais, com confirmação automática em tempo real e proteção contra fraudes.',
  },
  {
    q: 'Quanto custa criar a lista de chá de fraldas online?',
    a: 'Criar, personalizar e compartilhar o link do seu chá é 100% gratuito e sem mensalidade. A tarifa (4,99% da plataforma + taxa do Mercado Pago de 0,99% no Pix ou 3,99% no cartão) só incide sobre presentes confirmados, e você decide se repassa ao convidado ou assume.',
  },
] as const;

const COMPARISON_ROWS = [
  {
    aspect: 'Espaço e estoque em casa',
    traditional: 'Pilhas de pacotes que podem sobrar no tamanho errado',
    online: 'Dinheiro no Pix para comprar a marca e o tamanho certos quando precisar',
  },
  {
    aspect: 'Convidados de outras cidades',
    traditional: 'Dificuldade de entrega e custo alto de frete',
    online: 'Qualquer familiar participa pelo WhatsApp em menos de 1 minuto',
  },
  {
    aspect: 'Controle e agradecimentos',
    traditional: 'Cartões de papel perdidos e planilhas manuais',
    online: 'Painel em tempo real com lista de quem presenteou e mural de recados em PDF',
  },
  {
    aspect: 'Interatividade do evento',
    traditional: 'Apenas entrega presencial dos pacotes',
    online: 'Inclui Bolão Menino ou Menina e Chá Rifa com Número da Sorte opcional',
  },
] as const;

export default function ChaDeFraldasOnlinePage() {
  return (
    <SeoLandingTemplate
      path="/cha-de-fraldas-online"
      breadcrumbLabel="Chá de Fraldas Online"
      eyebrow="Lista de Chá de Fraldas no Pix"
      h1Prefix="Site de chá de fraldas online"
      h1Highlight="com lista no Pix."
      subtitle="Monte sua vitrine virtual de fraldas em 2 minutos, envie o link no WhatsApp da família e receba o valor dos presentes direto na sua conta Mercado Pago — sem estoque parado e sem perder tamanho."
      pills={[
        'Grátis para criar e publicar',
        'Vitrine pronta de fraldas RN a XG',
        'Pix direto na sua conta',
      ]}
      softwareName="Fralda Online — Lista de Chá de Fraldas"
      softwareDescription="Plataforma para criar site de chá de fraldas online com lista virtual convertida em dinheiro via Pix e cartão."
      softwareFeatures={[
        'Lista de pacotes de fraldas personalizável (RN, P, M, G, XG)',
        'Recebimento automático via Pix e cartão pelo Mercado Pago',
        'Mural de recados da família com exportação em PDF',
        'Opção de repassar ou assumir a taxa de transação',
      ]}
      stepsEyebrow="Passo a passo"
      stepsTitle="Como fazer seu chá de fraldas virtual em 3 passos"
      steps={[
        {
          step: '01',
          title: 'Personalize sua lista de fraldas',
          description:
            'Cadastre o nome dos pais, a foto de capa e ajuste os valores dos pacotes de fraldas RN, P, M, G ou kits especiais.',
        },
        {
          step: '02',
          title: 'Compartilhe o link no WhatsApp',
          description:
            'Envie sua URL exclusiva (ex: fralda.online/seu-bebe) nos grupos da família. Tudo abre rápido no celular, sem app.',
        },
        {
          step: '03',
          title: 'Receba via Pix no Mercado Pago',
          description:
            'A cada presente confirmado, você recebe uma notificação e o saldo entra na sua conta para comprar fraldas no melhor momento.',
        },
      ]}
      featuresEyebrow="Vantagens reais"
      featuresTitle="Por que os pais escolhem o chá de fraldas online via Pix"
      features={[
        {
          title: 'Zero desperdício de tamanhos e marcas',
          description:
            'Bebês crescem rápido e muitos têm sensibilidade a certas marcas. Recebendo em dinheiro no Pix, você compra exatamente o pacote ideal em cada fase.',
        },
        {
          title: 'Transparência total nas taxas',
          description:
            'Sem mensalidade nem valor mínimo para sacar. Você escolhe no painel se a tarifa (4,99% + taxa do Mercado Pago) é repassada ao convidado ou descontada do presente.',
        },
        {
          title: 'Funciona para eventos presenciais ou à distância',
          description:
            'Mesmo que você faça uma reunião em casa, o link permite que tios, avós e amigos que moram longe participem com o mesmo carinho.',
        },
        {
          title: 'Mural de recordações salvo em PDF',
          description:
            'Cada convidado pode deixar uma mensagem especial junto com o presente. Depois do chá, você baixa tudo organizado para guardar de lembrança.',
        },
      ]}
      faqTitle="Dúvidas sobre site de chá de fraldas online"
      faqItems={FAQ_ITEMS}
      relatedLinks={[
        {
          href: '/cha-revelacao-online',
          title: 'Chá Revelação Online',
          description: 'Ative o bolão ao vivo Menino ou Menina com placar em tempo real.',
        },
        {
          href: '/cha-rifa-online',
          title: 'Chá Rifa Online',
          description: 'Gere Números da Sorte automáticos para sortear prêmios entre os participantes.',
        },
        {
          href: '/calculadora-de-fraldas',
          title: 'Calculadora de Fraldas',
          description: 'Descubra quantos pacotes pedir por tamanho antes de montar sua meta.',
        },
        {
          href: '/demo',
          title: 'Demonstração ao Vivo',
          description: 'Navegue pela página de exemplo exata que seus convidados vão abrir.',
        },
      ]}
      ctaTitle="Sua lista de chá de fraldas pronta em 2 minutos."
      ctaSubtitle="Crie grátis agora, personalize seus presentes e compartilhe no WhatsApp hoje mesmo."
    >
      <section className="py-14 sm:py-16 px-4 sm:px-6 bg-white border-t border-warm-border/60">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
              Comparativo prático
            </span>
            <h2 className="t-h2 mb-2">Chá de fraldas físico vs. Lista online no Pix</h2>
            <p className="t-body">
              Veja por que cada vez mais famílias substituem ou complementam o chá tradicional pela lista virtual.
            </p>
          </div>

          {/* Cards empilhados para mobile (sem rolagem horizontal) */}
          <div className="space-y-3 md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.aspect}
                className="rounded-2xl border border-warm-border bg-white p-4 shadow-subtle space-y-2.5"
              >
                <h3 className="font-serif text-base font-semibold text-charcoal-900">
                  {row.aspect}
                </h3>

                <div className="rounded-xl bg-cream-50 border border-warm-border/60 px-3 py-2.5 text-xs text-charcoal-600">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500 mb-1">
                    Fraldas físicas
                  </span>
                  <span className="inline-flex items-start gap-2">
                    <X className="w-4 h-4 text-charcoal-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{row.traditional}</span>
                  </span>
                </div>

                <div className="rounded-xl bg-sage-light/80 border border-sage/25 px-3 py-2.5 text-xs text-charcoal-800 font-medium">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-terracotta mb-1">
                    Fralda Online (Pix)
                  </span>
                  <span className="inline-flex items-start gap-2">
                    <Check className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{row.online}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Tabela comparativa para tablet e desktop */}
          <div className="hidden md:block rounded-3xl border border-warm-border bg-cream-50/70 shadow-subtle overflow-hidden">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-warm-border bg-cream-100/80">
                  <th className="py-4 px-5 font-semibold text-charcoal-900">Critério</th>
                  <th className="py-4 px-5 font-semibold text-charcoal-600">Fraldas físicas</th>
                  <th className="py-4 px-5 font-semibold text-terracotta">Fralda Online (Pix)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border/60">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect} className="bg-white">
                    <td className="py-4 px-5 font-semibold text-charcoal-900 align-top">
                      {row.aspect}
                    </td>
                    <td className="py-4 px-5 text-charcoal-600 align-top">
                      <span className="inline-flex items-start gap-2">
                        <X className="w-4 h-4 text-charcoal-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{row.traditional}</span>
                      </span>
                    </td>
                    <td className="py-4 px-5 text-charcoal-800 font-medium align-top">
                      <span className="inline-flex items-start gap-2">
                        <Check className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{row.online}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/calculadora-de-fraldas"
              className="text-sm font-semibold text-terracotta hover:underline"
            >
              Não sabe quanto pedir? Use nossa calculadora gratuita de fraldas por tamanho →
            </Link>
          </div>
        </div>
      </section>
    </SeoLandingTemplate>
  );
}
