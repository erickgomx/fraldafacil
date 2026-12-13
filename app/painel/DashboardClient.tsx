'use client';

import { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Check,
  Share2,
  MessageCircle,
  Trophy,
  ExternalLink,
  Search,
  ChevronDown,
  ChevronUp,
  Users,
  Ticket,
  Download,
  Image as ImageIcon,
  CalendarCheck2,
  CheckCircle2,
  Circle,
} from 'lucide-react';
import Link from 'next/link';
import InviteCardGenerator from '@/components/InviteCardGenerator';
import { shareEvent, buildSharePayload, buildThankYouWhatsAppUrl } from '@/lib/share';
import { localizeGiftTitle } from '@/lib/default-gifts';
import { useI18n } from '@/components/LanguageProvider';
import { painelDict } from '@/lib/i18n/dictionaries/painel';
import { commonDict } from '@/lib/i18n/dictionaries/common';

interface DashboardOrderItem {
  id: string;
  amount: number;
  netAmount: number;
  paymentMethod: string;
  payerName: string;
  payerPhone: string | null;
  giftTitle: string;
  pollGuess: string | null;
  raffleTicketNumber?: number | null;
  createdAt: string;
  payerMessage: string | null;
  thankedAt?: string | null;
  itemsJson?: string | null;
}

interface DashboardRsvpItem {
  id: string;
  guestName: string;
  guestEmail: string | null;
  guestPhone: string | null;
  status: string;
  companions: number;
  message: string | null;
  createdAt: string;
}

interface DashboardPollVote {
  id: string;
  voterName: string;
  guess: string;
  createdAt: string;
}

interface DashboardClientProps {
  event: {
    id: string;
    slug: string;
    eventType?: string;
    babyName: string | null;
    boyName?: string | null;
    girlName?: string | null;
    parentsNames: string;
    eventDate?: string | null;
    eventTime?: string | null;
    eventLocation?: string | null;
    eventLocationUrl?: string | null;
    coverImageUrl?: string | null;
    diaperGoal?: number | null;
    revealedGender: string | null;
    pixKey: string | null;
    mpConnected?: boolean;
    feePayer?: 'GUEST' | 'PARENTS';
    raffleEnabled?: boolean;
    rafflePrize?: string | null;
    raffleWinnerName?: string | null;
    raffleWinnerTicket?: number | null;
    raffleDrawnAt?: string | null;
  };
  metrics: {
    totalGross: number;
    platformFee: number;
    netAmount: number;
    totalOrders: number;
    boyVotes: number;
    girlVotes: number;
    totalVotes: number;
    boyPercent: number;
    girlPercent: number;
    totalMessages?: number;
    raffleParticipantsCount?: number;
  };
  orders?: DashboardOrderItem[];
  pollVotes?: DashboardPollVote[];
  rsvps?: DashboardRsvpItem[];
}

function escapeCsvCell(value: string | number | null | undefined): string {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function downloadCsvFile(
  filename: string,
  headers: string[],
  rows: (string | number | null | undefined)[][]
) {
  const csvLines = [
    headers.map(escapeCsvCell).join(';'),
    ...rows.map((row) => row.map(escapeCsvCell).join(';')),
  ];
  const blob = new Blob(['\uFEFF' + csvLines.join('\r\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function formatOrderItemsSummary(
  itemsJson: string | null | undefined,
  fallbackTitle: string
): string {
  if (!itemsJson) return fallbackTitle;
  try {
    const parsed = JSON.parse(itemsJson) as Array<{
      title?: string;
      quantity?: number;
    }>;
    if (!Array.isArray(parsed) || parsed.length === 0) return fallbackTitle;
    return parsed
      .map((item) => {
        const qty = item.quantity && item.quantity > 1 ? `${item.quantity}x ` : '';
        return `${qty}${item.title || 'Presente'}`;
      })
      .join(', ');
  } catch {
    return fallbackTitle;
  }
}

export default function DashboardClient({
  event,
  metrics,
  orders = [],
  pollVotes = [],
  rsvps = [],
}: DashboardClientProps) {
  const { locale, t, formatCurrency, formatDate } = useI18n();
  const dict = painelDict[locale].dashboard;
  const gendersDict = commonDict[locale].genders;
  const methodsDict = commonDict[locale].paymentMethods;

  const [revealed, setRevealed] = useState<string | null>(event.revealedGender);
  const [pendingReveal, setPendingReveal] = useState<'BOY' | 'GIRL' | 'HIDE' | null>(null);
  const [loadingGender, setLoadingGender] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [sharedInvite, setSharedInvite] = useState(metrics.totalOrders > 0);

  const [orderSearch, setOrderSearch] = useState('');
  const [showAllOrders, setShowAllOrders] = useState(false);
  const [showPollVoters, setShowPollVoters] = useState(false);
  const [pollFilter, setPollFilter] = useState<'ALL' | 'BOY' | 'GIRL' | 'WINNERS'>('ALL');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [thankedMap, setThankedMap] = useState<Record<string, string | null>>(() =>
    Object.fromEntries(orders.map((o) => [o.id, o.thankedAt ?? null]))
  );
  const [togglingThankId, setTogglingThankId] = useState<string | null>(null);

  const handleToggleThanked = async (orderId: string) => {
    setTogglingThankId(orderId);
    try {
      const res = await fetch(`/api/orders/${orderId}/thank`, {
        method: 'PATCH',
      });
      if (res.ok) {
        const data = await res.json();
        setThankedMap((prev) => ({
          ...prev,
          [orderId]: data.order?.thankedAt ?? null,
        }));
      }
    } catch (err) {
      console.error('Erro ao atualizar agradecimento:', err);
    } finally {
      setTogglingThankId(null);
    }
  };

  const rsvpStats = useMemo(() => {
    const confirmed = rsvps.filter((r) => r.status === 'CONFIRMED');
    const declined = rsvps.filter((r) => r.status === 'DECLINED');
    const totalCompanions = confirmed.reduce((sum, r) => sum + (r.companions || 0), 0);
    return {
      confirmedCount: confirmed.length,
      declinedCount: declined.length,
      totalCompanions,
      totalPeople: confirmed.length + totalCompanions,
    };
  }, [rsvps]);

  const handleExportOrdersCsv = () => {
    const headers = [
      'Data',
      'Convidado',
      'Telefone',
      'Presente',
      'Valor Bruto (R$)',
      'Valor Líquido (R$)',
      'Pagamento',
      'Palpite',
      'Número da Sorte',
      'Já agradeci',
      'Recado',
    ];
    const rows = orders.map((o) => [
      new Date(o.createdAt).toLocaleString('pt-BR'),
      o.payerName,
      o.payerPhone || '',
      formatOrderItemsSummary(o.itemsJson, localizeGiftTitle(o.giftTitle, locale)),
      o.amount.toFixed(2).replace('.', ','),
      o.netAmount.toFixed(2).replace('.', ','),
      o.paymentMethod === 'CREDIT_CARD' ? 'Cartão' : 'Pix',
      o.pollGuess === 'BOY' ? 'Menino' : o.pollGuess === 'GIRL' ? 'Menina' : '',
      o.raffleTicketNumber ? `#${String(o.raffleTicketNumber).padStart(3, '0')}` : '',
      thankedMap[o.id] ? 'Sim' : 'Não',
      o.payerMessage || '',
    ]);
    downloadCsvFile(`presentes-${event.slug}.csv`, headers, rows);
  };

  const handleExportRsvpsCsv = () => {
    const headers = [
      'Data',
      'Convidado',
      'Status',
      'Acompanhantes',
      'Total Pessoas',
      'Telefone',
      'E-mail',
      'Mensagem',
    ];
    const rows = rsvps.map((r) => [
      new Date(r.createdAt).toLocaleString('pt-BR'),
      r.guestName,
      r.status === 'CONFIRMED' ? 'Confirmado' : 'Não poderá ir',
      r.status === 'CONFIRMED' ? r.companions : 0,
      r.status === 'CONFIRMED' ? 1 + (r.companions || 0) : 0,
      r.guestPhone || '',
      r.guestEmail || '',
      r.message || '',
    ]);
    downloadCsvFile(`presencas-${event.slug}.csv`, headers, rows);
  };

  const [raffleWinner, setRaffleWinner] = useState<{
    name: string;
    ticketNumber: number;
    drawnAt: string;
  } | null>(
    event.raffleDrawnAt && event.raffleWinnerName && event.raffleWinnerTicket
      ? {
          name: event.raffleWinnerName,
          ticketNumber: event.raffleWinnerTicket,
          drawnAt: event.raffleDrawnAt,
        }
      : null
  );
  const [confirmDraw, setConfirmDraw] = useState(false);
  const [drawingRaffle, setDrawingRaffle] = useState(false);
  const [raffleError, setRaffleError] = useState('');
  const [isRaffleEnabled, setIsRaffleEnabled] = useState(Boolean(event.raffleEnabled));
  const [currentRafflePrize, setCurrentRafflePrize] = useState(event.rafflePrize || '');
  const [enablingRaffle, setEnablingRaffle] = useState(false);

  const handleQuickEnableRaffle = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnablingRaffle(true);
    setRaffleError('');
    try {
      const trimmedPrize = currentRafflePrize.trim() || null;
      const res = await fetch('/api/events', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: event.id,
          raffleEnabled: true,
          rafflePrize: trimmedPrize,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || dict.raffle.drawErrorFallback);
      }
      setCurrentRafflePrize(trimmedPrize || '');
      setIsRaffleEnabled(true);
    } catch (err: unknown) {
      setRaffleError(err instanceof Error ? err.message : dict.raffle.drawUnknownError);
    } finally {
      setEnablingRaffle(false);
    }
  };

  const handleDrawRaffle = async () => {
    setDrawingRaffle(true);
    setRaffleError('');
    try {
      const res = await fetch('/api/events/raffle/draw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId: event.id }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || dict.raffle.drawErrorFallback);
      }
      setRaffleWinner({
        name: data.winner.name,
        ticketNumber: data.winner.ticketNumber,
        drawnAt: data.winner.drawnAt,
      });
      setConfirmDraw(false);
      confetti({
        particleCount: 110,
        spread: 85,
        colors: ['#E87A64', '#5B9BD5', '#E07A9A', '#F5D06B', '#5BB38E'],
      });
    } catch (err: unknown) {
      setRaffleError(err instanceof Error ? err.message : dict.raffle.drawUnknownError);
    } finally {
      setDrawingRaffle(false);
    }
  };

  const handleConfirmReveal = async () => {
    if (!pendingReveal) return;
    const nextGender = pendingReveal === 'HIDE' ? null : pendingReveal;
    setLoadingGender(true);
    try {
      const res = await fetch('/api/events', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: event.id,
          revealedGender: nextGender,
        }),
      });

      if (res.ok) {
        setRevealed(nextGender);
        setPendingReveal(null);

        if (nextGender === 'BOY') {
          confetti({
            particleCount: 100,
            spread: 80,
            colors: ['#5B9BD5', '#8EC0EA', '#F5D06B', '#FFFDFB'],
          });
        } else if (nextGender === 'GIRL') {
          confetti({
            particleCount: 100,
            spread: 80,
            colors: ['#E07A9A', '#F2A6BE', '#F5D06B', '#FFFDFB'],
          });
        }
      }
    } catch (err) {
      console.error('Erro ao atualizar sexo revelado:', err);
    } finally {
      setLoadingGender(false);
    }
  };

  const copyPublicLink = async () => {
    const res = await shareEvent({
      slug: event.slug,
      parentsNames: event.parentsNames,
      babyName: event.babyName,
      boyName: event.boyName,
      girlName: event.girlName,
      eventType: event.eventType,
      revealedGender: revealed,
      locale,
    });
    if (res !== 'CANCELLED') {
      setCopiedLink(true);
      setSharedInvite(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const whatsappUrl = buildSharePayload({
    slug: event.slug,
    parentsNames: event.parentsNames,
    babyName: event.babyName,
    boyName: event.boyName,
    girlName: event.girlName,
    eventType: event.eventType,
    revealedGender: revealed,
    locale,
  }).whatsappUrl;

  const leadingTeam =
    metrics.totalVotes === 0
      ? dict.summary.pollEmpty
      : metrics.boyPercent === metrics.girlPercent
      ? dict.summary.pollTie
      : metrics.boyPercent > metrics.girlPercent
      ? t(dict.summary.pollLeadingBoy, { percent: metrics.boyPercent })
      : t(dict.summary.pollLeadingGirl, { percent: metrics.girlPercent });

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.payerName.toLowerCase().includes(q) ||
        o.giftTitle.toLowerCase().includes(q) ||
        localizeGiftTitle(o.giftTitle, locale).toLowerCase().includes(q) ||
        (o.payerMessage || '').toLowerCase().includes(q)
    );
  }, [orders, orderSearch, locale]);

  const visibleOrders = useMemo(() => {
    if (showAllOrders || orderSearch.trim() !== '') return filteredOrders;
    return filteredOrders.slice(0, 8);
  }, [filteredOrders, showAllOrders, orderSearch]);

  const filteredPollVotes = useMemo(() => {
    if (pollFilter === 'BOY') return pollVotes.filter((v) => v.guess === 'BOY');
    if (pollFilter === 'GIRL') return pollVotes.filter((v) => v.guess === 'GIRL');
    if (pollFilter === 'WINNERS' && (revealed === 'BOY' || revealed === 'GIRL')) {
      return pollVotes.filter((v) => v.guess === revealed);
    }
    return pollVotes;
  }, [pollVotes, pollFilter, revealed]);

  const winnersCount = useMemo(() => {
    if (revealed !== 'BOY' && revealed !== 'GIRL') return 0;
    return pollVotes.filter((v) => v.guess === revealed).length;
  }, [pollVotes, revealed]);

  const showSetupChecklist = !event.mpConnected || metrics.totalOrders === 0;
  const doneStepsCount = (event.mpConnected ? 1 : 0) + 1 + (sharedInvite || metrics.totalOrders > 0 ? 1 : 0);

  const pageTitle = event.babyName
    ? t(dict.titleWithBaby, { baby: event.babyName })
    : t(dict.titleParents, { parents: event.parentsNames });

  return (
    <div className="space-y-6">
      {/* Cabeçalho do evento */}
      <section className="card p-5 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 font-medium ${
                  event.mpConnected ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    event.mpConnected ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
                {event.mpConnected ? dict.statusReady : dict.statusPending}
              </span>
              <span className="text-charcoal-300">·</span>
              <Link
                href={`/${event.slug}`}
                target="_blank"
                className="text-charcoal-600 hover:text-terracotta inline-flex items-center gap-1 underline underline-offset-2"
              >
                <span>fralda.online/{event.slug}</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            <h1 className="t-h1">
              {pageTitle}
            </h1>
            <p className="t-body">
              {t(dict.subtitleGreeting, { parents: event.parentsNames })}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setSharedInvite(true)}
              className="btn btn-md bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-subtle"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{dict.shareWhatsApp}</span>
            </a>

            <button
              type="button"
              onClick={() => setShowInviteModal(true)}
              className="btn btn-md btn-secondary"
            >
              <ImageIcon className="w-4 h-4 text-terracotta" />
              <span>Gerar Convite (Imagem)</span>
            </button>

            <button
              type="button"
              onClick={copyPublicLink}
              className="btn btn-md btn-secondary"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>{dict.linkCopied}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-charcoal-500" />
                  <span>{dict.copyLink}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Primeiros passos guiados */}
      {showSetupChecklist && (
        <section className="card overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-warm-border/70 flex items-center justify-between gap-2">
            <h2 className="t-h3">
              {dict.checklist.title}
            </h2>
            <span className="text-xs font-medium text-charcoal-500">
              {t(dict.checklist.progress, { done: doneStepsCount })}
            </span>
          </div>

          <div className="divide-y divide-warm-border/70">
            {/* Passo 1: Mercado Pago */}
            <div className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span
                  className={`w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${
                    event.mpConnected
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-charcoal-900 text-white'
                  }`}
                >
                  {event.mpConnected ? <Check className="w-3.5 h-3.5" /> : '1'}
                </span>
                <div>
                  <h3 className="text-sm font-medium text-charcoal-900">
                    {event.mpConnected ? dict.checklist.mpTitleDone : dict.checklist.mpTitlePending}
                  </h3>
                  <p className="t-body mt-0.5">
                    {event.mpConnected ? dict.checklist.mpDescDone : dict.checklist.mpDescPending}
                  </p>
                </div>
              </div>

              {!event.mpConnected && (
                <Link
                  href="/painel/configuracoes?tab=payments"
                  className="btn btn-md bg-[#009EE3] hover:bg-[#0082ba] text-white shadow-subtle shrink-0 self-start sm:self-center"
                >
                  {dict.checklist.mpCta}
                </Link>
              )}
            </div>

            {/* Passo 2: Conferir página e lista */}
            <div className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <div>
                  <h3 className="text-sm font-medium text-charcoal-900">
                    {dict.checklist.customizeTitle}
                  </h3>
                  <p className="t-body mt-0.5">
                    {dict.checklist.customizeDesc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                <Link
                  href="/painel/configuracoes?tab=page"
                  className="btn btn-sm btn-secondary"
                >
                  {dict.checklist.customizeCtaPage}
                </Link>
                <Link
                  href="/painel/presentes"
                  className="btn btn-sm btn-secondary"
                >
                  {dict.checklist.customizeCtaGifts}
                </Link>
              </div>
            </div>

            {/* Passo 3: Compartilhar no WhatsApp */}
            <div className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span
                  className={`w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${
                    sharedInvite || metrics.totalOrders > 0
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-cream-200 text-charcoal-700'
                  }`}
                >
                  {sharedInvite || metrics.totalOrders > 0 ? <Check className="w-3.5 h-3.5" /> : '3'}
                </span>
                <div>
                  <h3 className="text-sm font-medium text-charcoal-900">
                    {dict.checklist.shareTitle}
                  </h3>
                  <p className="t-body mt-0.5">
                    {dict.checklist.shareDesc}
                  </p>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSharedInvite(true)}
                className="btn btn-sm btn-secondary shrink-0 self-start sm:self-center"
              >
                {dict.checklist.shareCta}
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Faixa unificada de resumo */}
      <section className="card grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-warm-border/80">
        <div className="p-5 sm:p-6">
          <span className="text-xs font-medium text-charcoal-500 block mb-1.5">
            {dict.summary.receivedLabel}
          </span>
          <strong className="t-metric block">
            {formatCurrency(metrics.netAmount)}
          </strong>
          <p className="text-xs text-charcoal-500 mt-1.5">
            {metrics.totalOrders === 0
              ? dict.summary.receivedHintEmpty
              : metrics.platformFee > 0
              ? t(dict.summary.receivedHintBreakdown, {
                  gross: formatCurrency(metrics.totalGross),
                  fee: formatCurrency(metrics.platformFee),
                })
              : dict.summary.receivedHintNet}
          </p>
        </div>

        <div className="p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-medium text-charcoal-500 block mb-1.5">
              {dict.summary.giftsLabel}
            </span>
            <strong className="t-metric block">
              {metrics.totalOrders}
            </strong>
          </div>
          <Link
            href="/painel/presentes"
            className="text-xs font-medium text-charcoal-800 hover:text-terracotta underline underline-offset-2 mt-2 inline-block w-fit"
          >
            {dict.summary.giftsLink}
          </Link>
        </div>

        {event.eventType === 'FRALDA' ? (
          <div className="p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-medium text-charcoal-500 block mb-1.5">
                {dict.summary.messagesLabel}
              </span>
              <strong className="t-metric block">
                {metrics.totalMessages ?? 0}
              </strong>
            </div>
            <Link
              href="/painel/recados"
              className="text-xs font-medium text-charcoal-800 hover:text-terracotta underline underline-offset-2 mt-2 inline-block w-fit"
            >
              {dict.summary.messagesLink}
            </Link>
          </div>
        ) : (
          <div className="p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-medium text-charcoal-500 block mb-1.5">
                {dict.summary.pollLabel}
              </span>
              <strong className="t-metric block">
                {metrics.totalVotes}
              </strong>
            </div>
            <p className="text-xs text-charcoal-500 mt-2">{leadingTeam}</p>
          </div>
        )}
      </section>

      {/* Bolão & Revelação segura em 2 etapas */}
      {event.eventType !== 'FRALDA' && (
        <section className="card p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="t-h3">
                {dict.poll.title}
              </h2>
              <p className="t-body mt-0.5">{dict.poll.subtitle}</p>
            </div>

            {revealed && (
              <span
                className={`badge border py-1 px-3 self-start sm:self-auto shrink-0 ${
                  revealed === 'BOY'
                    ? 'bg-dusty-blue-light border-dusty-blue/30 text-dusty-blue'
                    : 'bg-dusty-rose-light border-dusty-rose/30 text-dusty-rose'
                }`}
              >
                {t(dict.poll.revealedBadge, {
                  result:
                    revealed === 'BOY'
                      ? event.boyName
                        ? `${gendersDict.boy} (${event.boyName})`
                        : gendersDict.boy
                      : event.girlName
                      ? `${gendersDict.girl} (${event.girlName})`
                      : gendersDict.girl,
                })}
              </span>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-baseline text-sm gap-2">
              <span className="text-dusty-blue font-medium">
                {t(dict.poll.boyVotesLabel, {
                  votes: metrics.boyVotes,
                  percent: metrics.boyPercent,
                })}
              </span>
              <span className="text-dusty-rose font-medium text-right">
                {t(dict.poll.girlVotesLabel, {
                  votes: metrics.girlVotes,
                  percent: metrics.girlPercent,
                })}
              </span>
            </div>
            <div className="h-3 bg-cream-200/70 rounded-full overflow-hidden flex border border-warm-border p-0.5">
              <div
                style={{ width: `${metrics.boyPercent}%` }}
                className="h-full bg-dusty-blue rounded-l-full transition-all duration-500"
              />
              <div
                style={{ width: `${metrics.girlPercent}%` }}
                className="h-full bg-dusty-rose rounded-r-full transition-all duration-500"
              />
            </div>
          </div>

          <div className="pt-1 space-y-3">
            <p className="text-sm font-medium text-charcoal-600">{dict.poll.revealPrompt}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingReveal('BOY')}
                disabled={loadingGender || revealed === 'BOY'}
                className={`py-2.5 px-4 rounded-xl text-sm font-medium transition border flex flex-col items-center justify-center ${
                  revealed === 'BOY'
                    ? 'bg-dusty-blue text-white border-dusty-blue shadow-subtle'
                    : 'bg-dusty-blue-light/70 text-dusty-blue border-dusty-blue/30 hover:bg-dusty-blue/15'
                }`}
              >
                <span>{dict.poll.revealBoyBtn}</span>
                {event.boyName && (
                  <span className="text-xs opacity-90 italic">({event.boyName})</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setPendingReveal('GIRL')}
                disabled={loadingGender || revealed === 'GIRL'}
                className={`py-2.5 px-4 rounded-xl text-sm font-medium transition border flex flex-col items-center justify-center ${
                  revealed === 'GIRL'
                    ? 'bg-dusty-rose text-white border-dusty-rose shadow-subtle'
                    : 'bg-dusty-rose-light/70 text-dusty-rose border-dusty-rose/30 hover:bg-dusty-rose/15'
                }`}
              >
                <span>{dict.poll.revealGirlBtn}</span>
                {event.girlName && (
                  <span className="text-xs opacity-90 italic">({event.girlName})</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setPendingReveal('HIDE')}
                disabled={loadingGender || !revealed}
                className="py-2.5 px-4 rounded-xl text-sm font-medium text-charcoal-600 bg-cream-50 hover:bg-cream-100 border border-warm-border transition disabled:opacity-45"
              >
                {dict.poll.keepSecretBtn}
              </button>
            </div>

            {pendingReveal && (
              <div className="p-4 rounded-xl bg-cream-50 border border-warm-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-charcoal-800">
                  {pendingReveal === 'BOY'
                    ? dict.poll.confirmRevealBoy
                    : pendingReveal === 'GIRL'
                    ? dict.poll.confirmRevealGirl
                    : dict.poll.confirmHideReveal}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={loadingGender}
                    onClick={handleConfirmReveal}
                    className="btn btn-sm btn-primary"
                  >
                    {dict.poll.confirmActionBtn}
                  </button>
                  <button
                    type="button"
                    disabled={loadingGender}
                    onClick={() => setPendingReveal(null)}
                    className="btn btn-sm btn-secondary"
                  >
                    {dict.poll.cancelBtn}
                  </button>
                </div>
              </div>
            )}
          </div>

          {pollVotes.length > 0 && (
            <div className="pt-4 border-t border-warm-border/70">
              <button
                type="button"
                onClick={() => setShowPollVoters((prev) => !prev)}
                className="w-full flex items-center justify-between text-sm font-medium text-charcoal-700 hover:text-charcoal-900 transition py-1"
              >
                <span className="inline-flex items-center gap-2">
                  <Users className="w-4 h-4 text-charcoal-500" />
                  <span>
                    {t(dict.poll.votersToggle, { count: pollVotes.length })}
                    {revealed ? t(dict.poll.votersWinnersSuffix, { count: winnersCount }) : ''}
                  </span>
                </span>
                {showPollVoters ? (
                  <ChevronUp className="w-4 h-4 text-charcoal-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-charcoal-400" />
                )}
              </button>

              {showPollVoters && (
                <div className="mt-4 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPollFilter('ALL')}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                        pollFilter === 'ALL'
                          ? 'bg-charcoal-900 text-white border-charcoal-900'
                          : 'bg-cream-50 text-charcoal-600 border-warm-border hover:bg-cream-100'
                      }`}
                    >
                      {t(dict.poll.filterAll, { count: pollVotes.length })}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPollFilter('BOY')}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                        pollFilter === 'BOY'
                          ? 'bg-dusty-blue text-white border-dusty-blue'
                          : 'bg-dusty-blue-light/60 text-dusty-blue border-dusty-blue/30'
                      }`}
                    >
                      {t(dict.poll.filterBoy, {
                        count: pollVotes.filter((v) => v.guess === 'BOY').length,
                      })}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPollFilter('GIRL')}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                        pollFilter === 'GIRL'
                          ? 'bg-dusty-rose text-white border-dusty-rose'
                          : 'bg-dusty-rose-light/60 text-dusty-rose border-dusty-rose/30'
                      }`}
                    >
                      {t(dict.poll.filterGirl, {
                        count: pollVotes.filter((v) => v.guess === 'GIRL').length,
                      })}
                    </button>
                    {(revealed === 'BOY' || revealed === 'GIRL') && (
                      <button
                        type="button"
                        onClick={() => setPollFilter('WINNERS')}
                        className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                          pollFilter === 'WINNERS'
                            ? 'bg-terracotta text-white border-terracotta'
                            : 'bg-cream-100 text-terracotta border-terracotta/40 hover:bg-cream-200'
                        }`}
                      >
                        {t(dict.poll.filterWinners, { count: winnersCount })}
                      </button>
                    )}
                  </div>

                  <div className="max-h-64 overflow-y-auto divide-y divide-warm-border/60 rounded-xl border border-warm-border/80 px-3.5">
                    {filteredPollVotes.length === 0 ? (
                      <p className="py-4 text-center text-sm text-charcoal-500">
                        {dict.poll.votersEmpty}
                      </p>
                    ) : (
                      filteredPollVotes.map((vote) => {
                        const isWinner = Boolean(revealed && vote.guess === revealed);
                        return (
                          <div
                            key={vote.id}
                            className="py-2.5 flex items-center justify-between gap-3 text-sm"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="font-medium text-charcoal-900 truncate">
                                {vote.voterName}
                              </span>
                              {isWinner && (
                                <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                                  {dict.poll.winnerTag}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2.5 shrink-0">
                              <span
                                className={`text-xs px-2.5 py-0.5 rounded-full border ${
                                  vote.guess === 'BOY'
                                    ? 'bg-dusty-blue-light border-dusty-blue/30 text-dusty-blue'
                                    : 'bg-dusty-rose-light border-dusty-rose/30 text-dusty-rose'
                                }`}
                              >
                                {vote.guess === 'BOY' ? gendersDict.boy : gendersDict.girl}
                              </span>
                              <span className="text-xs text-charcoal-400 tabular-nums">
                                {formatDate(vote.createdAt, {
                                  day: '2-digit',
                                  month: '2-digit',
                                })}
                              </span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Sorteio entre convidados (sempre visível para deixar claro e permitir ativar em 1 clique) */}
      <section className="card p-5 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Ticket className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
              <h2 className="t-h3">
                {isRaffleEnabled && currentRafflePrize.trim()
                  ? t(dict.raffle.titleWithPrize, { prize: currentRafflePrize.trim() })
                  : dict.raffle.titleDefault}
              </h2>
              <span
                className={`badge border ${
                  !isRaffleEnabled
                    ? 'bg-cream-100 text-charcoal-600 border-warm-border'
                    : raffleWinner
                    ? 'bg-charcoal-900 text-white border-charcoal-900'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                {!isRaffleEnabled
                  ? dict.raffle.optionalBadge
                  : raffleWinner
                  ? dict.raffle.drawnBadge
                  : dict.raffle.activeBadge}
              </span>
            </div>

            <p className="t-body">
              {!isRaffleEnabled
                ? dict.raffle.inactiveDescription
                : raffleWinner
                ? dict.raffle.drawnSubtitle
                : t(dict.raffle.participantsSubtitle, {
                    count: metrics.raffleParticipantsCount ?? 0,
                  })}
            </p>
          </div>

          {isRaffleEnabled && !raffleWinner && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/painel/configuracoes?tab=extras"
                className="text-xs font-medium text-charcoal-600 hover:text-terracotta underline underline-offset-2"
              >
                {dict.raffle.editSettingsLink}
              </Link>

              {!confirmDraw ? (
                <button
                  type="button"
                  disabled={!metrics.raffleParticipantsCount}
                  onClick={() => setConfirmDraw(true)}
                  className="btn btn-md btn-primary"
                >
                  {dict.raffle.drawButton}
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={drawingRaffle}
                    onClick={handleDrawRaffle}
                    className="btn btn-md btn-primary"
                  >
                    {drawingRaffle ? dict.raffle.drawingButton : dict.raffle.confirmDrawButton}
                  </button>
                  <button
                    type="button"
                    disabled={drawingRaffle}
                    onClick={() => setConfirmDraw(false)}
                    className="btn btn-md btn-secondary"
                  >
                    {dict.raffle.cancelButton}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {!isRaffleEnabled && (
          <form
            onSubmit={handleQuickEnableRaffle}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1"
          >
            <input
              type="text"
              value={currentRafflePrize}
              onChange={(e) => setCurrentRafflePrize(e.target.value)}
              placeholder={dict.raffle.prizeInputPlaceholder}
              className="field-input flex-1"
            />
            <button
              type="submit"
              disabled={enablingRaffle}
              className="btn btn-md btn-primary shrink-0"
            >
              {enablingRaffle ? dict.raffle.enablingButton : dict.raffle.enableNowButton}
            </button>
          </form>
        )}

        {raffleError && <p className="text-sm text-rose-600">{raffleError}</p>}

        {isRaffleEnabled && raffleWinner && (
          <div className="p-4 rounded-xl bg-cream-50 border border-warm-border flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-charcoal-500 block">
                  {dict.raffle.winnerLabel}
                </span>
                <strong className="font-sans text-base font-semibold text-charcoal-900">
                  {raffleWinner.name}
                </strong>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-charcoal-900 text-white text-xs font-semibold tabular-nums">
              #{String(raffleWinner.ticketNumber).padStart(3, '0')}
            </span>
          </div>
        )}
      </section>

      {/* Confirmações de Presença (RSVP) */}
      <section className="card p-5 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <CalendarCheck2 className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
            <h2 className="t-h3">Confirmações de Presença (RSVP)</h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-cream-100 border border-warm-border text-charcoal-600 tabular-nums">
              {rsvps.length}
            </span>
          </div>

          {rsvps.length > 0 && (
            <button
              type="button"
              onClick={handleExportRsvpsCsv}
              className="btn btn-sm btn-secondary self-start sm:self-auto"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exportar CSV</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
            <span className="text-xs text-emerald-800 block">Confirmados</span>
            <strong className="text-lg font-semibold text-emerald-900 tabular-nums">
              {rsvpStats.confirmedCount}
            </strong>
          </div>
          <div className="p-3 rounded-xl bg-cream-50 border border-warm-border">
            <span className="text-xs text-charcoal-500 block">Acompanhantes</span>
            <strong className="text-lg font-semibold text-charcoal-900 tabular-nums">
              +{rsvpStats.totalCompanions}
            </strong>
          </div>
          <div className="p-3 rounded-xl bg-cream-50 border border-warm-border">
            <span className="text-xs text-charcoal-500 block">Total de pessoas</span>
            <strong className="text-lg font-semibold text-charcoal-900 tabular-nums">
              {rsvpStats.totalPeople}
            </strong>
          </div>
          <div className="p-3 rounded-xl bg-cream-50 border border-warm-border">
            <span className="text-xs text-charcoal-500 block">Não poderão ir</span>
            <strong className="text-lg font-semibold text-charcoal-700 tabular-nums">
              {rsvpStats.declinedCount}
            </strong>
          </div>
        </div>

        {rsvps.length === 0 ? (
          <div className="py-6 px-4 text-center bg-cream-50/40 rounded-xl border border-dashed border-warm-border">
            <p className="t-body max-w-md mx-auto">
              Nenhuma confirmação de presença ainda. Quando os convidados responderem na sua página, a lista aparece aqui.
            </p>
          </div>
        ) : (
          <div className="max-h-72 overflow-y-auto divide-y divide-warm-border/60 rounded-xl border border-warm-border/80 px-3.5">
            {rsvps.map((rsvp) => {
              const isConfirmed = rsvp.status === 'CONFIRMED';
              return (
                <div
                  key={rsvp.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="font-medium text-charcoal-900">
                        {rsvp.guestName}
                      </strong>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border ${
                          isConfirmed
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-cream-100 text-charcoal-600 border-warm-border'
                        }`}
                      >
                        {isConfirmed ? 'Confirmado' : 'Não vai'}
                      </span>
                      {isConfirmed && rsvp.companions > 0 && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-cream-100 border border-warm-border text-charcoal-700">
                          +{rsvp.companions} acomp.
                        </span>
                      )}
                    </div>
                    {rsvp.message && (
                      <p className="text-xs text-charcoal-600 italic line-clamp-2">
                        &ldquo;{rsvp.message}&rdquo;
                      </p>
                    )}
                    {(rsvp.guestPhone || rsvp.guestEmail) && (
                      <p className="text-xs text-charcoal-400">
                        {[rsvp.guestPhone, rsvp.guestEmail].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </div>
                  <span className="text-xs text-charcoal-400 tabular-nums shrink-0">
                    {formatDate(rsvp.createdAt, {
                      day: '2-digit',
                      month: 'short',
                    })}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Lista de presentes recebidos */}
      <section className="card p-5 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h2 className="t-h3">
              {dict.orders.title}
            </h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-cream-100 border border-warm-border text-charcoal-600 tabular-nums">
              {orders.length}
            </span>
          </div>

          {orders.length > 0 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleExportOrdersCsv}
                className="btn btn-sm btn-secondary"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Exportar CSV</span>
              </button>
              <Link
                href="/painel/recados"
                className="text-xs font-medium text-charcoal-600 hover:text-charcoal-900 underline underline-offset-2"
              >
                {dict.orders.viewMessagesLink}
              </Link>
            </div>
          )}
        </div>

        {orders.length > 0 && (
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={orderSearch}
              onChange={(e) => setOrderSearch(e.target.value)}
              placeholder={dict.orders.searchPlaceholder}
              className="field-input pl-9"
            />
          </div>
        )}

        {orders.length === 0 ? (
          <div className="py-8 px-4 text-center bg-cream-50/40 rounded-xl border border-dashed border-warm-border">
            <p className="t-body max-w-md mx-auto">
              {dict.orders.empty}
            </p>
          </div>
        ) : visibleOrders.length === 0 ? (
          <div className="py-8 px-4 text-center bg-cream-50/40 rounded-xl border border-dashed border-warm-border">
            <p className="t-body">
              {t(dict.orders.emptySearch, { query: orderSearch })}
            </p>
          </div>
        ) : (
          <>
            <div className="divide-y divide-warm-border/70">
              {visibleOrders.map((order) => {
                const localizedGiftTitle = formatOrderItemsSummary(
                  order.itemsJson,
                  localizeGiftTitle(order.giftTitle, locale)
                );
                const isThanked = Boolean(thankedMap[order.id]);
                const thankYouUrl = buildThankYouWhatsAppUrl({
                  phone: order.payerPhone,
                  guestName: order.payerName,
                  giftTitle: localizedGiftTitle,
                  parentsNames: event.parentsNames,
                  locale,
                });

                return (
                  <div
                    key={order.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <strong className="text-sm font-medium text-charcoal-900">
                          {order.payerName}
                        </strong>
                        <span className="text-xs text-charcoal-500">· {localizedGiftTitle}</span>
                        {order.pollGuess && (
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full border ${
                              order.pollGuess === 'BOY'
                                ? 'bg-dusty-blue-light border-dusty-blue/30 text-dusty-blue'
                                : 'bg-dusty-rose-light border-dusty-rose/30 text-dusty-rose'
                            }`}
                          >
                            {order.pollGuess === 'BOY' ? gendersDict.boy : gendersDict.girl}
                          </span>
                        )}
                        {order.raffleTicketNumber !== null &&
                          order.raffleTicketNumber !== undefined && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-cream-100 border border-warm-border text-charcoal-700 tabular-nums">
                              #{String(order.raffleTicketNumber).padStart(3, '0')}
                            </span>
                          )}
                      </div>

                      {order.payerMessage && (
                        <p className="text-sm text-charcoal-600 italic line-clamp-2">
                          &ldquo;{order.payerMessage}&rdquo;
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal-400">
                        <span className="tabular-nums">
                          {formatDate(order.createdAt, {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}{' '}
                          ·{' '}
                          {order.paymentMethod === 'CREDIT_CARD'
                            ? methodsDict.CARD_SHORT
                            : methodsDict.PIX}
                        </span>
                        {thankYouUrl && (
                          <a
                            href={thankYouUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-900 underline underline-offset-2"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>{dict.orders.thankWhatsApp}</span>
                          </a>
                        )}
                        <button
                          type="button"
                          disabled={togglingThankId === order.id}
                          onClick={() => void handleToggleThanked(order.id)}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium transition ${
                            isThanked
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-white text-charcoal-600 border-warm-border hover:bg-cream-50 hover:text-charcoal-900'
                          }`}
                        >
                          {isThanked ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Circle className="w-3.5 h-3.5 text-charcoal-400" />
                          )}
                          <span>{isThanked ? 'Já agradeci' : 'Marcar agradecido'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="text-left sm:text-right shrink-0">
                      <span className="text-sm font-semibold text-charcoal-900 tabular-nums block">
                        {formatCurrency(order.netAmount)}
                      </span>
                      <span className="text-xs text-charcoal-400 block">
                        {Math.abs(order.amount - order.netAmount) > 0.01
                          ? t(dict.orders.paidGross, { amount: formatCurrency(order.amount) })
                          : dict.orders.netHint}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredOrders.length > 8 && orderSearch.trim() === '' && (
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllOrders((prev) => !prev)}
                  className="btn btn-sm btn-secondary"
                >
                  {showAllOrders
                    ? dict.orders.showLess
                    : t(dict.orders.showAll, { count: filteredOrders.length })}
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <InviteCardGenerator
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        event={event}
      />
    </div>
  );
}
