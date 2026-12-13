'use client';

import { useState } from 'react';
import BabyHero from '@/components/BabyHero';
import GenderPoll from '@/components/GenderPoll';
import DiaperCatalog, { GiftItemData, CartItemData } from '@/components/DiaperCatalog';
import GuestbookWall, { GuestMessageData } from '@/components/GuestbookWall';
import RsvpSection from '@/components/RsvpSection';
import PixCheckoutModal from '@/components/PixCheckoutModal';
import { useRouter } from 'next/navigation';
import { Share2, Check, Ticket, Trophy, Clock, ShoppingBag, Search, Loader2, X } from 'lucide-react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { shareEvent } from '@/lib/share';
import { useI18n } from '@/components/LanguageProvider';
import { eventDict } from '@/lib/i18n/dictionaries/event';

interface PublicEventClientProps {
  event: {
    id: string;
    slug: string;
    eventType: string;
    babyName: string | null;
    boyName?: string | null;
    girlName?: string | null;
    parentsNames: string;
    eventDate: Date | string;
    eventTime?: string | null;
    eventLocation?: string | null;
    eventLocationUrl?: string | null;
    diaperGoal?: number | null;
    allowFreeMessages?: boolean;
    coverImageUrl: string | null;
    storyMessage: string | null;
    themeColor: string;
    revealedGender: string | null;
    feePayer?: 'GUEST' | 'PARENTS';
    mpConnected?: boolean;
    mpPublicKey?: string | null;
    raffleEnabled?: boolean;
    rafflePrize?: string | null;
    raffleWinnerName?: string | null;
    raffleWinnerTicket?: number | null;
    raffleDrawnAt?: string | null;
  };
  initialItems: GiftItemData[];
  initialMessages: GuestMessageData[];
  initialBoyVotes: number;
  initialGirlVotes: number;
  totalApprovedOrders?: number;
  mostPopularGiftId?: string | null;
}

export default function PublicEventClient({
  event,
  initialItems,
  initialMessages,
  initialBoyVotes,
  initialGirlVotes,
  totalApprovedOrders = 0,
  mostPopularGiftId = null,
}: PublicEventClientProps) {
  const router = useRouter();
  const { locale, t, formatCurrency } = useI18n();
  const dict = eventDict[locale].publicEvent;

  const [selectedGift, setSelectedGift] = useState<GiftItemData | null>(null);
  const [cartItems, setCartItems] = useState<CartItemData[]>([]);
  const [checkoutCartMode, setCheckoutCartMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalGuess, setModalGuess] = useState<'BOY' | 'GIRL' | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const [showRaffleLookup, setShowRaffleLookup] = useState(false);
  const [lookupQuery, setLookupQuery] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResult, setLookupResult] = useState<{
    tickets: number[];
    payerName: string | null;
  } | null>(null);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleAddToCart = (gift: GiftItemData) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.giftItemId === gift.id);
      if (existing) {
        return prev.map((i) =>
          i.giftItemId === gift.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          giftItemId: gift.id,
          title: gift.title,
          price: gift.price,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateCartQty = (giftItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.giftItemId === giftItemId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleOpenPixModal = (gift: GiftItemData | null, guess?: 'BOY' | 'GIRL') => {
    setCheckoutCartMode(false);
    setSelectedGift(gift);
    setModalGuess(guess || null);
    setIsModalOpen(true);
  };

  const handleOpenCartCheckout = () => {
    if (cartItems.length === 0) return;
    setSelectedGift(null);
    setCheckoutCartMode(true);
    setModalGuess(null);
    setIsModalOpen(true);
  };

  const handleOpenWithGuessOnly = (guess: 'BOY' | 'GIRL') => {
    setCheckoutCartMode(false);
    setSelectedGift(null);
    setModalGuess(guess);
    setIsModalOpen(true);
  };

  const handleRaffleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = lookupQuery.trim();
    if (!q) return;
    setLookupLoading(true);
    setLookupError('');
    setLookupResult(null);
    try {
      const res = await fetch(
        `/api/events/raffle/lookup?eventId=${encodeURIComponent(event.id)}&query=${encodeURIComponent(q)}`
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Não foi possível consultar seu número.');
      }
      setLookupResult({
        tickets: Array.isArray(data.tickets) ? data.tickets : [],
        payerName: data.payerName || null,
      });
    } catch (err: unknown) {
      setLookupError(err instanceof Error ? err.message : 'Erro ao consultar número.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleShare = async () => {
    const res = await shareEvent({
      slug: event.slug,
      parentsNames: event.parentsNames,
      babyName: event.babyName,
      boyName: event.boyName,
      girlName: event.girlName,
      eventType: event.eventType,
      revealedGender: event.revealedGender,
      locale,
    });
    if (res !== 'CANCELLED') {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-cream-50 text-charcoal-900 overflow-x-hidden">
      <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-warm-border/70">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 h-16 flex items-center justify-between gap-2">
          <Link href="/" className="group shrink-0">
            <BrandLogo size="sm" showTagline={false} className="sm:hidden" />
            <BrandLogo size="sm" className="hidden sm:inline-flex" />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handleShare}
              aria-label={copiedLink ? dict.linkCopiedDesktop : dict.shareDesktop}
              title={copiedLink ? dict.linkCopiedDesktop : dict.shareDesktop}
              className="btn btn-sm btn-secondary w-9 px-0 sm:w-auto sm:px-4 shrink-0"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-charcoal-900" />
                  <span className="hidden sm:inline">{dict.linkCopiedDesktop}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-charcoal-500" />
                  <span className="hidden sm:inline">{dict.shareDesktop}</span>
                </>
              )}
            </button>
            <LanguageSwitcher size="sm" />
            <ThemeToggle size="sm" />
          </div>
        </div>
      </header>

      <BabyHero
        parentsNames={event.parentsNames}
        babyName={event.babyName}
        boyName={event.boyName}
        girlName={event.girlName}
        eventDate={event.eventDate}
        eventTime={event.eventTime}
        eventLocation={event.eventLocation}
        eventLocationUrl={event.eventLocationUrl}
        totalApprovedOrders={totalApprovedOrders}
        diaperGoal={event.diaperGoal}
        storyMessage={event.storyMessage}
        coverImageUrl={event.coverImageUrl}
        themeColor={event.themeColor}
        revealedGender={event.revealedGender}
        eventType={event.eventType}
      />

      {event.eventType !== 'FRALDA' && (
        <GenderPoll
          eventId={event.id}
          boyName={event.boyName}
          girlName={event.girlName}
          revealedGender={event.revealedGender}
          initialBoyVotes={initialBoyVotes}
          initialGirlVotes={initialGirlVotes}
          onOpenPixModalWithGuess={handleOpenWithGuessOnly}
        />
      )}

      {event.raffleEnabled && (
        <section className="max-w-3xl mx-auto px-6 mt-8">
          {event.raffleDrawnAt && event.raffleWinnerName && event.raffleWinnerTicket ? (
            <div className="card p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-terracotta block">
                    {dict.raffleDrawnEyebrow}
                  </span>
                  <p className="t-h3">
                    {t(dict.raffleWinnerCongratulation, { winner: event.raffleWinnerName })}
                  </p>
                  {event.rafflePrize && (
                    <p className="t-body">
                      {t(dict.rafflePrizePrefix, { prize: event.rafflePrize })}
                    </p>
                  )}
                </div>
              </div>
              <span className="badge px-3.5 py-1.5 bg-charcoal-900 text-white tabular-nums shrink-0">
                Nº #{String(event.raffleWinnerTicket).padStart(3, '0')}
              </span>
            </div>
          ) : (
            <div className="card p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-cream-100 border border-warm-border text-terracotta flex items-center justify-center shrink-0">
                <Ticket className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-xs font-semibold text-terracotta block">
                  {dict.raffleActiveEyebrow}
                </span>
                <p className="t-body">
                  {dict.raffleActiveBefore}{' '}
                  <strong className="font-semibold text-charcoal-900">
                    {dict.raffleActiveHighlight}
                  </strong>
                  {event.rafflePrize ? (
                    <>
                      {' '}
                      {dict.raffleActiveWithPrize}{' '}
                      <strong className="font-semibold text-charcoal-900">
                        {event.rafflePrize}
                      </strong>
                      .
                    </>
                  ) : (
                    dict.raffleActiveWithoutPrize
                  )}
                </p>
              </div>
            </div>
          )}

          <div className="mt-3">
            <button
              type="button"
              onClick={() => {
                setShowRaffleLookup((prev) => !prev);
                setLookupError('');
              }}
              className="text-xs font-medium text-charcoal-600 hover:text-charcoal-900 underline underline-offset-4 inline-flex items-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5 text-terracotta" />
              <span>Consultar meu número da sorte</span>
            </button>

            {showRaffleLookup && (
              <div className="mt-3 card p-4 sm:p-5">
                <form
                  onSubmit={handleRaffleLookup}
                  className="flex flex-col sm:flex-row gap-2"
                >
                  <input
                    type="text"
                    value={lookupQuery}
                    onChange={(e) => setLookupQuery(e.target.value)}
                    placeholder="Digite seu e-mail ou CPF usado no presente"
                    className="field-input flex-1 text-sm"
                    required
                  />
                  <button
                    type="submit"
                    disabled={lookupLoading}
                    className="btn btn-sm btn-primary shrink-0"
                  >
                    {lookupLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <span>Consultar</span>
                    )}
                  </button>
                </form>

                {lookupError && (
                  <p className="mt-2.5 text-xs text-dusty-rose">{lookupError}</p>
                )}

                {lookupResult && (
                  <div className="mt-3 pt-3 border-t border-warm-border/60 text-sm">
                    {lookupResult.tickets.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-charcoal-600 text-xs">
                          {lookupResult.payerName
                            ? `Números de ${lookupResult.payerName}:`
                            : 'Seus números da sorte:'}
                        </span>
                        {lookupResult.tickets.map((num) => (
                          <span
                            key={num}
                            className="badge px-2.5 py-1 bg-charcoal-900 text-white tabular-nums"
                          >
                            Nº #{String(num).padStart(3, '0')}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-charcoal-500">
                        Nenhum número encontrado para este e-mail ou CPF. Verifique se o pagamento já foi aprovado.
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {!event.mpConnected && (
        <section className="max-w-3xl mx-auto px-6 mt-8">
          <div className="rounded-2xl bg-amber-50/90 border border-amber-200/90 p-5 flex items-start gap-3.5 shadow-subtle">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="text-xs font-semibold text-amber-800 block">
                {dict.mpPendingTitle}
              </span>
              <p className="text-sm text-amber-950/85 leading-relaxed mt-0.5">
                {event.eventType !== 'FRALDA' ? dict.mpPendingWithPoll : dict.mpPendingNoPoll}
              </p>
            </div>
          </div>
        </section>
      )}

      <DiaperCatalog
        items={initialItems}
        onSelectGift={(gift) => handleOpenPixModal(gift)}
        mostPopularGiftId={mostPopularGiftId}
        cartItems={cartItems}
        onAddToCart={handleAddToCart}
        onUpdateCartQty={handleUpdateCartQty}
      />

      <RsvpSection eventId={event.id} parentsNames={event.parentsNames} />

      <GuestbookWall
        messages={initialMessages}
        onOpenGiftModal={() => handleOpenPixModal(null)}
        eventId={event.id}
        allowFreeMessages={event.allowFreeMessages ?? true}
        onMessageAdded={() => router.refresh()}
      />

      <PixCheckoutModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        eventId={event.id}
        parentsNames={event.parentsNames}
        selectedGift={checkoutCartMode ? null : selectedGift}
        cartItems={checkoutCartMode ? cartItems : undefined}
        initialGuess={modalGuess}
        feePayer={event.feePayer || 'GUEST'}
        mpConnected={event.mpConnected}
        mpPublicKey={event.mpPublicKey}
        eventType={event.eventType}
        revealedGender={event.revealedGender}
        raffleEnabled={event.raffleEnabled}
        rafflePrize={event.rafflePrize}
        raffleDrawnAt={event.raffleDrawnAt}
        onPaymentSuccess={() => {
          if (checkoutCartMode) {
            setCartItems([]);
            setCheckoutCartMode(false);
          }
          router.refresh();
        }}
      />

      {totalCartCount > 0 && !isModalOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md">
          <div className="rounded-2xl bg-charcoal-900 text-cream-50 shadow-elevated px-4 py-3 flex items-center justify-between gap-3 border border-white/10">
            <button
              type="button"
              onClick={handleOpenCartCheckout}
              className="flex-1 flex items-center justify-between gap-3 text-left"
            >
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                <ShoppingBag className="w-4 h-4 text-terracotta shrink-0" />
                <span>
                  Finalizar {totalCartCount}{' '}
                  {totalCartCount === 1 ? 'presente' : 'presentes'}
                </span>
              </span>
              <span className="text-sm font-semibold tabular-nums bg-white/15 px-2.5 py-1 rounded-lg">
                {formatCurrency(totalCartAmount)}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setCartItems([])}
              aria-label="Limpar sacola"
              title="Limpar sacola"
              className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-stone-300 hover:text-white transition shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <footer className="mt-24 py-8 border-t border-warm-border/60 bg-cream-100/50 text-center t-caption">
        <p>
          {t(dict.footerPrefix, { parents: event.parentsNames })}{' '}
          <Link href="/" className="font-serif text-charcoal-800 underline underline-offset-2">
            Fralda Online
          </Link>
        </p>
      </footer>
    </div>
  );
}
