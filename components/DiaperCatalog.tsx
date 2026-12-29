'use client';

import { forwardRef, useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, type Variants } from 'framer-motion';
import { ArrowUpRight, Heart, ShoppingBag, Plus, Minus } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { eventDict } from '@/lib/i18n/dictionaries/event';
import { localizeGiftContent } from '@/lib/default-gifts';
import { DEFAULT_GIFT_IMAGE_URL, resolveGiftImageUrl } from '@/lib/gift-gallery';

export interface GiftItemData {
  id: string;
  title: string;
  description?: string | null;
  price: number;
  imageUrl: string;
  category: string;
  active: boolean;
}

export interface CartItemData {
  giftItemId: string;
  title: string;
  price: number;
  quantity: number;
}

interface DiaperCatalogProps {
  items: GiftItemData[];
  onSelectGift: (gift: GiftItemData | null) => void;
  mostPopularGiftId?: string | null;
  cartItems?: CartItemData[];
  onAddToCart?: (gift: GiftItemData) => void;
  onUpdateCartQty?: (giftItemId: string, delta: number) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const headerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: EASE, delay: Math.min(i, 8) * 0.06 },
  }),
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.25, ease: EASE } },
};

const FEATURED_KEY = '__custom-value__';

function getFeaturedIndex(count: number) {
  const totalCells = count + 1;
  const rows = Math.ceil(totalCells / 3);
  const middleRow = Math.floor((rows - 1) / 2);
  return Math.min(middleRow * 3 + 1, count);
}

export default function DiaperCatalog({
  items,
  onSelectGift,
  mostPopularGiftId = null,
  cartItems = [],
  onAddToCart,
  onUpdateCartQty,
}: DiaperCatalogProps) {
  const { locale, formatCurrency } = useI18n();
  const dict = eventDict[locale].catalog;
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');

  const categories = [
    { id: 'todos', label: dict.categories.todos },
    { id: 'fraldas', label: dict.categories.fraldas },
    { id: 'higiene', label: dict.categories.higiene },
    { id: 'brincadeiras', label: dict.categories.brincadeiras },
  ];

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        if (!item.active) return false;
        if (selectedCategory === 'todos') return true;
        return item.category === selectedCategory;
      }),
    [items, selectedCategory]
  );

  const gridEntries = useMemo(() => {
    const entries: Array<{ type: 'gift'; item: GiftItemData } | { type: 'featured' }> =
      filteredItems.map((item) => ({ type: 'gift' as const, item }));
    entries.splice(getFeaturedIndex(filteredItems.length), 0, { type: 'featured' });
    return entries;
  }, [filteredItems]);

  return (
    <section className="relative my-20 max-w-5xl mx-auto px-6">
      <motion.div
        variants={headerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="text-center mb-10"
      >
        <motion.span
          variants={fadeUp}
          className="t-hand block mb-1.5"
        >
          {dict.eyebrow}
        </motion.span>
        <motion.h2
          variants={fadeUp}
          className="t-h2"
        >
          {dict.titlePrefix} <span className="italic">{dict.titleHighlight}</span>
        </motion.h2>
        <motion.div
          variants={fadeUp}
          className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-charcoal-500/40 to-transparent"
        />
        <motion.p
          variants={fadeUp}
          className="t-body max-w-md mx-auto mt-4"
        >
          {dict.subtitle}
        </motion.p>
      </motion.div>

      <LayoutGroup id="gift-categories">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex flex-wrap justify-center gap-1 p-1 rounded-xl bg-white/80 backdrop-blur-sm border border-warm-border shadow-subtle">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative py-1.5 px-3.5 rounded-lg text-xs font-medium transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-charcoal-600 hover:text-charcoal-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="category-pill"
                      className="absolute inset-0 rounded-lg bg-charcoal-900 shadow-subtle"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </LayoutGroup>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <AnimatePresence mode="popLayout">
          {gridEntries.map((entry, i) =>
            entry.type === 'featured' ? (
              <FeaturedCustomCard
                key={FEATURED_KEY}
                index={i}
                onClick={() => onSelectGift(null)}
                labels={dict.featured}
              />
            ) : (
              (() => {
                const localized = localizeGiftContent(entry.item, locale);
                const localizedItem: GiftItemData = {
                  ...entry.item,
                  title: localized.title,
                  description: localized.description,
                };
                const cartEntry = cartItems.find((c) => c.giftItemId === entry.item.id);
                return (
                  <GiftCard
                    key={entry.item.id}
                    item={localizedItem}
                    index={i}
                    onClick={() => onSelectGift(localizedItem)}
                    isMostPopular={Boolean(mostPopularGiftId && entry.item.id === mostPopularGiftId)}
                    cartQuantity={cartEntry?.quantity || 0}
                    onAddToCart={onAddToCart ? () => onAddToCart(localizedItem) : undefined}
                    onUpdateCartQty={
                      onUpdateCartQty
                        ? (delta) => onUpdateCartQty(entry.item.id, delta)
                        : undefined
                    }
                    categoryBadge={
                      dict.categoryBadge[entry.item.category as keyof typeof dict.categoryBadge] ??
                      entry.item.category
                    }
                    defaultDescription={dict.defaultDescription}
                    suggestedValueLabel={dict.suggestedValue}
                    giftButtonLabel={dict.giftButton}
                    formattedPrice={formatCurrency(entry.item.price)}
                  />
                );
              })()
            )
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

const GiftCard = forwardRef<
  HTMLElement,
  {
    item: GiftItemData;
    index: number;
    onClick: () => void;
    isMostPopular?: boolean;
    cartQuantity?: number;
    onAddToCart?: () => void;
    onUpdateCartQty?: (delta: number) => void;
    categoryBadge: string;
    defaultDescription: string;
    suggestedValueLabel: string;
    giftButtonLabel: string;
    formattedPrice: string;
  }
>(function GiftCard(
  {
    item,
    index,
    onClick,
    isMostPopular = false,
    cartQuantity = 0,
    onAddToCart,
    onUpdateCartQty,
    categoryBadge,
    defaultDescription,
    suggestedValueLabel,
    giftButtonLabel,
    formattedPrice,
  },
  ref
) {
  const { locale } = useI18n();
  const dict = eventDict[locale].catalog;
  return (
    <motion.article
      ref={ref}
      layout
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      exit="exit"
      viewport={{ once: true, margin: '-60px' }}
      whileHover={{ y: -6 }}
      transition={{ layout: { duration: 0.5, ease: EASE } }}
      className="group relative card overflow-hidden flex flex-col justify-between transition-[box-shadow,border-color] duration-500 hover:shadow-lift hover:border-stone-300"
    >
      <div className="relative h-48 w-full overflow-hidden bg-cream-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resolveGiftImageUrl(item.imageUrl)}
          alt={item.title}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = DEFAULT_GIFT_IMAGE_URL;
          }}
          className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {isMostPopular && (
          <span className="badge absolute top-3 left-3 bg-terracotta text-white border border-terracotta/80 shadow-subtle inline-flex items-center gap-1">
            <Heart className="w-3 h-3 fill-current" aria-hidden="true" />
            <span>{dict.mostPopularBadge}</span>
          </span>
        )}
        <span className="badge absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-charcoal-600 border border-warm-border/50">
          {categoryBadge}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="t-h3 line-clamp-1">
            {item.title}
          </h3>
          <p className="t-body mt-1 line-clamp-2">
            {item.description || defaultDescription}
          </p>
        </div>

        <div className="mt-5 pt-3.5 border-t border-warm-border/60 flex flex-wrap items-center justify-between gap-x-2 gap-y-2.5">
          <div className="shrink-0">
            <span className="t-caption block">
              {suggestedValueLabel}
            </span>
            <span className="text-sm font-semibold text-charcoal-900 tabular-nums">
              {formattedPrice}
            </span>
          </div>

          <div className="flex items-center gap-1.5 ml-auto max-w-full">
            {onAddToCart && (
              cartQuantity > 0 && onUpdateCartQty ? (
                <div className="inline-flex items-center rounded-lg border border-charcoal-900 bg-cream-100 overflow-hidden h-8 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateCartQty(-1)}
                    aria-label={dict.cart.removeOneAria}
                    className="px-2 h-full hover:bg-cream-200 text-charcoal-800 transition flex items-center justify-center"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="px-2 text-xs font-semibold text-charcoal-900 tabular-nums">
                    {cartQuantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateCartQty(1)}
                    aria-label={dict.cart.addOneAria}
                    className="px-2 h-full hover:bg-cream-200 text-charcoal-800 transition flex items-center justify-center"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <motion.button
                  type="button"
                  onClick={onAddToCart}
                  whileTap={{ scale: 0.96 }}
                  className="btn btn-sm btn-secondary !px-2.5 text-xs shrink-0"
                  title={dict.cart.addTitle}
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-charcoal-600 shrink-0" />
                  <span>{dict.cart.addButton}</span>
                </motion.button>
              )
            )}

            <motion.button
              onClick={onClick}
              whileTap={{ scale: 0.96 }}
              className="btn btn-sm btn-primary !px-3.5 relative overflow-hidden shrink-0"
            >
              <span>{giftButtonLabel}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
});

const FeaturedCustomCard = forwardRef<
  HTMLElement,
  {
    index: number;
    onClick: () => void;
    labels: {
      badge: string;
      titlePrefix: string;
      titleHighlight: string;
      description: string;
      button: string;
      footer: string;
    };
  }
>(function FeaturedCustomCard({ index, onClick, labels }, ref) {
  return (
    <motion.article
      ref={ref}
      layout
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      exit="exit"
      viewport={{ once: true, margin: '-60px' }}
      whileHover={{ y: -8 }}
      transition={{ layout: { duration: 0.5, ease: EASE } }}
      className="group relative z-10 rounded-2xl p-[1.5px] overflow-hidden shadow-featured lg:scale-[1.04] min-h-[360px]"
    >
      <div className="pointer-events-none absolute -inset-[60%] featured-ring animate-spin-slow opacity-80" />

      <div className="relative h-full rounded-[15px] bg-charcoal-900 text-cream-50 overflow-hidden flex flex-col">
        <div className="pointer-events-none absolute inset-0 grain opacity-60" />
        <div className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-terracotta/30 blur-3xl animate-drift" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 w-56 h-56 rounded-full bg-dusty-rose/25 blur-3xl animate-drift [animation-delay:-7s]" />

        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent animate-shimmer" />

        <div className="relative flex-1 flex flex-col items-center justify-center text-center px-6 pt-8 pb-6">
          <span className="badge gap-1.5 text-cream-200/80 py-1 border border-white/10 bg-white/[0.04] mb-6">
            {labels.badge}
          </span>

          <div className="relative mb-6">
            <span className="absolute inset-0 rounded-full bg-terracotta/40 animate-pulse-ring" />
            <span className="absolute inset-0 rounded-full bg-terracotta/30 animate-pulse-ring [animation-delay:1.2s]" />
            <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-terracotta to-dusty-rose flex items-center justify-center shadow-lg animate-float">
              <Heart className="w-6 h-6 text-white" fill="currentColor" />
            </div>
          </div>

          <h3 className="font-sans text-2xl font-semibold leading-tight text-cream-50">
            {labels.titlePrefix} <span className="italic text-cream-200">{labels.titleHighlight}</span>
          </h3>
          <p className="text-sm text-stone-400 mt-2.5 leading-relaxed max-w-[240px]">
            {labels.description}
          </p>
        </div>

        <div className="relative px-5 pb-5">
          <motion.button
            onClick={onClick}
            whileTap={{ scale: 0.97 }}
            className="btn btn-md group/btn relative w-full overflow-hidden bg-cream-50 text-charcoal-900 hover:bg-white shadow-lg"
          >
            <span>{labels.button}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </motion.button>
          <p className="mt-2.5 text-center text-xs text-stone-500">
            {labels.footer}
          </p>
        </div>
      </div>
    </motion.article>
  );
});
