import Link from 'next/link';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import MercadoPagoLogo from '@/components/MercadoPagoLogo';
import ThemeToggle from '@/components/ThemeToggle';
import FaqAccordion, { type FaqItem } from '@/components/FaqAccordion';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebApplicationSchema,
  safeJsonLdStringify,
} from '@/lib/seo';

export interface SeoStepItem {
  step: string;
  title: string;
  description: string;
}

export interface SeoFeatureItem {
  title: string;
  description: string;
}

export interface SeoRelatedLink {
  href: string;
  title: string;
  description: string;
}

export interface SeoLandingTemplateProps {
  path: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1Prefix: string;
  h1Highlight: string;
  subtitle: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  pills: readonly string[];
  softwareName: string;
  softwareDescription: string;
  softwareFeatures: readonly string[];
  stepsEyebrow: string;
  stepsTitle: string;
  steps: readonly SeoStepItem[];
  featuresEyebrow: string;
  featuresTitle: string;
  features: readonly SeoFeatureItem[];
  faqTitle: string;
  faqItems: readonly FaqItem[];
  relatedLinks: readonly SeoRelatedLink[];
  ctaTitle: string;
  ctaSubtitle: string;
  children?: React.ReactNode;
}

export default function SeoLandingTemplate({
  path,
  breadcrumbLabel,
  eyebrow,
  h1Prefix,
  h1Highlight,
  subtitle,
  primaryCtaLabel = 'Criar meu chá grátis',
  secondaryCtaLabel = 'Ver página de exemplo',
  pills,
  softwareName,
  softwareDescription,
  softwareFeatures,
  stepsEyebrow,
  stepsTitle,
  steps,
  featuresEyebrow,
  featuresTitle,
  features,
  faqTitle,
  faqItems,
  relatedLinks,
  ctaTitle,
  ctaSubtitle,
  children,
}: SeoLandingTemplateProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchema(),
      buildBreadcrumbSchema([
        { name: 'Início', path: '/' },
        { name: breadcrumbLabel, path },
      ]),
      buildWebApplicationSchema({
        path,
        name: softwareName,
        description: softwareDescription,
        featureList: softwareFeatures,
      }),
      buildFaqSchema(faqItems, path),
    ],
  };

  return (
    <div className="min-h-screen bg-cream-50 text-charcoal-900 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(jsonLd) }}
      />

      <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-warm-border/60">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
          <Link href="/" className="group shrink-0">
            <BrandLogo size="sm" showTagline={false} className="sm:hidden" />
            <BrandLogo size="md" className="hidden sm:inline-flex" />
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3 shrink-0" aria-label="Navegação principal">
            <Link
              href="/demo"
              className="hidden md:inline-flex text-sm font-medium text-charcoal-600 hover:text-charcoal-900 px-2.5 py-2 transition whitespace-nowrap"
            >
              Ver Exemplo
            </Link>
            <Link
              href="/login"
              className="hidden sm:inline-flex text-sm font-medium text-charcoal-700 hover:text-charcoal-900 px-3 py-1.5 transition whitespace-nowrap"
            >
              Entrar
            </Link>
            <Link href="/cadastro" className="btn btn-sm btn-primary shrink-0">
              <span>Criar meu Chá</span>
              <ArrowRight className="w-4 h-4 text-white/90" aria-hidden="true" />
            </Link>
            <ThemeToggle size="sm" />
          </nav>
        </div>
      </header>

      <main>
        {/* HERO + BREADCRUMB */}
        <section className="pt-8 sm:pt-14 pb-14 sm:pb-20 px-4 sm:px-6 bg-cream-50">
          <div className="max-w-4xl mx-auto text-center">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 text-xs text-charcoal-500 mb-5"
            >
              <Link href="/" className="hover:text-terracotta transition-colors">
                Início
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-charcoal-400" aria-hidden="true" />
              <span className="font-medium text-charcoal-800">{breadcrumbLabel}</span>
            </nav>

            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-3">
              {eyebrow}
            </span>

            <h1 className="t-display mb-5">
              {h1Prefix}{' '}
              <span className="italic text-terracotta">{h1Highlight}</span>
            </h1>

            <p className="t-lead max-w-2xl mx-auto mb-8">{subtitle}</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Link href="/cadastro" className="w-full sm:w-auto btn btn-lg btn-primary group">
                <span>{primaryCtaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-charcoal-700 hover:text-terracotta transition group"
              >
                <span>{secondaryCtaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
              {pills.map((pill) => (
                <div
                  key={pill}
                  className="flex items-center gap-2 text-xs sm:text-sm text-charcoal-600"
                >
                  <span className="w-5 h-5 rounded-full bg-sage-light text-sage flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <span>{pill}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLOT ESPECÍFICO DA PÁGINA (CALCULADORA, COMPARATIVO OU SHOWCASE) */}
        {children}

        {/* COMO FUNCIONA EM 3 PASSOS */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-cream-100 border-y border-warm-border/70">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
                {stepsEyebrow}
              </span>
              <h2 className="t-h2">{stepsTitle}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((item, idx) => (
                <div
                  key={item.step}
                  className="pt-5 border-t-2 border-warm-border flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="font-serif text-3xl font-semibold text-terracotta tabular-nums block mb-3">
                      {item.step}
                    </span>
                    <h3 className="t-h3 mb-1.5">{item.title}</h3>
                    <p className="t-body">{item.description}</p>
                  </div>
                  {idx === 2 && (
                    <div className="pt-1">
                      <MercadoPagoLogo size="xs" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS DA MODALIDADE */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-cream-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
                {featuresEyebrow}
              </span>
              <h2 className="t-h2">{featuresTitle}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feat) => (
                <article
                  key={feat.title}
                  className="rounded-3xl bg-white border border-warm-border shadow-subtle p-6 sm:p-7"
                >
                  <h3 className="t-h3 mb-2">{feat.title}</h3>
                  <p className="t-body">{feat.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PERGUNTAS FREQUENTES */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-cream-100 border-t border-warm-border/70">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
                Dúvidas comuns
              </span>
              <h2 className="t-h2">{faqTitle}</h2>
            </div>

            <FaqAccordion items={faqItems} />
          </div>
        </section>

        {/* LINKS INTERNOS DO CLUSTER */}
        <section className="py-14 sm:py-16 px-4 sm:px-6 bg-cream-50 border-t border-warm-border/60">
          <div className="max-w-5xl mx-auto">
            <h2 className="t-h3 text-center mb-8">
              Explore outras formas de organizar seu chá no Fralda Online
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl bg-white border border-warm-border/80 p-5 hover:border-terracotta/50 hover:shadow-subtle transition group flex flex-col justify-between gap-3"
                >
                  <div>
                    <h3 className="font-serif font-semibold text-base text-charcoal-900 group-hover:text-terracotta transition-colors mb-1">
                      {link.title}
                    </h3>
                    <p className="text-xs text-charcoal-600 leading-relaxed">{link.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta">
                    Acessar <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 bg-cream-50">
          <div className="max-w-4xl mx-auto rounded-3xl bg-charcoal-900 border border-warm-border/20 text-white p-8 sm:p-12 text-center shadow-card">
            <span className="font-hand text-2xl sm:text-3xl text-[#F49D8B] font-semibold block mb-2">
              leva só 2 minutinhos
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] tracking-[-0.02em] text-white max-w-xl mx-auto mb-3">
              {ctaTitle}
            </h2>
            <p className="text-base text-stone-300 max-w-lg mx-auto mb-7">{ctaSubtitle}</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Link href="/cadastro" className="w-full sm:w-auto btn btn-lg btn-primary group">
                <span>{primaryCtaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-stone-200 hover:text-white transition group"
              >
                <span>Ver demonstração ao vivo</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-10 px-6 bg-cream-100 border-t border-warm-border text-xs text-charcoal-600 font-sans">
        <div className="max-w-6xl mx-auto space-y-5">
          <nav
            aria-label="Páginas principais"
            className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 pb-4 border-b border-warm-border/60"
          >
            <Link href="/" className="font-medium text-charcoal-700 hover:text-terracotta transition-colors">
              Página Inicial
            </Link>
            <Link
              href="/cha-de-fraldas-online"
              className="font-medium text-charcoal-700 hover:text-terracotta transition-colors"
            >
              Chá de Fraldas Online
            </Link>
            <Link
              href="/cha-revelacao-online"
              className="font-medium text-charcoal-700 hover:text-terracotta transition-colors"
            >
              Chá Revelação Online
            </Link>
            <Link
              href="/cha-rifa-online"
              className="font-medium text-charcoal-700 hover:text-terracotta transition-colors"
            >
              Chá Rifa Online
            </Link>
            <Link
              href="/calculadora-de-fraldas"
              className="font-medium text-charcoal-700 hover:text-terracotta transition-colors"
            >
              Calculadora de Fraldas
            </Link>
            <Link href="/demo" className="font-medium text-charcoal-700 hover:text-terracotta transition-colors">
              Demonstração
            </Link>
          </nav>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-2">
              <span className="font-serif font-semibold text-sm tracking-[-0.02em] text-charcoal-900">
                Fralda <span className="text-terracotta">Online</span>
              </span>
              <span className="text-charcoal-400 hidden sm:inline" aria-hidden="true">·</span>
              <span>Chá de fraldas e revelação online</span>
              <span className="text-charcoal-400 hidden sm:inline" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-2">
                <span>Pagamentos via</span>
                <MercadoPagoLogo size="xs" />
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
              <a href="mailto:suporte@fralda.online" className="hover:text-charcoal-900 transition-colors">
                Suporte
              </a>
              <span className="text-charcoal-400" aria-hidden="true">·</span>
              <Link href="/termos" className="hover:text-charcoal-900 transition-colors">
                Termos
              </Link>
              <span className="text-charcoal-400" aria-hidden="true">·</span>
              <Link href="/privacidade" className="hover:text-charcoal-900 transition-colors">
                Privacidade
              </Link>
              <span className="text-charcoal-400" aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
