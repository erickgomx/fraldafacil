'use client';

import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import MercadoPagoLogo from '@/components/MercadoPagoLogo';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';

const TOOL_HREFS = [
  '/demo',
  '/cha-de-fraldas-online',
  '/cha-revelacao-online',
  '/cha-rifa-online',
  '/calculadora-de-fraldas',
] as const;

export function Footer() {
  const { locale, t } = useI18n();
  const home = landingDict[locale].home;
  const f = home.footer;
  const anchors = home.navbar.anchors;

  const anchorLinks = [
    { label: anchors.howItWorks, href: '#como-funciona' },
    { label: anchors.whyDigital, href: '#por-que-digital' },
    { label: anchors.realLists, href: '#listas-reais' },
    { label: anchors.pricing, href: '#preco' },
    { label: anchors.faq, href: '#duvidas' },
  ] as const;

  return (
    <footer className="bg-cream-100 border-t border-warm-border py-9 sm:py-12 px-4 sm:px-6 text-charcoal-600 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-8 md:gap-10 pb-8 sm:pb-10 border-b border-warm-border/70">
          <div className="col-span-2 md:col-span-4 space-y-3">
            <Link
              href="/"
              className="group inline-flex focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-terracotta/25 rounded-xl"
            >
              <BrandLogo size="md" />
            </Link>
            <p className="text-sm text-charcoal-600 leading-relaxed max-w-xs">
              {f.description}
            </p>
            <div className="pt-2 flex items-center gap-2.5">
              <span className="text-xs text-charcoal-500">{f.paymentsVia}</span>
              <MercadoPagoLogo size="sm" />
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h3 className="text-sm font-semibold text-charcoal-900 mb-3">
              {f.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {anchorLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-terracotta transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <h3 className="text-sm font-semibold text-charcoal-900 mb-3">
              {f.toolsTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TOOL_HREFS.map((href, idx) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:text-terracotta transition-colors"
                  >
                    {f.toolLinks[idx]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <h3 className="text-sm font-semibold text-charcoal-900 mb-3">
              {f.legalTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/termos"
                  className="hover:text-terracotta transition-colors"
                >
                  {f.terms}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidade"
                  className="hover:text-terracotta transition-colors"
                >
                  {f.privacy}
                </Link>
              </li>
              <li>
                <a
                  href="mailto:suporte@fralda.online"
                  className="hover:text-terracotta transition-colors break-all"
                >
                  suporte@fralda.online
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-charcoal-500">
          <p>{t(f.copyright, { year: new Date().getFullYear() })}</p>
          <p>{f.madeWithCare}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
