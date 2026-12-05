import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import SeoLandingTemplate from '@/components/SeoLandingTemplate';

const DiaperCalculator = dynamic(() => import('@/components/DiaperCalculator'));

export const metadata: Metadata = {
  title: 'Calculadora de Fraldas: Quantas Pedir no Chá',
  description:
    'Descubra grátis quantas fraldas o bebê usa por tamanho (RN, P, M, G, XG) nos primeiros 3, 6, 9 ou 12 meses e calcule a meta do seu chá de fraldas no Pix.',
  alternates: {
    canonical: '/calculadora-de-fraldas',
  },
  openGraph: {
    title: 'Calculadora de Fraldas: Quantas Pedir no Chá | Fralda Online',
    description:
      'Calcule em 1 toque quantos pacotes de fraldas RN, P, M, G e XG pedir no chá de bebê e transforme a meta em uma lista no Pix.',
    url: '/calculadora-de-fraldas',
    type: 'website',
    locale: 'pt_BR',
  },
};

const SIZE_TABLE_ROWS = [
  {
    size: 'RN (Recém-nascido)',
    weight: 'Até 4 kg',
    avgDuration: '20 a 30 dias',
    perDay: '8 a 10 fraldas/dia',
    packs: '4 pacotes (~200 un.)',
    notes: 'Não exagere no RN: bebês que nascem maiores pulam direto para a P.',
  },
  {
    size: 'P (Pequeno)',
    weight: '3 a 6 kg',
    avgDuration: '1,5 a 2 meses',
    perDay: '7 a 8 fraldas/dia',
    packs: '9 pacotes (~450 un.)',
    notes: 'Tamanho muito usado nos primeiros meses de vida.',
  },
  {
    size: 'M (Médio)',
    weight: '5 a 9,5 kg',
    avgDuration: '3 a 4 meses',
    perDay: '6 a 7 fraldas/dia',
    packs: '13 a 14 pacotes (~650–700 un.)',
    notes: 'É o tamanho campeão de uso: concentre boa parte dos pedidos aqui.',
  },
  {
    size: 'G (Grande)',
    weight: '9 a 12,5 kg',
    avgDuration: '4 a 5 meses',
    perDay: '5 a 6 fraldas/dia',
    packs: '11 a 18 pacotes (~550–900 un.)',
    notes: 'Ideal incluir na lista se você pretende cobrir de 9 meses a 1 ano.',
  },
  {
    size: 'XG (Extra Grande)',
    weight: '12 a 15 kg',
    avgDuration: 'Após 10–12 meses',
    perDay: '4 a 5 fraldas/dia',
    packs: '5+ pacotes (~250+ un.)',
    notes: 'Ótimo para a reta final do primeiro ano até o desfralde.',
  },
] as const;

const FAQ_ITEMS = [
  {
    q: 'Quantas fraldas pedir no chá de fraldas por tamanho?',
    a: 'Para os primeiros 6 meses, uma referência equilibrada é pedir cerca de 4 pacotes RN, 9 pacotes P, 13 pacotes M e 1 pacote G (aproximadamente 1.350 fraldas no total). O tamanho M costuma ser o mais utilizado.',
  },
  {
    q: 'Vale a pena pedir muitas fraldas tamanho RN?',
    a: 'Não é recomendável estocar muitas fraldas RN, pois elas costumam servir apenas nas primeiras 3 ou 4 semanas (e bebês acima de 3,8 kg já podem iniciar direto no tamanho P). Recebendo em Pix, você evita sobras.',
  },
  {
    q: 'Quantos pacotes de fraldas um bebê usa em 1 ano?',
    a: 'Em média, um bebê utiliza cerca de 2.200 a 2.500 fraldas no primeiro ano de vida — o equivalente a aproximadamente 45 a 50 pacotes padrão de 50 unidades.',
  },
  {
    q: 'Como calcular o valor em dinheiro para pedir no chá de fraldas via Pix?',
    a: 'Multiplique a quantidade estimada de pacotes pelo preço médio de R$ 75. Para cobrir 6 meses (27 pacotes), a meta sugerida é de R$ 2.025; para 1 ano (50 pacotes), cerca de R$ 3.750.',
  },
  {
    q: 'Posso transformar esse cálculo direto em uma lista de presentes?',
    a: 'Sim! Ao clicar em "Criar minha lista grátis", sua página no Fralda Online já nasce com os pacotes RN, P, M e G prontos para receber via Pix, permitindo ajustar preços e quantidades quando quiser.',
  },
] as const;

export default function CalculadoraDeFraldasPage() {
  return (
    <SeoLandingTemplate
      path="/calculadora-de-fraldas"
      breadcrumbLabel="Calculadora de Fraldas"
      eyebrow="Planejador gratuito por tamanho"
      h1Prefix="Calculadora de fraldas:"
      h1Highlight="quantas pedir no chá?"
      subtitle="Simule em um toque quantos pacotes de fraldas RN, P, M, G e XG o bebê utiliza nos primeiros 3, 6, 9 ou 12 meses e descubra a meta ideal para o seu chá de fraldas no Pix."
      pills={[
        'Cálculo por tamanho e peso',
        'Estimativa em pacotes e em reais',
        '100% gratuita e sem cadastro',
      ]}
      softwareName="Calculadora de Fraldas Online — Fralda Online"
      softwareDescription="Calculadora gratuita de quantidade de fraldas por tamanho (RN, P, M, G, XG) e meta em reais para chá de bebê."
      softwareFeatures={[
        'Simulação para 3, 6, 9 e 12 meses de uso',
        'Distribuição automática de pacotes por tamanho (RN, P, M, G, XG)',
        'Conversão instantânea para meta de arrecadação via Pix',
      ]}
      stepsEyebrow="Do cálculo para a lista"
      stepsTitle="Como usar a calculadora para montar seu chá em 3 passos"
      steps={[
        {
          step: '01',
          title: 'Escolha quantos meses quer cobrir',
          description:
            'Selecione entre 3, 6, 9 meses ou 1 ano na calculadora acima para ver o total estimado de pacotes e fraldas.',
        },
        {
          step: '02',
          title: 'Ajuste sua vitrine virtual por tamanho',
          description:
            'Ao criar sua página no Fralda Online, distribua os presentes entre tamanhos P, M e G — onde fica a maior demanda.',
        },
        {
          step: '03',
          title: 'Receba no Pix e compre sob demanda',
          description:
            'Em vez de estocar caixas em casa sem saber quando o bebê vai mudar de peso, você compra cada pacote na hora certa.',
        },
      ]}
      featuresEyebrow="Boas práticas de enxoval"
      featuresTitle="Dicas de ouro antes de pedir fraldas aos convidados"
      features={[
        {
          title: 'Concentre os pedidos nos tamanhos P, M e G',
          description:
            'Juntos, P e M respondem pela maior parte dos primeiros 6 meses, enquanto o tamanho G acompanha o bebê por vários meses até o primeiro aniversário.',
        },
        {
          title: 'Cuidado com alergias e vazamentos',
          description:
            'Cada bebê se adapta melhor a uma modelagem diferente. Ter o valor no Pix garante liberdade para testar marcas antes de comprar em volume.',
        },
        {
          title: 'Considere o número de convidados',
          description:
            'Se você vai convidar cerca de 30 pessoas com tíquete médio de R$ 75, uma meta de 6 meses (~R$ 2.025) costuma ser super realista.',
        },
        {
          title: 'Inclua kits de higiene com valor acessível',
          description:
            'Oferecer opções a partir de R$ 35–55 (como lenço umedecido ou pomada) ajuda todo mundo a participar dentro do próprio orçamento.',
        },
      ]}
      faqTitle="Dúvidas sobre quantidade de fraldas por tamanho"
      faqItems={FAQ_ITEMS}
      relatedLinks={[
        {
          href: '/cha-de-fraldas-online',
          title: 'Chá de Fraldas Online',
          description: 'Crie sua lista virtual de fraldas convertida em Pix em 2 minutos.',
        },
        {
          href: '/cha-revelacao-online',
          title: 'Chá Revelação Online',
          description: 'Adicione um bolão divertido de Menino ou Menina ao seu evento.',
        },
        {
          href: '/cha-rifa-online',
          title: 'Chá Rifa Online',
          description: 'Aumente a arrecadação sorteando um prêmio com Números da Sorte.',
        },
        {
          href: '/demo',
          title: 'Ver Página de Exemplo',
          description: 'Veja como a lista de fraldas aparece para seus convidados no celular.',
        },
      ]}
      ctaTitle="Transforme esse cálculo na sua lista de chá de fraldas."
      ctaSubtitle="Crie sua página grátis em 2 minutos e receba cada pacote em dinheiro via Pix."
    >
      {/* CALCULADORA INTERATIVA */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-cream-100 border-t border-warm-border/70">
        <DiaperCalculator hideHeader />
      </section>

      {/* TABELA DE REFERÊNCIA INDEXÁVEL */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 bg-white border-t border-warm-border/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
              Tabela completa de referência
            </span>
            <h2 className="t-h2 mb-2">Quantas fraldas o bebê usa por tamanho e peso</h2>
            <p className="t-body">
              Média considerando pacotes de 50 unidades no primeiro ano de vida do bebê.
            </p>
          </div>

          {/* Cards empilhados para mobile e tablet (sem rolagem horizontal) */}
          <div className="space-y-3 lg:hidden">
            {SIZE_TABLE_ROWS.map((row) => (
              <div
                key={row.size}
                className="rounded-2xl border border-warm-border bg-white p-4 shadow-subtle space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-warm-border/60">
                  <span className="font-serif text-base font-semibold text-charcoal-900">
                    {row.size}
                  </span>
                  <span className="badge bg-terracotta/10 text-terracotta font-semibold">
                    {row.packs}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div className="rounded-xl bg-cream-50 border border-warm-border/60 px-3 py-2">
                    <span className="block text-[11px] font-medium text-charcoal-500">
                      Peso do bebê
                    </span>
                    <span className="block font-semibold text-charcoal-900 mt-0.5">
                      {row.weight}
                    </span>
                  </div>
                  <div className="rounded-xl bg-cream-50 border border-warm-border/60 px-3 py-2">
                    <span className="block text-[11px] font-medium text-charcoal-500">
                      Tempo médio
                    </span>
                    <span className="block font-semibold text-charcoal-900 mt-0.5">
                      {row.avgDuration}
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1 rounded-xl bg-cream-50 border border-warm-border/60 px-3 py-2">
                    <span className="block text-[11px] font-medium text-charcoal-500">
                      Trocas por dia
                    </span>
                    <span className="block font-semibold text-charcoal-900 mt-0.5">
                      {row.perDay}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-charcoal-600 leading-relaxed">{row.notes}</p>
              </div>
            ))}
          </div>

          {/* Tabela completa para desktop */}
          <div className="hidden lg:block rounded-3xl border border-warm-border bg-cream-50/70 shadow-subtle overflow-hidden">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-warm-border bg-cream-100/80">
                  <th className="py-3.5 px-3.5 font-semibold text-charcoal-900">Tamanho</th>
                  <th className="py-3.5 px-3.5 font-semibold text-charcoal-900">Peso do bebê</th>
                  <th className="py-3.5 px-3.5 font-semibold text-charcoal-900">Tempo médio de uso</th>
                  <th className="py-3.5 px-3.5 font-semibold text-charcoal-900">Trocas por dia</th>
                  <th className="py-3.5 px-3.5 font-semibold text-terracotta">Pacotes (1 ano)</th>
                  <th className="py-3.5 px-3.5 font-semibold text-charcoal-700">Observação prática</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border/60">
                {SIZE_TABLE_ROWS.map((row) => (
                  <tr key={row.size} className="bg-white">
                    <td className="py-3.5 px-3.5 font-semibold text-charcoal-900 whitespace-nowrap">
                      {row.size}
                    </td>
                    <td className="py-3.5 px-3.5 text-charcoal-700 whitespace-nowrap">{row.weight}</td>
                    <td className="py-3.5 px-3.5 text-charcoal-700 whitespace-nowrap">{row.avgDuration}</td>
                    <td className="py-3.5 px-3.5 text-charcoal-700 whitespace-nowrap">{row.perDay}</td>
                    <td className="py-3.5 px-3.5 font-semibold text-terracotta whitespace-nowrap">
                      {row.packs}
                    </td>
                    <td className="py-3.5 px-3.5 text-charcoal-600">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </SeoLandingTemplate>
  );
}
