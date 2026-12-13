'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  X,
  Copy,
  Check,
  ShieldCheck,
  CreditCard,
  QrCode,
  Loader2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Ticket,
} from 'lucide-react';
import { GiftItemData, CartItemData } from './DiaperCatalog';
import { CardPayment, initMercadoPago } from '@mercadopago/sdk-react';
import type { ICardPaymentFormData, ICardPaymentBrickPayer } from '@mercadopago/sdk-react/esm/bricks/cardPayment/type';
import { calculatePaymentFees } from '@/lib/fees';
import {
  cleanDigits,
  formatCpf,
  formatPhone,
  isValidCpf,
  isValidEmail,
} from '@/lib/validation';
import { useI18n } from '@/components/LanguageProvider';
import { eventDict } from '@/lib/i18n/dictionaries/event';
import { commonDict } from '@/lib/i18n/dictionaries/common';
import { localizeGiftTitle } from '@/lib/default-gifts';

interface PixCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
  parentsNames: string;
  selectedGift: GiftItemData | null;
  cartItems?: CartItemData[];
  initialGuess?: 'BOY' | 'GIRL' | null;
  feePayer?: 'GUEST' | 'PARENTS';
  mpConnected?: boolean;
  mpPublicKey?: string | null;
  isDemo?: boolean;
  eventType?: string;
  revealedGender?: string | null;
  raffleEnabled?: boolean;
  rafflePrize?: string | null;
  raffleDrawnAt?: string | null;
  onPaymentSuccess?: () => void;
}

export default function PixCheckoutModal({
  isOpen,
  onClose,
  eventId,
  parentsNames,
  selectedGift,
  cartItems,
  initialGuess = null,
  feePayer = 'GUEST',
  mpConnected = false,
  mpPublicKey = null,
  isDemo = false,
  eventType = 'REVELACAO',
  revealedGender = null,
  raffleEnabled = false,
  rafflePrize = null,
  raffleDrawnAt = null,
  onPaymentSuccess,
}: PixCheckoutModalProps) {
  const { locale, mpLocale, t, formatCurrency } = useI18n();
  const dict = eventDict[locale].checkout;
  const gendersDict = commonDict[locale].genders;

  const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'CARD'>('PIX');
  const [step, setStep] = useState<'FORM' | 'PIX' | 'CARD_BRICK' | 'SUCCESS'>('FORM');
  const [customAmount, setCustomAmount] = useState<string>(
    selectedGift ? String(selectedGift.price) : '50'
  );
  const [showContactFields, setShowContactFields] = useState(false);
  const [payerName, setPayerName] = useState('');
  const [payerEmail, setPayerEmail] = useState('');
  const [payerPhone, setPayerPhone] = useState('');
  const [payerCpf, setPayerCpf] = useState('');
  const [payerMessage, setPayerMessage] = useState('');
  const [pollGuess, setPollGuess] = useState<'BOY' | 'GIRL' | ''>(initialGuess || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const showPollOption = eventType !== 'FRALDA' && !revealedGender;
  const isRaffleActive = Boolean(raffleEnabled && !raffleDrawnAt);

  const [orderId, setOrderId] = useState<string>('');
  const [qrCode, setQrCode] = useState<string>('');
  const [qrCodeBase64, setQrCodeBase64] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [checkingPayment, setCheckingPayment] = useState(false);

  const [cardBrickReady, setCardBrickReady] = useState(false);
  const [cardProcessing, setCardProcessing] = useState(false);
  const [raffleTicketNumber, setRaffleTicketNumber] = useState<number | null>(null);
  const [readyPublicKey, setReadyPublicKey] = useState<string>('');

  const effectivePublicKey = useMemo(
    () => (mpPublicKey && mpPublicKey.trim() !== '' ? mpPublicKey.trim() : ''),
    [mpPublicKey]
  );
  const hasPublicKey = Boolean(effectivePublicKey);

  const handleSuccess = useCallback(() => {
    setStep('SUCCESS');
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
    });
  }, []);

  const handleClose = useCallback(() => {
    if (step === 'SUCCESS' && onPaymentSuccess) {
      onPaymentSuccess();
    }
    onClose();
  }, [step, onPaymentSuccess, onClose]);

  useEffect(() => {
    if (typeof window !== 'undefined' && effectivePublicKey) {
      try {
        initMercadoPago(effectivePublicKey, { locale: mpLocale });
        setReadyPublicKey(effectivePublicKey);
      } catch (e) {
        console.error('Erro ao inicializar SDK Mercado Pago:', e);
        setReadyPublicKey('');
      }
    } else {
      setReadyPublicKey('');
    }
  }, [effectivePublicKey, mpLocale]);

  const wasOpenRef = useRef(false);
  useEffect(() => {
    const justOpened = isOpen && !wasOpenRef.current;
    wasOpenRef.current = isOpen;

    if (!justOpened) return;

    if (selectedGift) {
      setCustomAmount(String(selectedGift.price));
    } else {
      setCustomAmount('50');
    }
    setPollGuess(showPollOption ? initialGuess || '' : '');
    setStep('FORM');
    setShowContactFields(false);
    setError('');
    setCardBrickReady(false);
    setCardProcessing(false);
    setRaffleTicketNumber(null);
  }, [selectedGift, initialGuess, isOpen, showPollOption]);

  const checkStatus = useCallback(
    async (isManual = false) => {
      if (!orderId) return;

      if (isManual) {
        setCheckingPayment(true);
        setError('');
      }

      try {
        const queryParams = new URLSearchParams({
          t: String(Date.now()),
          ...(isManual ? { force: 'true' } : {}),
        });

        const res = await fetch(`/api/orders/${orderId}?${queryParams.toString()}`, {
          cache: 'no-store',
          headers: { Pragma: 'no-cache' },
        });

        if (res.status === 429) {
          if (isManual) {
            setError(dict.errors.tooManyChecks);
            setTimeout(() => setError(''), 5000);
          }
          return;
        }

        if (!res.ok) {
          if (isManual) {
            setError(dict.errors.networkUnstable);
            setTimeout(() => setError(''), 5000);
          }
          return;
        }

        const data = await res.json();

        if (data.status === 'APPROVED') {
          if (typeof data.raffleTicketNumber === 'number') {
            setRaffleTicketNumber(data.raffleTicketNumber);
          }
          handleSuccess();
        } else if (data.status === 'REJECTED') {
          if (isManual) {
            setError(dict.errors.rejectedOrExpired);
          }
        } else if (isManual) {
          setError(dict.errors.stillPending);
          setTimeout(() => setError(''), 4500);
        }
      } catch (err) {
        console.error('Erro ao verificar status do pedido:', err);
        if (isManual) {
          setError(dict.errors.noInternet);
          setTimeout(() => setError(''), 5000);
        }
      } finally {
        if (isManual) {
          setCheckingPayment(false);
        }
      }
    },
    [orderId, handleSuccess, dict.errors]
  );

  useEffect(() => {
    if (step !== 'PIX' || !orderId) return;

    const interval = setInterval(() => {
      checkStatus(false);
    }, 3000);

    const handleOnline = () => {
      checkStatus(false);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkStatus(false);
      }
    };

    const handleFocus = () => {
      checkStatus(false);
    };

    window.addEventListener('online', handleOnline);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('online', handleOnline);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
    };
  }, [step, orderId, checkStatus]);

  const hasCartItems = Boolean(cartItems && cartItems.length > 0);
  const totalCartCount = useMemo(
    () => (cartItems ? cartItems.reduce((sum, item) => sum + item.quantity, 0) : 0),
    [cartItems]
  );

  const finalNumericAmount = useMemo(() => {
    if (hasCartItems && cartItems) {
      const sum = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
      return Math.round(sum * 100) / 100;
    }
    if (selectedGift) return selectedGift.price;
    const parsed = parseFloat(customAmount.replace(',', '.'));
    return isNaN(parsed) ? 0 : Math.round(parsed * 100) / 100;
  }, [hasCartItems, cartItems, selectedGift, customAmount]);

  const feeCalculation = useMemo(() => {
    return calculatePaymentFees({
      baseAmount: finalNumericAmount,
      paymentMethod: paymentMethod === 'PIX' ? 'PIX' : 'CREDIT_CARD',
      feePayer,
    });
  }, [finalNumericAmount, paymentMethod, feePayer]);

  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (finalNumericAmount < 1) {
      setError(dict.errors.minAmount);
      return;
    }

    const trimmedName = payerName.trim();
    const trimmedEmail = payerEmail.trim();
    if (trimmedEmail && !isValidEmail(trimmedEmail)) {
      setError(dict.errors.invalidEmail);
      return;
    }

    const digitsCpf = cleanDigits(payerCpf);
    if (digitsCpf && !isValidCpf(digitsCpf)) {
      setError(dict.errors.invalidCpf);
      return;
    }

    const phoneDigits = cleanDigits(payerPhone);
    if (isRaffleActive && !isDemo) {
      if (trimmedName.length < 2 || trimmedName.toLowerCase() === 'convidado anônimo') {
        setError(dict.errors.raffleNeedName);
        return;
      }
      if ((!trimmedEmail || !isValidEmail(trimmedEmail)) && phoneDigits.length < 10) {
        setError(dict.errors.raffleNeedContact);
        return;
      }
    }

    if (isDemo) {
      if (isRaffleActive) {
        setRaffleTicketNumber(Math.floor(15 + Math.random() * 80));
      }
      handleSuccess();
      return;
    }

    if (paymentMethod === 'CARD') {
      if (effectivePublicKey) {
        try {
          initMercadoPago(effectivePublicKey, { locale: mpLocale });
          setReadyPublicKey(effectivePublicKey);
        } catch (err) {
          console.error('Erro ao preparar SDK Mercado Pago:', err);
        }
      }
      setCardBrickReady(false);
      setStep('CARD_BRICK');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId,
          giftItemId: hasCartItems ? null : selectedGift ? selectedGift.id : null,
          ...(hasCartItems ? { items: cartItems } : {}),
          amount: finalNumericAmount,
          payerName: trimmedName || dict.errors.anonymousName,
          payerEmail: trimmedEmail,
          payerPhone: payerPhone.trim() || null,
          payerCpf: digitsCpf || null,
          payerMessage: payerMessage.trim() || null,
          pollGuess: showPollOption ? pollGuess || null : null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || dict.errors.pixFallback);
      }

      setOrderId(data.orderId);
      setQrCode(data.qrCode);
      setQrCodeBase64(data.qrCodeBase64);
      setStep('PIX');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(dict.errors.genericError);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCardBrickSubmit = async (formData: ICardPaymentFormData<ICardPaymentBrickPayer>) => {
    setError('');
    setCardProcessing(true);

    try {
      const res = await fetch('/api/orders/card', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId,
          giftItemId: hasCartItems ? null : selectedGift ? selectedGift.id : null,
          ...(hasCartItems ? { items: cartItems } : {}),
          amount: finalNumericAmount,
          payerName: payerName.trim() || dict.errors.anonymousName,
          payerEmail: payerEmail.trim(),
          payerPhone: payerPhone.trim() || null,
          payerCpf: cleanDigits(payerCpf),
          payerMessage: payerMessage.trim() || null,
          pollGuess: showPollOption ? pollGuess || null : null,
          card: formData,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || dict.errors.cardFallback);
      }

      if (data.status === 'approved') {
        if (typeof data.raffleTicketNumber === 'number') {
          setRaffleTicketNumber(data.raffleTicketNumber);
        }
        handleSuccess();
      } else if (data.status === 'in_process' || data.status === 'pending') {
        setOrderId(data.orderId);
        setError(data.message || dict.errors.cardPending);
      } else {
        setError(data.message || dict.errors.cardRejected);
      }
    } catch (err: unknown) {
      console.error('Erro ao enviar pagamento com cartão:', err);
      const msg = err instanceof Error ? err.message : dict.errors.cardSubmitFail;
      setError(msg);
    } finally {
      setCardProcessing(false);
    }
  };

  const cardSubmitRef = useRef(handleCardBrickSubmit);
  cardSubmitRef.current = handleCardBrickSubmit;

  const stableCardOnSubmit = useCallback(
    (formData: ICardPaymentFormData<ICardPaymentBrickPayer>) => cardSubmitRef.current(formData),
    []
  );

  const stableCardOnReady = useCallback(() => {
    setCardBrickReady(true);
  }, []);

  const brickErrorRef = useRef(dict.errors.brickError);
  brickErrorRef.current = dict.errors.brickError;

  const stableCardOnError = useCallback((brickError: unknown) => {
    console.error('Erro no CardPayment Brick:', brickError);
    setCardBrickReady(true);
    setError(brickErrorRef.current);
  }, []);

  const cardInitialization = useMemo(() => {
    const cleanCpf = cleanDigits(payerCpf);
    const hasEmail = isValidEmail(payerEmail);
    const hasCpf = cleanCpf.length === 11;

    return {
      amount: feeCalculation.chargeAmount,
      payer: {
        email: hasEmail ? payerEmail.trim() : 'convidado@fralda.online',
        ...(hasCpf
          ? {
              identification: {
                type: 'CPF',
                number: cleanCpf,
              },
            }
          : {}),
      },
    };
  }, [feeCalculation.chargeAmount, payerEmail, payerCpf]);

  const cardCustomization = useMemo(
    () => ({
      paymentMethods: {
        minInstallments: 1,
        maxInstallments: 12,
      },
      visual: {
        hideFormTitle: true,
      },
    }),
    []
  );

  useEffect(() => {
    if (step !== 'CARD_BRICK' || !hasPublicKey || readyPublicKey !== effectivePublicKey || cardBrickReady) {
      return;
    }
    const timeout = setTimeout(() => {
      setError(dict.errors.brickTimeout);
    }, 15000);
    return () => clearTimeout(timeout);
  }, [step, hasPublicKey, readyPublicKey, effectivePublicKey, cardBrickReady, dict.errors.brickTimeout]);

  const handleManualCheck = () => {
    checkStatus(true);
  };

  const handleCopyPix = () => {
    if (!qrCode) return;
    navigator.clipboard.writeText(qrCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  const formattedEffectiveRate =
    locale === 'en'
      ? feeCalculation.effectiveFeeRate.toFixed(2)
      : feeCalculation.effectiveFeeRate.toFixed(2).replace('.', ',');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/40 backdrop-blur-sm animate-fade-in">
      <div className="card max-w-lg w-full overflow-hidden shadow-elevated relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-cream-100 hover:bg-cream-200 text-charcoal-600 flex items-center justify-center transition"
          aria-label={dict.closeAria}
        >
          <X className="w-4 h-4" />
        </button>

        {!isDemo && !mpConnected ? (
          <div className="p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-700 mx-auto flex items-center justify-center mb-4 border border-amber-200">
              <Clock className="w-6 h-6" />
            </div>
            <span className="t-caption font-semibold text-amber-700 block mb-1">
              {dict.blocked.eyebrow}
            </span>
            <h3 className="t-h3 mb-2">
              {dict.blocked.title}
            </h3>
            <p className="t-body max-w-sm mx-auto mb-6">
              {dict.blocked.bodyBefore}
              <strong className="font-medium text-charcoal-800">{parentsNames}</strong>
              {dict.blocked.bodyAfter}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn btn-md btn-primary"
            >
              {dict.blocked.backButton}
            </button>
          </div>
        ) : (
          <>
            {step === 'FORM' && (
              <div className="p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
                <div className="text-center mb-6">
                  <span className="t-caption font-semibold block mb-1">
                    {dict.form.eyebrow}
                  </span>
                  <h3 className="t-h3">
                    {hasCartItems
                      ? `Sacola de Presentes (${totalCartCount} ${totalCartCount === 1 ? 'item' : 'itens'})`
                      : selectedGift
                        ? localizeGiftTitle(selectedGift.title, locale)
                        : dict.form.customGiftTitle}
                  </h3>
                  <p className="t-body mt-1">
                    {dict.form.forShowerOf}{' '}
                    <strong className="font-medium text-charcoal-800">{parentsNames}</strong>
                  </p>
                </div>

                {locale !== 'pt' && (
                  <div className="mb-4 px-3 py-2 rounded-lg bg-cream-50 border border-warm-border text-xs text-charcoal-600 text-center">
                    {dict.form.brlCurrencyNotice}
                  </div>
                )}

                <div className="mb-6">
                  <label className="field-label mb-2">
                    {dict.form.paymentMethodLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('PIX')}
                      className={`p-3 rounded-xl border text-left transition flex items-center gap-3 ${
                        paymentMethod === 'PIX'
                          ? 'border-charcoal-900 bg-cream-100/80 shadow-subtle text-charcoal-900 font-medium'
                          : 'border-warm-border bg-white text-charcoal-600 hover:bg-stone-50'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                          paymentMethod === 'PIX'
                            ? 'bg-charcoal-900 text-white'
                            : 'bg-cream-100 text-charcoal-600'
                        }`}
                      >
                        <QrCode className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-sm font-semibold leading-tight">
                          {dict.form.pixTitle}
                        </span>
                        <span className="text-xs text-charcoal-400 leading-tight block">
                          {dict.form.pixSubtitle}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('CARD')}
                      className={`p-3 rounded-xl border text-left transition flex items-center gap-3 ${
                        paymentMethod === 'CARD'
                          ? 'border-charcoal-900 bg-cream-100/80 shadow-subtle text-charcoal-900 font-medium'
                          : 'border-warm-border bg-white text-charcoal-600 hover:bg-stone-50'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                          paymentMethod === 'CARD'
                            ? 'bg-charcoal-900 text-white'
                            : 'bg-cream-100 text-charcoal-600'
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-sm font-semibold leading-tight">
                          {dict.form.cardTitle}
                        </span>
                        <span className="text-xs text-charcoal-400 leading-tight block">
                          {dict.form.cardSubtitle}
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="mb-4 p-3 rounded-xl bg-dusty-rose-light text-dusty-rose text-sm border border-dusty-rose/30 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleProceedToPayment} className="space-y-4">
                  <div>
                    <label className="field-label">
                      {hasCartItems ? 'Resumo da sacola' : dict.form.giftAmountLabel}
                    </label>
                    {hasCartItems && cartItems ? (
                      <div className="p-3.5 bg-cream-50 rounded-xl border border-warm-border space-y-2">
                        {cartItems.map((ci) => (
                          <div
                            key={ci.giftItemId}
                            className="flex items-center justify-between gap-2 text-sm"
                          >
                            <span className="text-charcoal-700 truncate">
                              <strong className="font-semibold text-charcoal-900 tabular-nums">
                                {ci.quantity}x
                              </strong>{' '}
                              {ci.title}
                            </span>
                            <span className="font-medium text-charcoal-900 tabular-nums shrink-0">
                              {formatCurrency(ci.price * ci.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : selectedGift ? (
                      <div className="p-3 bg-cream-50 rounded-xl border border-warm-border text-base font-semibold text-charcoal-900 tabular-nums">
                        {formatCurrency(selectedGift.price)}
                      </div>
                    ) : (
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-charcoal-400">
                          R$
                        </span>
                        <input
                          type="number"
                          step="0.50"
                          min="1"
                          required
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          placeholder={dict.form.giftAmountPlaceholder}
                          className="field-input pl-10 font-semibold tabular-nums"
                        />
                      </div>
                    )}
                  </div>

                  <div className="bg-cream-50/70 p-3.5 rounded-xl border border-warm-border text-sm space-y-1.5">
                    <div className="flex justify-between text-charcoal-600">
                      <span>{dict.form.summaryGiftValue}</span>
                      <span className="font-medium text-charcoal-900 tabular-nums">
                        {formatCurrency(feeCalculation.baseAmount)}
                      </span>
                    </div>

                    {feeCalculation.feePayer === 'GUEST' ? (
                      <>
                        <div className="flex justify-between text-charcoal-500 text-xs">
                          <span>{t(dict.form.summaryFeeLine, { rate: formattedEffectiveRate })}</span>
                          <span className="tabular-nums">+ {formatCurrency(feeCalculation.totalFee)}</span>
                        </div>
                        <p className="text-[11px] text-charcoal-500 leading-relaxed pt-0.5">
                          Para que 100% do valor do presente chegue integralmente aos papais, uma pequena taxa de processamento é somada ao pagamento.
                        </p>
                      </>
                    ) : (
                      <div className="text-xs text-emerald-700 italic">
                        {dict.form.summaryParentsCover}
                      </div>
                    )}

                    <div className="pt-2 border-t border-warm-border/60 flex justify-between items-baseline">
                      <span className="font-medium text-charcoal-900">
                        {dict.form.summaryTotalToPay}
                      </span>
                      <span className="text-base font-semibold text-charcoal-900 tabular-nums">
                        {formatCurrency(feeCalculation.chargeAmount)}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl border border-warm-border bg-cream-50/40 space-y-4">
                    {isRaffleActive && (
                      <div className="p-3 rounded-xl bg-cream-100/80 border border-terracotta/30 flex items-start gap-2.5">
                        <Ticket className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                        <div className="text-left">
                          <span className="block text-xs font-semibold text-charcoal-900">
                            {dict.form.raffleBannerTitle}
                          </span>
                          <span className="block text-xs text-charcoal-600 leading-relaxed">
                            {rafflePrize
                              ? t(dict.form.raffleBannerWithPrize, { prize: rafflePrize })
                              : dict.form.raffleBannerWithoutPrize}
                          </span>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="field-label">
                        {isRaffleActive ? dict.form.nameLabelRequired : dict.form.nameLabelOptional}
                      </label>
                      <input
                        type="text"
                        required={isRaffleActive && !isDemo}
                        value={payerName}
                        onChange={(e) => setPayerName(e.target.value)}
                        placeholder={
                          isRaffleActive
                            ? dict.form.namePlaceholderRequired
                            : dict.form.namePlaceholderOptional
                        }
                        className="field-input"
                      />
                    </div>

                    {showPollOption && (
                      <div>
                        <label className="field-label">
                          {dict.form.pollGuessLabel}
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => setPollGuess('BOY')}
                            className={`py-2 px-2 text-xs font-medium rounded-lg border transition ${
                              pollGuess === 'BOY'
                                ? 'border-dusty-blue bg-dusty-blue-light text-dusty-blue'
                                : 'border-warm-border bg-white text-charcoal-600 hover:bg-stone-50'
                            }`}
                          >
                            {gendersDict.boy}
                          </button>
                          <button
                            type="button"
                            onClick={() => setPollGuess('GIRL')}
                            className={`py-2 px-2 text-xs font-medium rounded-lg border transition ${
                              pollGuess === 'GIRL'
                                ? 'border-dusty-rose bg-dusty-rose-light text-dusty-rose'
                                : 'border-warm-border bg-white text-charcoal-600 hover:bg-stone-50'
                            }`}
                          >
                            {gendersDict.girl}
                          </button>
                          <button
                            type="button"
                            onClick={() => setPollGuess('')}
                            className={`py-2 px-2 text-xs font-medium rounded-lg border transition ${
                              pollGuess === ''
                                ? 'border-charcoal-900 bg-charcoal-900 text-white'
                                : 'border-warm-border bg-white text-charcoal-400 hover:bg-stone-50'
                            }`}
                          >
                            {dict.form.noGuess}
                          </button>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="field-label">
                        {dict.form.messageLabel}
                      </label>
                      <textarea
                        rows={3}
                        value={payerMessage}
                        onChange={(e) => setPayerMessage(e.target.value)}
                        placeholder={dict.form.messagePlaceholder}
                        className="field-input h-auto py-3 min-h-[96px] resize-none"
                      />
                    </div>

                    {isRaffleActive ? (
                      <div className="space-y-3 pt-2 border-t border-warm-border/60">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="field-label">
                              {dict.form.emailLabel}
                            </label>
                            <input
                              type="email"
                              value={payerEmail}
                              onChange={(e) => setPayerEmail(e.target.value)}
                              placeholder={dict.form.emailPlaceholderRaffle}
                              className="field-input"
                            />
                          </div>

                          <div>
                            <label className="field-label">
                              {dict.form.whatsappLabel}
                            </label>
                            <input
                              type="tel"
                              maxLength={15}
                              value={payerPhone}
                              onChange={(e) => setPayerPhone(formatPhone(e.target.value))}
                              placeholder="(11) 99999-9999"
                              className="field-input"
                            />
                          </div>
                        </div>

                        <p className="t-caption">
                          {dict.form.raffleContactHint}
                        </p>

                        <div>
                          <label className="field-label">
                            {dict.form.cpfOptionalLabel}
                          </label>
                          <input
                            type="text"
                            maxLength={14}
                            value={payerCpf}
                            onChange={(e) => setPayerCpf(formatCpf(e.target.value))}
                            placeholder="000.000.000-00"
                            className="field-input tabular-nums"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="pt-2 border-t border-warm-border/60">
                        <button
                          type="button"
                          onClick={() => setShowContactFields((prev) => !prev)}
                          className="w-full flex items-center justify-between text-left text-xs text-charcoal-600 hover:text-charcoal-900 py-1 transition"
                        >
                          <span>
                            {dict.form.optionalContactToggle}{' '}
                            <span className="text-charcoal-400">{dict.form.optionalContactHint}</span>
                          </span>
                          {showContactFields ? (
                            <ChevronUp className="w-4 h-4 shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 shrink-0" />
                          )}
                        </button>

                        {showContactFields && (
                          <div className="mt-3 space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="field-label">
                                  {dict.form.yourEmailLabel}
                                </label>
                                <input
                                  type="email"
                                  value={payerEmail}
                                  onChange={(e) => setPayerEmail(e.target.value)}
                                  placeholder={dict.form.yourEmailPlaceholder}
                                  className="field-input"
                                />
                              </div>

                              <div>
                                <label className="field-label">
                                  {dict.form.yourCpfLabel}
                                </label>
                                <input
                                  type="text"
                                  maxLength={14}
                                  value={payerCpf}
                                  onChange={(e) => setPayerCpf(formatCpf(e.target.value))}
                                  placeholder="000.000.000-00"
                                  className="field-input tabular-nums"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="field-label">
                                {dict.form.whatsappLabel}
                              </label>
                              <input
                                type="tel"
                                maxLength={15}
                                value={payerPhone}
                                onChange={(e) => setPayerPhone(formatPhone(e.target.value))}
                                placeholder="(11) 99999-9999"
                                className="field-input"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-md btn-primary w-full"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{dict.form.processingButton}</span>
                      </>
                    ) : paymentMethod === 'PIX' ? (
                      dict.form.submitPixButton
                    ) : (
                      dict.form.submitCardButton
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-xs text-charcoal-400 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-stone-500" />
                    <span>{dict.form.securityFooter}</span>
                  </div>
                </form>
              </div>
            )}

            {step === 'PIX' && (
              <div className="p-6 sm:p-8 text-center max-h-[90vh] overflow-y-auto">
                <span className="t-caption font-semibold block mb-1">
                  {dict.pixStep.eyebrow}
                </span>
                <h3 className="t-h3 mb-1">
                  {dict.pixStep.title}
                </h3>
                <p className="t-body mb-6">
                  {dict.pixStep.subtitle}
                </p>

                {qrCodeBase64 && (
                  <div className="mx-auto w-48 h-48 bg-white p-2 rounded-lg border border-warm-border shadow-subtle mb-6 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={qrCodeBase64} alt={dict.pixStep.qrAlt} className="w-full h-full object-contain" />
                  </div>
                )}

                <div className="mb-6">
                  <button
                    onClick={handleCopyPix}
                    className="btn btn-md btn-primary w-full"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{dict.pixStep.copiedButton}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{dict.pixStep.copyButton}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-charcoal-600 bg-cream-100/70 py-2.5 px-4 rounded-lg border border-warm-border mb-3">
                  <span className="w-2 h-2 rounded-full bg-stone-500 animate-pulse" />
                  <span>{dict.pixStep.waitingText}</span>
                </div>

                {error && (
                  <div className="mb-3 p-2.5 rounded-lg bg-cream-100 text-charcoal-700 text-sm border border-warm-border flex items-center justify-center gap-2">
                    <AlertCircle className="w-4 h-4 text-stone-500 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleManualCheck}
                  disabled={checkingPayment}
                  className="btn btn-md btn-secondary w-full mb-4"
                >
                  {checkingPayment ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{dict.pixStep.checkingButton}</span>
                    </>
                  ) : (
                    <span>{dict.pixStep.manualCheckButton}</span>
                  )}
                </button>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-warm-border">
                  <button
                    type="button"
                    onClick={() => setStep('FORM')}
                    className="btn btn-sm btn-ghost"
                  >
                    {dict.pixStep.changeDataButton}
                  </button>
                </div>
              </div>
            )}

            {step === 'CARD_BRICK' && (
              <div className="p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
                <div className="text-center mb-6">
                  <span className="t-caption font-semibold block mb-1">
                    {dict.cardStep.eyebrow}
                  </span>
                  <h3 className="t-h3">
                    {dict.cardStep.title}
                  </h3>
                  <p className="t-body mt-1">
                    {dict.cardStep.totalPrefix}{' '}
                    <strong className="font-semibold text-charcoal-900 tabular-nums">
                      {formatCurrency(feeCalculation.chargeAmount)}
                    </strong>
                  </p>
                </div>

                {error && (
                  <div className="mb-4 p-3 rounded-xl bg-dusty-rose-light text-dusty-rose text-sm border border-dusty-rose/30 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {hasPublicKey && readyPublicKey === effectivePublicKey ? (
                  <div className="relative min-h-[300px]">
                    {cardProcessing && (
                      <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] flex flex-col items-center justify-center z-10 text-sm text-charcoal-700">
                        <Loader2 className="w-6 h-6 animate-spin text-charcoal-800 mb-2" />
                        <span className="font-medium">{dict.cardStep.processingOperator}</span>
                      </div>
                    )}

                    {!cardBrickReady && (
                      <div className="absolute inset-0 z-10 bg-white flex flex-col items-center justify-center py-12 text-sm text-charcoal-500">
                        <Loader2 className="w-6 h-6 animate-spin text-charcoal-400 mb-2" />
                        <span>{dict.cardStep.loadingBrick}</span>
                      </div>
                    )}

                    <div className={cardBrickReady ? 'opacity-100' : 'opacity-0 pointer-events-none'}>
                      <CardPayment
                        key={`${effectivePublicKey}-${mpLocale}`}
                        initialization={cardInitialization}
                        customization={cardCustomization}
                        onSubmit={stableCardOnSubmit}
                        onReady={stableCardOnReady}
                        onError={stableCardOnError}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="bg-cream-100/60 p-5 rounded-2xl border border-warm-border text-center space-y-4">
                    <div className="w-10 h-10 rounded-full bg-cream-200 text-charcoal-700 mx-auto flex items-center justify-center">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="t-h3">
                        {dict.cardStep.unavailableTitle}
                      </h4>
                      <p className="t-body mt-1 max-w-sm mx-auto">
                        {dict.cardStep.unavailableDescription}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep('FORM')}
                      className="btn btn-md btn-primary w-full"
                    >
                      {dict.cardStep.backToPixCta}
                    </button>
                  </div>
                )}

                <div className="mt-5 pt-3 border-t border-warm-border flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setStep('FORM')}
                    className="btn btn-sm btn-ghost"
                  >
                    {dict.cardStep.backChoosePix}
                  </button>
                  <div className="flex items-center gap-1 text-xs text-charcoal-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-stone-500" />
                    <span>{dict.cardStep.encryptedBadge}</span>
                  </div>
                </div>
              </div>
            )}

            {step === 'SUCCESS' && (
              <div className="p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-cream-100 text-charcoal-900 mx-auto flex items-center justify-center mb-4 border border-warm-border">
                  <Check className="w-6 h-6 stroke-[2.5]" />
                </div>

                {isDemo && (
                  <span className="badge mb-3 bg-cream-100 border border-warm-border text-charcoal-600">
                    {dict.successStep.demoBadge}
                  </span>
                )}

                <h3 className="t-h3 mb-2">
                  {dict.successStep.title}
                </h3>

                <p className="t-body max-w-sm mx-auto mb-6">
                  {payerMessage.trim()
                    ? dict.successStep.bodyWithMessage
                    : dict.successStep.bodyWithoutMessage}
                </p>

                {raffleTicketNumber !== null && (
                  <div className="mb-6 mx-auto max-w-xs rounded-2xl bg-cream-50 border-2 border-terracotta/40 p-4 shadow-subtle">
                    <span className="t-caption font-semibold text-terracotta block mb-1">
                      {dict.successStep.raffleBadge}
                    </span>
                    <strong className="t-metric block my-1">
                      Nº #{String(raffleTicketNumber).padStart(3, '0')}
                    </strong>
                    <p className="t-caption mt-1">
                      {dict.successStep.raffleParticipating}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-warm-border/70 text-xs font-medium text-terracotta">
                      {isValidEmail(payerEmail)
                        ? t(dict.successStep.raffleCopySent, { email: payerEmail.trim() })
                        : dict.successStep.raffleScreenshotHint}
                    </div>
                  </div>
                )}

                <button
                  onClick={handleClose}
                  className="btn btn-md btn-primary"
                >
                  {dict.successStep.backButton}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
