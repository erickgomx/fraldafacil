'use client';

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Save,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Unlink,
  ArrowRight,
  Loader2,
  ImagePlus,
  Trash2,
  Upload,
  Check,
  Lock,
  Zap,
  Sparkles,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import LocationPickerModal, { buildGoogleMapsAppUrl } from '@/components/LocationPickerModal';
import { useI18n } from '@/components/LanguageProvider';
import { painelDict } from '@/lib/i18n/dictionaries/painel';
import { commonDict } from '@/lib/i18n/dictionaries/common';

type ConfigTab = 'page' | 'payments' | 'extras';

async function compressCoverImage(file: File, readErrorMsg: string): Promise<File> {
  const MAX_DIMENSION = 1400;
  const QUALITY = 0.82;

  if (typeof window === 'undefined' || !file.type.startsWith('image/')) {
    return file;
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(readErrorMsg));
      el.src = objectUrl;
    });

    const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width || 1, img.height || 1));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;

    ctx.drawImage(img, 0, 0, width, height);

    const toBlob = (mime: string) =>
      new Promise<Blob | null>((resolve) => canvas.toBlob((b) => resolve(b), mime, QUALITY));

    let blob = await toBlob('image/webp');
    let ext = 'webp';
    let outMime = 'image/webp';

    if (!blob || blob.type !== 'image/webp') {
      blob = await toBlob('image/jpeg');
      ext = 'jpg';
      outMime = 'image/jpeg';
    }

    if (!blob) return file;

    if (file.size <= 3 * 1024 * 1024 && blob.size > file.size && scale === 1) {
      return file;
    }

    const baseName = file.name.replace(/\.[^.]+$/, '') || 'capa';
    return new File([blob], `${baseName}.${ext}`, { type: outMime });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

interface ConfigClientProps {
  event: {
    id: string;
    eventType?: string;
    parentsNames: string;
    babyName: string | null;
    boyName?: string | null;
    girlName?: string | null;
    eventDate: string;
    eventTime?: string | null;
    eventLocation?: string | null;
    eventLocationUrl?: string | null;
    diaperGoal?: number | null;
    allowFreeMessages?: boolean;
    coverImageUrl?: string | null;
    storyMessage: string | null;
    pixKey: string | null;
    mpConnected?: boolean;
    mpUserId?: string | null;
    feePayer?: 'GUEST' | 'PARENTS';
    raffleEnabled?: boolean;
    rafflePrize?: string | null;
    raffleDrawnAt?: string | null;
  };
}

export default function ConfigClient({ event }: ConfigClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, t } = useI18n();
  const dict = painelDict[locale].config;
  const eventTypesShort = commonDict[locale].eventTypes.short;
  const orJoiner = locale === 'en' ? 'or' : locale === 'es' ? 'o' : 'ou';

  const initialTab: ConfigTab = (() => {
    const paramTab = searchParams?.get('tab');
    if (
      paramTab === 'payments' ||
      searchParams?.get('oauth_success') === 'true' ||
      Boolean(searchParams?.get('error'))
    ) {
      return 'payments';
    }
    if (paramTab === 'extras') return 'extras';
    if (paramTab === 'page') return 'page';
    return event.mpConnected ? 'page' : 'payments';
  })();

  const [activeTab, setActiveTab] = useState<ConfigTab>(initialTab);

  useEffect(() => {
    if (!searchParams) return;
    const paramTab = searchParams.get('tab');
    if (
      paramTab === 'payments' ||
      searchParams.get('oauth_success') === 'true' ||
      Boolean(searchParams.get('error'))
    ) {
      setActiveTab('payments');
    } else if (paramTab === 'extras') {
      setActiveTab('extras');
    } else if (paramTab === 'page') {
      setActiveTab('page');
    }
  }, [searchParams]);

  const initialEventType = (
    event.eventType === 'FRALDA' || event.eventType === 'AMBOS' ? event.eventType : 'REVELACAO'
  ) as 'REVELACAO' | 'FRALDA' | 'AMBOS';

  const [eventType, setEventType] = useState<'REVELACAO' | 'FRALDA' | 'AMBOS'>(initialEventType);
  const [parentsNames, setParentsNames] = useState(event.parentsNames);
  const [noNameYet, setNoNameYet] = useState(!event.babyName && !event.boyName && !event.girlName);
  const [babyName, setBabyName] = useState(event.babyName || '');
  const [boyName, setBoyName] = useState(event.boyName || '');
  const [girlName, setGirlName] = useState(event.girlName || '');
  const [eventDate, setEventDate] = useState(event.eventDate.split('T')[0] || '');
  const [eventTime, setEventTime] = useState(event.eventTime || '');
  const [eventLocation, setEventLocation] = useState(event.eventLocation || '');
  const [eventLocationUrl, setEventLocationUrl] = useState(event.eventLocationUrl || '');
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [showCustomLocationUrl, setShowCustomLocationUrl] = useState(
    Boolean(
      event.eventLocationUrl &&
        !event.eventLocationUrl.includes('google.com/maps') &&
        !event.eventLocationUrl.includes('maps.google.com')
    )
  );
  const [diaperGoal, setDiaperGoal] = useState(
    event.diaperGoal !== null && event.diaperGoal !== undefined ? String(event.diaperGoal) : ''
  );
  const [allowFreeMessages, setAllowFreeMessages] = useState(
    event.allowFreeMessages ?? true
  );
  const [storyMessage, setStoryMessage] = useState(event.storyMessage || '');
  const [pixKey, setPixKey] = useState(event.pixKey || '');
  const [feePayer, setFeePayer] = useState<'GUEST' | 'PARENTS'>(event.feePayer || 'GUEST');
  const [mpConnected, setMpConnected] = useState(Boolean(event.mpConnected));
  const [raffleEnabled, setRaffleEnabled] = useState(Boolean(event.raffleEnabled));
  const [rafflePrize, setRafflePrize] = useState(event.rafflePrize || '');
  const isRaffleLocked = Boolean(event.raffleDrawnAt);

  const [coverImageUrl, setCoverImageUrl] = useState<string | null>(event.coverImageUrl || null);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [removingCover, setRemovingCover] = useState(false);
  const [coverNotice, setCoverNotice] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);

  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const [loading, setLoading] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [oauthNotice, setOauthNotice] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!searchParams) return;
    if (searchParams.get('oauth_success') === 'true') {
      setOauthNotice({
        type: 'success',
        message: dict.oauthMessages.success,
      });
      setMpConnected(true);
    } else if (searchParams.get('error')) {
      const err = searchParams.get('error') || '';
      const message =
        dict.oauthMessages[err as keyof typeof dict.oauthMessages] ||
        dict.oauthMessages.fallback;
      setOauthNotice({
        type: 'error',
        message,
      });
    }
  }, [searchParams, dict]);

  const currentPayload = useMemo(() => {
    const resolvedBoy = noNameYet || eventType === 'FRALDA' ? null : boyName.trim() || null;
    const resolvedGirl = noNameYet || eventType === 'FRALDA' ? null : girlName.trim() || null;

    let resolvedBaby: string | null = null;
    if (!noNameYet) {
      if (eventType === 'FRALDA') {
        resolvedBaby = babyName.trim() || null;
      } else if (resolvedBoy && resolvedGirl) {
        resolvedBaby = `${resolvedBoy} ${orJoiner} ${resolvedGirl}`;
      } else {
        resolvedBaby = resolvedBoy || resolvedGirl || babyName.trim() || null;
      }
    }

    return {
      id: event.id,
      eventType,
      parentsNames,
      babyName: resolvedBaby,
      boyName: resolvedBoy,
      girlName: resolvedGirl,
      eventDate: eventDate || undefined,
      eventTime: eventTime.trim() || null,
      eventLocation: eventLocation.trim() || null,
      eventLocationUrl: eventLocationUrl.trim() || null,
      diaperGoal:
        diaperGoal.trim() !== '' && Number.isFinite(Number(diaperGoal)) && Number(diaperGoal) > 0
          ? Math.round(Number(diaperGoal))
          : null,
      allowFreeMessages,
      storyMessage,
      pixKey,
      feePayer,
      ...(!isRaffleLocked && {
        raffleEnabled,
        rafflePrize: raffleEnabled ? rafflePrize : null,
      }),
    };
  }, [
    event.id,
    eventType,
    parentsNames,
    noNameYet,
    babyName,
    boyName,
    girlName,
    orJoiner,
    eventDate,
    eventTime,
    eventLocation,
    eventLocationUrl,
    diaperGoal,
    allowFreeMessages,
    storyMessage,
    pixKey,
    feePayer,
    isRaffleLocked,
    raffleEnabled,
    rafflePrize,
  ]);

  const serializedPayload = useMemo(() => JSON.stringify(currentPayload), [currentPayload]);
  const lastSavedPayloadRef = useRef<string>(serializedPayload);
  const hasUnsavedChanges = serializedPayload !== lastSavedPayloadRef.current;

  const saveChanges = useCallback(
    async (payloadToSave = currentPayload, serialized = serializedPayload) => {
      if (!payloadToSave.parentsNames || !payloadToSave.parentsNames.trim()) {
        setError(dict.parentsRequiredError);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const res = await fetch('/api/events', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: serialized,
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || dict.saveErrorFallback);
        }

        lastSavedPayloadRef.current = serialized;
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3500);
        router.refresh();
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError(dict.genericError);
        }
      } finally {
        setLoading(false);
      }
    },
    [
      currentPayload,
      serializedPayload,
      router,
      dict.parentsRequiredError,
      dict.saveErrorFallback,
      dict.genericError,
    ]
  );

  const handleDisconnectMP = async () => {
    if (!confirm(dict.confirmDisconnectMP)) {
      return;
    }
    setDisconnecting(true);
    try {
      const res = await fetch('/api/auth/mercadopago/disconnect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'DISCONNECT', eventId: event.id }),
      });
      if (res.ok) {
        setMpConnected(false);
        router.refresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setDisconnecting(false);
    }
  };

  const handleCoverFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setCoverNotice(null);
    setUploadingCover(true);
    try {
      const processed = await compressCoverImage(file, dict.imageReadError);
      if (processed.size > 3 * 1024 * 1024) {
        throw new Error(dict.coverMaxSizeError);
      }

      const formData = new FormData();
      formData.append('eventId', event.id);
      formData.append('file', processed);

      const res = await fetch('/api/events/cover', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || dict.coverUploadErrorFallback);
      }

      setCoverImageUrl(data.coverImageUrl || null);
      setCoverNotice({
        type: 'success',
        message: dict.coverUploadSuccess,
      });
      router.refresh();
    } catch (err: unknown) {
      setCoverNotice({
        type: 'error',
        message: err instanceof Error ? err.message : dict.coverUploadGenericError,
      });
    } finally {
      setUploadingCover(false);
    }
  };

  const handleRemoveCover = async () => {
    if (!coverImageUrl) return;
    if (!confirm(dict.confirmRemoveCover)) return;

    setRemovingCover(true);
    setCoverNotice(null);
    try {
      const res = await fetch(`/api/events/cover?eventId=${encodeURIComponent(event.id)}`, {
        method: 'DELETE',
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || dict.coverRemoveErrorFallback);
      }

      setCoverImageUrl(null);
      setCoverNotice({
        type: 'success',
        message: dict.coverRemovedSuccess,
      });
      router.refresh();
    } catch (err: unknown) {
      setCoverNotice({
        type: 'error',
        message: err instanceof Error ? err.message : dict.coverRemoveGenericError,
      });
    } finally {
      setRemovingCover(false);
    }
  };

  const handleDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deletePassword) {
      setDeleteError(dict.deleteAccountPasswordRequired);
      return;
    }

    setDeletingAccount(true);
    setDeleteError('');
    try {
      const res = await fetch('/api/auth/account', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: deletePassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || dict.deleteAccountErrorFallback);
      }

      window.location.href = '/';
    } catch (err: unknown) {
      setDeleteError(err instanceof Error ? err.message : dict.deleteAccountGenericError);
    } finally {
      setDeletingAccount(false);
    }
  };

  const handleSelectEventType = (nextType: 'REVELACAO' | 'FRALDA' | 'AMBOS') => {
    if (nextType === 'FRALDA' && !babyName && (boyName || girlName)) {
      const combined =
        boyName && girlName
          ? `${boyName.trim()} ${orJoiner} ${girlName.trim()}`
          : (boyName || girlName).trim();
      setBabyName(combined);
    }
    setEventType(nextType);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      {/* Cabeçalho e Abas */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="t-h1">
              {dict.pageTitle}
            </h1>
            <p className="t-body mt-0.5">{dict.pageSubtitle}</p>
          </div>

          {success && (
            <span className="badge text-emerald-700 bg-emerald-50 border border-emerald-200 self-start sm:self-auto shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {dict.savedBadge}
            </span>
          )}
        </div>

        <div className="inline-flex flex-wrap p-1 rounded-xl bg-white border border-warm-border shadow-subtle gap-1 w-full sm:w-auto">
          {(
            [
              { id: 'page', label: dict.tabs.page },
              { id: 'payments', label: dict.tabs.payments },
              { id: 'extras', label: dict.tabs.extras },
            ] as const
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                  isSelected
                    ? 'bg-charcoal-900 text-white shadow-xs'
                    : 'text-charcoal-600 hover:text-charcoal-900 hover:bg-cream-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {oauthNotice && (
        <div
          className={`p-4 rounded-xl text-sm border flex items-start gap-3 ${
            oauthNotice.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : oauthNotice.type === 'error'
              ? 'bg-dusty-rose-light text-dusty-rose border-dusty-rose/30'
              : 'bg-cream-100 text-charcoal-700 border-warm-border'
          }`}
        >
          {oauthNotice.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 text-stone-600 shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <span className="font-semibold block mb-0.5">
              {oauthNotice.type === 'success' ? dict.oauthSuccessTitle : dict.oauthWarningTitle}
            </span>
            <span className="leading-relaxed">{oauthNotice.message}</span>
          </div>
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-xl bg-dusty-rose-light text-dusty-rose text-sm border border-dusty-rose/30 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ABA 1: MINHA PÁGINA */}
      {activeTab === 'page' && (
        <div className="space-y-6">
          {/* Foto de Capa */}
          <section className="card p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="t-h3">
                {dict.coverSection.title}
              </h2>
              <p className="t-body mt-0.5">
                {dict.coverSection.subtitle}
              </p>
            </div>

            {coverNotice && (
              <div
                className={`p-3 rounded-xl text-sm border flex items-center gap-2 ${
                  coverNotice.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-dusty-rose-light text-dusty-rose border-dusty-rose/30'
                }`}
              >
                {coverNotice.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{coverNotice.message}</span>
              </div>
            )}

            <input
              ref={coverInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleCoverFileSelected}
              className="hidden"
            />

            {coverImageUrl ? (
              <div className="space-y-3">
                <div className="relative w-full h-52 rounded-xl overflow-hidden border border-warm-border bg-cream-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={coverImageUrl}
                    alt={t(dict.coverSection.imageAlt, { parents: parentsNames })}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={uploadingCover || removingCover}
                    onClick={() => coverInputRef.current?.click()}
                    className="btn btn-sm btn-primary"
                  >
                    {uploadingCover ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{dict.coverSection.uploading}</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>{dict.coverSection.changePhoto}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={uploadingCover || removingCover}
                    onClick={handleRemoveCover}
                    className="btn btn-sm btn-secondary text-dusty-rose border-dusty-rose/30 hover:bg-dusty-rose-light"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>
                      {removingCover
                        ? dict.coverSection.removing
                        : dict.coverSection.removePhoto}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                disabled={uploadingCover}
                onClick={() => coverInputRef.current?.click()}
                className="w-full py-7 px-4 rounded-xl border-2 border-dashed border-warm-border bg-cream-50/50 hover:bg-cream-100/70 transition flex flex-col items-center justify-center text-center gap-2 disabled:opacity-60"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-warm-border text-charcoal-700 flex items-center justify-center shadow-subtle">
                  {uploadingCover ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <ImagePlus className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <span className="text-sm font-medium text-charcoal-900 block">
                    {uploadingCover
                      ? dict.coverSection.emptyUploading
                      : dict.coverSection.emptyPrompt}
                  </span>
                  <span className="t-caption block mt-0.5">
                    {dict.coverSection.emptyHint}
                  </span>
                </div>
              </button>
            )}
          </section>

          {/* Dados do Chá */}
          <section className="card p-5 sm:p-6 space-y-5">
            <h2 className="t-h3">
              {dict.eventForm.detailsTitle}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="field-label">
                  {dict.eventForm.eventTypeLabel}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'REVELACAO', label: eventTypesShort.REVELACAO },
                    { id: 'FRALDA', label: eventTypesShort.FRALDA },
                    { id: 'AMBOS', label: eventTypesShort.AMBOS },
                  ].map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() =>
                        handleSelectEventType(type.id as 'REVELACAO' | 'FRALDA' | 'AMBOS')
                      }
                      className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded-xl border text-center transition ${
                        eventType === type.id
                          ? 'border-charcoal-900 bg-charcoal-900 text-white shadow-subtle'
                          : 'border-warm-border bg-white text-charcoal-600 hover:bg-cream-50'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="field-label">
                  {dict.eventForm.parentsNamesLabel}
                </label>
                <input
                  type="text"
                  required
                  value={parentsNames}
                  onChange={(e) => setParentsNames(e.target.value)}
                  className="field-input"
                />
              </div>

              {/* Nome do bebê adaptado ao tipo de evento */}
              <div className="pt-2 border-t border-warm-border/70 space-y-3">
                <div>
                  <h3 className="text-sm font-medium text-charcoal-900">
                    {dict.eventForm.babyIdentityTitle}
                  </h3>
                  <p className="t-caption mt-0.5">
                    {eventType === 'FRALDA'
                      ? dict.eventForm.babyIdentityHintSimple
                      : dict.eventForm.babyIdentityHintReveal}
                  </p>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer select-none py-1">
                  <input
                    type="checkbox"
                    checked={noNameYet}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setNoNameYet(checked);
                      if (checked) {
                        setBabyName('');
                        setBoyName('');
                        setGirlName('');
                      }
                    }}
                    className="mt-0.5 h-4 w-4 rounded border-warm-border text-charcoal-900 focus:ring-charcoal-900 cursor-pointer accent-charcoal-900"
                  />
                  <div>
                    <span className="text-sm font-medium text-charcoal-900 block">
                      {dict.eventForm.noNameTitle}
                    </span>
                    <span className="t-caption block">
                      {t(dict.eventForm.noNameHint, {
                        parents: parentsNames || dict.eventForm.noNameDefaultParents,
                      })}
                    </span>
                  </div>
                </label>

                {!noNameYet &&
                  (eventType === 'FRALDA' ? (
                    <div>
                      <label className="field-label">
                        {dict.eventForm.singleBabyLabel}
                      </label>
                      <input
                        type="text"
                        value={babyName}
                        onChange={(e) => setBabyName(e.target.value)}
                        placeholder={dict.eventForm.singleBabyPlaceholder}
                        className="field-input"
                      />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="field-label text-dusty-blue">
                          {dict.eventForm.boyLabel}
                        </label>
                        <input
                          type="text"
                          value={boyName}
                          onChange={(e) => setBoyName(e.target.value)}
                          placeholder={dict.eventForm.boyPlaceholder}
                          className="field-input border-dusty-blue/35 focus:border-dusty-blue focus:ring-dusty-blue/15"
                        />
                      </div>

                      <div>
                        <label className="field-label text-dusty-rose">
                          {dict.eventForm.girlLabel}
                        </label>
                        <input
                          type="text"
                          value={girlName}
                          onChange={(e) => setGirlName(e.target.value)}
                          placeholder={dict.eventForm.girlPlaceholder}
                          className="field-input border-dusty-rose/35 focus:border-dusty-rose focus:ring-dusty-rose/15"
                        />
                      </div>
                    </div>
                  ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="field-label">
                    {dict.eventForm.eventDateLabel}
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="field-input"
                  />
                </div>

                <div>
                  <label className="field-label">Horário (opcional)</label>
                  <input
                    type="text"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    placeholder="Ex: 15h às 19h"
                    className="field-input"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="field-label">Local / Endereço (opcional)</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="Ex: Salão de Festas ou Rua Augusta, 1500"
                      className="field-input flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => setIsLocationModalOpen(true)}
                      className="btn btn-md btn-secondary shrink-0 px-4"
                    >
                      <MapPin className="w-4 h-4 text-terracotta" />
                      <span>Selecionar no mapa</span>
                    </button>
                  </div>
                </div>

                <div className="rounded-xl bg-cream-50/80 dark:bg-[#25202B] border border-warm-border/70 dark:border-[#3A3342] p-3 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-charcoal-800 dark:text-stone-200">
                      {eventLocationUrl
                        ? 'Localização vinculada para abrir no app do Maps'
                        : eventLocation.trim()
                          ? 'Os convidados poderão abrir o endereço no app do Maps'
                          : 'Use o mapa gratuito para marcar o ponto exato do evento'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {(eventLocationUrl || eventLocation.trim()) && (
                      <a
                        href={eventLocationUrl || buildGoogleMapsAppUrl(eventLocation.trim())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#201D25] border border-warm-border dark:border-[#3F3848] px-3 py-1.5 text-xs font-semibold text-terracotta hover:bg-cream-100 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Abrir no Maps</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowCustomLocationUrl((prev) => !prev)}
                      className="text-xs font-medium text-charcoal-500 hover:text-charcoal-900 underline underline-offset-2 cursor-pointer"
                    >
                      {showCustomLocationUrl ? 'Ocultar link de Live' : 'É evento online / Live?'}
                    </button>
                  </div>
                </div>

                {showCustomLocationUrl && (
                  <div>
                    <label className="field-label">Link da Live / Transmissão (opcional)</label>
                    <input
                      type="url"
                      value={eventLocationUrl}
                      onChange={(e) => setEventLocationUrl(e.target.value)}
                      placeholder="https://meet.google.com/... ou https://youtube.com/..."
                      className="field-input"
                    />
                  </div>
                )}
              </div>

              <LocationPickerModal
                isOpen={isLocationModalOpen}
                initialQuery={eventLocation}
                onClose={() => setIsLocationModalOpen(false)}
                onSelect={({ address, mapsUrl }) => {
                  setEventLocation(address);
                  setEventLocationUrl(mapsUrl);
                  setShowCustomLocationUrl(false);
                }}
              />

              <div>
                <label className="field-label">Meta de pacotes de fralda (opcional)</label>
                <input
                  type="number"
                  min={1}
                  max={1000}
                  value={diaperGoal}
                  onChange={(e) => setDiaperGoal(e.target.value)}
                  placeholder="Ex: 50"
                  className="field-input"
                />
                <p className="t-caption mt-1">
                  Exibe uma barra de progresso discreta na página pública para motivar os convidados.
                </p>
              </div>

              <div className="pt-2 border-t border-warm-border/70 flex items-start justify-between gap-4">
                <div>
                  <span className="text-sm font-medium text-charcoal-900 block">
                    Permitir recados sem precisar presentear
                  </span>
                  <span className="t-caption block mt-0.5">
                    Convidados podem deixar uma mensagem de carinho no mural mesmo sem comprar um presente.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setAllowFreeMessages((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors mt-0.5 cursor-pointer ${
                    allowFreeMessages ? 'bg-charcoal-900' : 'bg-stone-200'
                  }`}
                  aria-label="Permitir recados sem precisar presentear"
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      allowFreeMessages ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div>
                <label className="field-label">
                  {dict.eventForm.welcomeMessageLabel}
                </label>
                <textarea
                  rows={3}
                  value={storyMessage}
                  onChange={(e) => setStoryMessage(e.target.value)}
                  className="field-input h-auto py-3 min-h-[96px] resize-none leading-relaxed"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-warm-border/70 flex justify-end">
              <button
                type="button"
                disabled={loading || !hasUnsavedChanges}
                onClick={() => void saveChanges()}
                className="btn btn-md btn-primary"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>
                  {loading ? dict.eventForm.savingButton : dict.eventForm.saveChangesButton}
                </span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ABA 2: RECEBIMENTO E TAXAS */}
      {activeTab === 'payments' && (
        <div className="space-y-6">
          {/* Mercado Pago */}
          <section className="card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="t-h3">
                {dict.mpSection.title}
              </h2>
              {mpConnected ? (
                <span className="badge text-emerald-700 bg-emerald-50 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {dict.mpSection.connectedBadge}
                </span>
              ) : (
                <span className="badge text-amber-800 bg-amber-50 border border-amber-200">
                  {dict.mpSection.pendingBadge}
                </span>
              )}
            </div>

            <p className="t-body">
              {dict.mpSection.subtitle}
            </p>

            {mpConnected ? (
              <div className="pt-2 border-t border-warm-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-charcoal-900">
                        {dict.mpSection.readyTitle}
                      </span>
                      {event.mpUserId && (
                        <span className="t-caption tabular-nums">
                          {t(dict.mpSection.accountIdLabel, { id: event.mpUserId })}
                        </span>
                      )}
                    </div>
                    <p className="t-caption mt-0.5">
                      {dict.mpSection.readyDescription}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDisconnectMP}
                  disabled={disconnecting}
                  className="btn btn-sm btn-secondary text-dusty-rose border-dusty-rose/30 hover:bg-dusty-rose-light shrink-0 self-start sm:self-center"
                >
                  <Unlink className="w-4 h-4" />
                  <span>
                    {disconnecting
                      ? dict.mpSection.disconnecting
                      : dict.mpSection.disconnectButton}
                  </span>
                </button>
              </div>
            ) : (
              <div className="pt-2 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-cream-50/80 border border-warm-border space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#009EE3]/15 text-[#007eb5] text-xs font-bold flex items-center justify-center">
                        1
                      </span>
                      <Lock className="w-4 h-4 text-emerald-600" />
                    </div>
                    <strong className="text-sm font-semibold text-charcoal-900 block">
                      Conexão 100% segura
                    </strong>
                    <p className="t-caption leading-relaxed">
                      Você autoriza direto no ambiente oficial do Mercado Pago. Nós nunca vemos sua senha nem movimentamos sua conta.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-cream-50/80 border border-warm-border space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#009EE3]/15 text-[#007eb5] text-xs font-bold flex items-center justify-center">
                        2
                      </span>
                      <Zap className="w-4 h-4 text-amber-600" />
                    </div>
                    <strong className="text-sm font-semibold text-charcoal-900 block">
                      Recebimento instantâneo
                    </strong>
                    <p className="t-caption leading-relaxed">
                      Cada presente pago via Pix ou cartão cai direto no seu saldo do Mercado Pago para sacar via Pix quando quiser.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-cream-50/80 border border-warm-border space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#009EE3]/15 text-[#007eb5] text-xs font-bold flex items-center justify-center">
                        3
                      </span>
                      <Sparkles className="w-4 h-4 text-terracotta" />
                    </div>
                    <strong className="text-sm font-semibold text-charcoal-900 block">
                      Página liberada na hora
                    </strong>
                    <p className="t-caption leading-relaxed">
                      Assim que concluir, você volta automaticamente para cá e seus convidados já podem presentear.
                    </p>
                  </div>
                </div>

                <div>
                  <a
                    href={`/api/auth/mercadopago/connect?eventId=${event.id}`}
                    className="btn btn-md bg-[#009EE3] hover:bg-[#0082ba] text-white shadow-subtle group w-full sm:w-auto"
                  >
                    <span>{dict.mpSection.connectButton}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>

                <div className="pt-3 border-t border-warm-border/70 text-xs text-charcoal-600 space-y-1">
                  <p className="font-medium text-charcoal-800">{dict.mpSection.helpTitle}</p>
                  <ul className="list-disc pl-4 space-y-1 text-charcoal-500">
                    <li>{dict.mpSection.helpTip1}</li>
                    <li>{dict.mpSection.helpTip2}</li>
                  </ul>
                  <a
                    href="mailto:suporte@fralda.online?subject=Ajuda%20para%20conectar%20Mercado%20Pago%20-%20Fralda%20Online"
                    className="inline-block font-medium text-[#007eb5] hover:underline pt-1"
                  >
                    {dict.mpSection.helpSupportLink}
                  </a>
                </div>
              </div>
            )}
          </section>

          {/* Escolha das taxas */}
          <section className="card p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="t-h3">
                {dict.feesSection.title}
              </h2>
              <p className="t-body mt-0.5">
                {dict.feesSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFeePayer('GUEST')}
                className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                  feePayer === 'GUEST'
                    ? 'border-charcoal-900 bg-cream-50 shadow-subtle'
                    : 'border-warm-border bg-white hover:bg-cream-50/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-medium text-charcoal-900 inline-flex items-center gap-1.5">
                      {feePayer === 'GUEST' && <Check className="w-4 h-4 text-charcoal-900" />}
                      {dict.feesSection.guestTitle}
                    </span>
                    <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                      {dict.feesSection.recommendedBadge}
                    </span>
                  </div>
                  <p className="t-body">
                    {dict.feesSection.guestBody}
                  </p>
                </div>
                <span className="mt-3 t-caption font-medium block">
                  {dict.feesSection.guestExample}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFeePayer('PARENTS')}
                className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                  feePayer === 'PARENTS'
                    ? 'border-charcoal-900 bg-cream-50 shadow-subtle'
                    : 'border-warm-border bg-white hover:bg-cream-50/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-medium text-charcoal-900 inline-flex items-center gap-1.5">
                      {feePayer === 'PARENTS' && <Check className="w-4 h-4 text-charcoal-900" />}
                      {dict.feesSection.parentsTitle}
                    </span>
                  </div>
                  <p className="t-body">
                    {dict.feesSection.parentsBody}
                  </p>
                </div>
                <span className="mt-3 t-caption font-medium block">
                  {dict.feesSection.parentsExample}
                </span>
              </button>
            </div>

            <div className="pt-2">
              <label className="field-label">
                {dict.feesSection.pixKeyLabel}
              </label>
              <input
                type="text"
                value={pixKey}
                onChange={(e) => setPixKey(e.target.value)}
                placeholder={dict.feesSection.pixKeyPlaceholder}
                className="field-input"
              />
            </div>

            <div className="pt-2 border-t border-warm-border/70 flex justify-end">
              <button
                type="button"
                disabled={loading || !hasUnsavedChanges}
                onClick={() => void saveChanges()}
                className="btn btn-md btn-primary"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>{loading ? dict.savingButton : dict.saveChangesButton}</span>
              </button>
            </div>
          </section>
          )}
        </div>
      )}

      {/* ABA 3: SORTEIO E CONTA */}
      {activeTab === 'extras' && (
        <div className="space-y-6">
          {/* Sorteio (desativado) */}
          {false && (
          <section className="card p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="t-h3">
                  {dict.raffleSection.title}
                </h2>
                <p className="t-body mt-0.5">
                  {dict.raffleSection.subtitle}
                </p>
              </div>

              <button
                type="button"
                disabled={isRaffleLocked}
                onClick={() => setRaffleEnabled((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors mt-1 ${
                  isRaffleLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                } ${raffleEnabled ? 'bg-charcoal-900' : 'bg-stone-200'}`}
                aria-label={dict.raffleSection.toggleAria}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    raffleEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {raffleEnabled && (
              <div className="pt-3 border-t border-warm-border/70 space-y-2">
                <label className="field-label">
                  {dict.raffleSection.prizeLabel}
                </label>
                <input
                  type="text"
                  disabled={isRaffleLocked}
                  value={rafflePrize}
                  onChange={(e) => setRafflePrize(e.target.value)}
                  placeholder={dict.raffleSection.prizePlaceholder}
                  className="field-input bg-cream-50/40 focus:bg-white disabled:opacity-60"
                />
                {isRaffleLocked && (
                  <p className="text-xs text-amber-700">{dict.raffleSection.lockedNotice}</p>
                )}
              </div>
            )}

            <div className="pt-2 border-t border-warm-border/70 flex justify-end">
              <button
                type="button"
                disabled={loading || !hasUnsavedChanges}
                onClick={() => void saveChanges()}
                className="btn btn-md btn-primary"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>{loading ? dict.savingButton : dict.saveChangesButton}</span>
              </button>
            </div>
          </section>
          )}

          {/* Excluir conta */}
          <section className="card p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="t-h3">
                  {dict.deleteSection.title}
                </h2>
                <p className="t-body mt-0.5">
                  {dict.deleteSection.description}
                </p>
              </div>

              {!showDeleteAccount && (
                <button
                  type="button"
                  onClick={() => {
                    setShowDeleteAccount(true);
                    setDeleteError('');
                  }}
                  className="btn btn-sm btn-secondary text-dusty-rose border-dusty-rose/30 hover:bg-dusty-rose-light shrink-0 self-start sm:self-center"
                >
                  {dict.deleteSection.openButton}
                </button>
              )}
            </div>

            {showDeleteAccount && (
              <form
                onSubmit={handleDeleteAccount}
                className="p-4 rounded-xl bg-dusty-rose-light/50 border border-dusty-rose/30 space-y-3"
              >
                <p className="text-sm text-charcoal-800 leading-relaxed">
                  {dict.deleteSection.confirmPrompt}
                </p>

                {deleteError && (
                  <div className="p-2.5 rounded-lg bg-white border border-dusty-rose/40 text-sm text-dusty-rose">
                    {deleteError}
                  </div>
                )}

                <input
                  type="password"
                  required
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  placeholder={dict.deleteSection.passwordPlaceholder}
                  className="field-input focus:border-dusty-rose focus:ring-dusty-rose/15"
                />

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="submit"
                    disabled={deletingAccount}
                    className="btn btn-sm bg-rose-700 hover:bg-rose-800 text-white"
                  >
                    {deletingAccount
                      ? dict.deleteSection.deletingButton
                      : dict.deleteSection.confirmDeleteButton}
                  </button>
                  <button
                    type="button"
                    disabled={deletingAccount}
                    onClick={() => {
                      setShowDeleteAccount(false);
                      setDeletePassword('');
                      setDeleteError('');
                    }}
                    className="btn btn-sm btn-secondary"
                  >
                    {dict.deleteSection.cancelButton}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      )}

      {/* Barra flutuante discreta quando houver alterações não salvas */}
      {hasUnsavedChanges && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-xl bg-charcoal-900 text-white px-4 py-3 rounded-2xl shadow-elevated flex items-center justify-between gap-3">
          <span className="text-sm">{dict.unsavedNotice}</span>
          <button
            type="button"
            disabled={loading}
            onClick={() => void saveChanges()}
            className="btn btn-sm btn-secondary shrink-0"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{loading ? dict.savingButton : dict.saveChangesButton}</span>
          </button>
        </div>
      )}
    </div>
  );
}
