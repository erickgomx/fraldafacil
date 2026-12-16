'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';

/**
 * Barra de navegação principal usando BrandLogo oficial, LanguageSwitcher e ThemeToggle.
 */
export function Navbar() {
  const { locale } = useI18n();
  const nav = landingDict[locale].home.navbar;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navAnchors = [
    { label: nav.anchors.howItWorks, href: '#como-funciona' },
    { label: nav.anchors.whyDigital, href: '#por-que-digital' },
    { label: nav.anchors.realLists, href: '#listas-reais' },
    { label: nav.anchors.pricing, href: '#preco' },
    { label: nav.anchors.faq, href: '#duvidas' },
  ] as const;

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-cream-50/90 backdrop-blur-md border-b border-warm-border/60 animate-hero-nav">
      <div className="max-w-[74rem] mx-auto px-3.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2.5">
        <Link
          href="/"
          className="group shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-terracotta/25"
          aria-label={nav.logoAria}
        >
          <BrandLogo size="sm" showTagline={false} className="sm:hidden" />
          <BrandLogo size="md" className="hidden sm:inline-flex" />
        </Link>

        <nav
          aria-label={nav.navAria}
          className="hidden lg:flex items-center gap-3.5 xl:gap-5"
        >
          {navAnchors.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] xl:text-sm font-medium text-charcoal-600 hover:text-charcoal-900 transition-colors whitespace-nowrap rounded-md py-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-terracotta/25"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Link
            href="/login"
            className="hidden sm:inline-flex text-[13px] xl:text-sm font-medium text-charcoal-700 hover:text-charcoal-900 px-2.5 py-1.5 transition-colors whitespace-nowrap rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-terracotta/25"
          >
            {nav.login}
          </Link>

          <Link
            href="/cadastro"
            className="hidden sm:inline-flex btn btn-sm btn-primary !px-3.5 xl:!px-4 shrink-0"
          >
            <span>{nav.createFree}</span>
            <ArrowRight className="w-4 h-4 text-white/90" aria-hidden="true" />
          </Link>

          <LanguageSwitcher size="sm" />
          <ThemeToggle size="sm" />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? nav.closeMenuAria : nav.openMenuAria}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-warm-border/80 bg-white/80 text-charcoal-700 hover:bg-cream-100 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-terracotta/25"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-warm-border/60 bg-cream-50/95 backdrop-blur-md px-4 pt-3 pb-4 space-y-3 animate-drawer-down"
        >
          <nav aria-label={nav.mobileNavAria} className="flex flex-col space-y-1">
            {navAnchors.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="flex items-center min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium text-charcoal-800 hover:bg-cream-100 hover:text-terracotta transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 border-t border-warm-border/60 grid grid-cols-2 gap-2">
            <Link
              href="/login"
              onClick={closeMobileMenu}
              className="btn btn-sm btn-secondary min-h-[44px]"
            >
              {nav.login}
            </Link>
            <Link
              href="/cadastro"
              onClick={closeMobileMenu}
              className="btn btn-sm btn-primary min-h-[44px]"
            >
              <span>{nav.createFree}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
