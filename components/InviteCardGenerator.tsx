'use client';

import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Loader2, X, Sparkles } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { painelDict } from '@/lib/i18n/dictionaries/painel';

export interface InviteCardEvent {
  slug: string;
  eventType?: string;
  babyName: string | null;
  boyName?: string | null;
  girlName?: string | null;
  parentsNames: string;
  eventDate?: string | null;
  eventTime?: string | null;
  eventLocation?: string | null;
  coverImageUrl?: string | null;
}

interface InviteCardGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  event: InviteCardEvent;
}

type InviteTemplateId = 'balao' | 'ursinho';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImage(src: string, useCors = true): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (useCors) img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function resolveCssFontFamily(cssVar: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  try {
    const val = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
    if (val) return `${val}, ${fallback}`;
  } catch {
    // Ignore CSS variable lookup failure
  }
  return fallback;
}

function fitTextSingleLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  fontTemplate: (size: number) => string,
  startSize: number,
  minSize: number
): number {
  let size = startSize;
  while (size > minSize) {
    ctx.font = fontTemplate(size);
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

function truncateToWidth(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let trimmed = text.trim();
  while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
    trimmed = trimmed.slice(0, -1).trimEnd();
  }
  return `${trimmed}…`;
}

export default function InviteCardGenerator({
  isOpen,
  onClose,
  event,
}: InviteCardGeneratorProps) {
  const { locale, t, formatDate } = useI18n();
  const dict = painelDict[locale].inviteCard;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const defaultTemplate: InviteTemplateId =
    event.eventType === 'FRALDA' ? 'ursinho' : 'balao';
  const [template, setTemplate] = useState<InviteTemplateId>(defaultTemplate);
  const [rendering, setRendering] = useState(false);
  const [ready, setReady] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    setTemplate(event.eventType === 'FRALDA' ? 'ursinho' : 'balao');
  }, [event.eventType]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const renderCard = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      setRendering(true);
      setReady(false);

      const W = 1080;
      const H = 1920;
      canvas.width = W;
      canvas.height = H;

      try {
        if (typeof document !== 'undefined' && document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Proceed with available fonts
      }

      if (cancelled) return;

      const serifFont = resolveCssFontFamily('--font-serif', 'Georgia, "Times New Roman", serif');
      const handFont = resolveCssFontFamily('--font-hand', 'Fraunces, Georgia, cursive');
      const sansFont = resolveCssFontFamily(
        '--font-sans',
        'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
      );

      // 1. Draw watercolor SVG template background (with warm cream gradient fallback)
      const templatePath =
        template === 'balao'
          ? '/invite-templates/balao-revelacao.svg'
          : '/invite-templates/ursinho-fraldas.svg';

      let drewTemplate = false;
      try {
        const templateImg = await loadImage(templatePath, false);
        if (!cancelled) {
          ctx.drawImage(templateImg, 0, 0, W, H);
          drewTemplate = true;
        }
      } catch {
        drewTemplate = false;
      }

      if (cancelled) return;

      if (!drewTemplate) {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
        bgGrad.addColorStop(0, '#FCF9F4');
        bgGrad.addColorStop(0.5, '#F9F4EC');
        bgGrad.addColorStop(1, '#F2EAE0');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        ctx.save();
        drawRoundedRect(ctx, 40, 40, W - 80, H - 80, 44);
        ctx.strokeStyle = '#C7B29E';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
      }

      // 2. Top Ribbon Text (centered at y = 186 along curved ribbon)
      const kicker =
        event.eventType === 'FRALDA'
          ? dict.kickerFralda
          : event.eventType === 'AMBOS'
          ? dict.kickerAmbos
          : dict.kickerRevelacao;

      ctx.save();
      ctx.fillStyle = '#5A3E30';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const kickerSize = fitTextSingleLine(
        ctx,
        kicker,
        520,
        (s) => `600 ${s}px ${serifFont}`,
        30,
        20
      );
      ctx.font = `600 ${kickerSize}px ${serifFont}`;
      ctx.fillText(kicker, W / 2, 188);
      ctx.restore();

      // 3. Baby Name (prominent script/italic in blank middle zone around y = 965)
      const displayName =
        event.babyName ||
        (event.boyName && event.girlName
          ? `${event.boyName} ${dict.orWord} ${event.girlName}`
          : event.boyName || event.girlName || event.parentsNames);

      ctx.save();
      ctx.fillStyle = '#6E4C3B';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const nameFontBuilder = (s: number) => `italic 700 ${s}px ${handFont}`;
      const nameSize = fitTextSingleLine(ctx, displayName, W - 200, nameFontBuilder, 114, 52);
      ctx.font = nameFontBuilder(nameSize);
      ctx.fillText(displayName, W / 2, 965);
      ctx.restore();

      // 4. Parents Line (around y = 1085, flanked by SVG leaf sprigs)
      const parentsText = t(dict.parentsLine, { parents: event.parentsNames });
      ctx.save();
      ctx.fillStyle = '#5A3E30';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const parentsFontBuilder = (s: number) => `500 ${s}px ${serifFont}`;
      const parentsSize = fitTextSingleLine(ctx, parentsText, 480, parentsFontBuilder, 35, 22);
      ctx.font = parentsFontBuilder(parentsSize);
      ctx.fillText(parentsText, W / 2, 1085);
      ctx.restore();

      // 5. Date Ribbon Text (around y = 1190)
      const formattedDate = event.eventDate
        ? formatDate(event.eventDate, {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            timeZone: 'UTC',
          })
        : null;
      const dateBannerText =
        formattedDate && event.eventTime
          ? `${formattedDate} • ${event.eventTime}`
          : formattedDate || event.eventTime || dict.soonLabel;

      ctx.save();
      ctx.fillStyle = '#5A3E30';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const dateFontBuilder = (s: number) => `600 ${s}px ${serifFont}`;
      const dateSize = fitTextSingleLine(ctx, dateBannerText, 485, dateFontBuilder, 31, 20);
      ctx.font = dateFontBuilder(dateSize);
      ctx.fillText(dateBannerText, W / 2, 1192);
      ctx.restore();

      // 6. Optional Location (between date ribbon and QR frame around y = 1282)
      if (event.eventLocation && event.eventLocation.trim()) {
        ctx.save();
        ctx.fillStyle = '#7A5C4D';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `500 25px ${sansFont}`;
        const locLabel = truncateToWidth(ctx, `📍 ${event.eventLocation.trim()}`, W - 240);
        ctx.fillText(locLabel, W / 2, 1282);
        ctx.restore();
      }

      // 7. Bottom Dotted QR Frame Content (frame spans y=1332..1812)
      const eventUrl =
        typeof window !== 'undefined'
          ? `${window.location.origin}/${event.slug}`
          : `https://fralda.online/${event.slug}`;
      const displayUrl = `fralda.online/${event.slug}`;

      ctx.save();
      ctx.fillStyle = '#5A3E30';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 31px ${serifFont}`;
      ctx.fillText(dict.qrPrompt, W / 2, 1396);
      ctx.restore();

      // White rounded card behind QR code
      const qrBoxSize = 292;
      const qrBoxX = (W - qrBoxSize) / 2;
      const qrBoxY = 1438;
      ctx.save();
      drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 24);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = 'rgba(191, 169, 148, 0.75)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      try {
        const qrDataUrl = await QRCode.toDataURL(eventUrl, {
          width: 264,
          margin: 1,
          color: {
            dark: '#2D211B',
            light: '#FFFFFF',
          },
        });
        const qrImg = await loadImage(qrDataUrl, false);
        if (!cancelled) {
          const qrSize = 264;
          ctx.drawImage(qrImg, (W - qrSize) / 2, qrBoxY + (qrBoxSize - qrSize) / 2, qrSize, qrSize);
        }
      } catch {
        // Ignore QR generation error
      }

      if (cancelled) return;

      // Short Event URL inside bottom frame
      ctx.save();
      ctx.fillStyle = '#7A4E38';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const urlFontBuilder = (s: number) => `700 ${s}px ${sansFont}`;
      const urlSize = fitTextSingleLine(ctx, displayUrl, 740, urlFontBuilder, 34, 22);
      ctx.font = urlFontBuilder(urlSize);
      ctx.fillText(displayUrl, W / 2, 1766);

      // Footer
      ctx.fillStyle = '#7A6357';
      ctx.font = `500 24px ${sansFont}`;
      ctx.fillText(dict.footerBrand, W / 2, 1868);
      ctx.restore();

      if (!cancelled) {
        setRendering(false);
        setReady(true);
      }
    };

    void renderCard();

    return () => {
      cancelled = true;
    };
  }, [isOpen, event, template, dict, t, formatDate]);

  if (!isOpen) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setDownloading(true);
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `${dict.filePrefix}-${event.slug}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-charcoal-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={dict.dialogAria}
    >
      <div
        className="bg-white rounded-2xl border border-warm-border shadow-elevated w-full max-w-md overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-warm-border/70 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-terracotta" />
            <h2 className="t-h3">{dict.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-500 hover:text-charcoal-900 hover:bg-cream-100 transition"
            aria-label={dict.closeAria}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 bg-cream-50/70 flex flex-col items-center justify-center overflow-y-auto">
          {/* Template Selector Pill */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-cream-100 border border-warm-border mb-4"
            role="group"
            aria-label={dict.templateGroupAria}
          >
            <button
              type="button"
              onClick={() => setTemplate('balao')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                template === 'balao'
                  ? 'bg-white text-charcoal-900 shadow-xs border border-warm-border/70'
                  : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              {dict.templateBalloon}
            </button>
            <button
              type="button"
              onClick={() => setTemplate('ursinho')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                template === 'ursinho'
                  ? 'bg-white text-charcoal-900 shadow-xs border border-warm-border/70'
                  : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              {dict.templateBear}
            </button>
          </div>

          <div className="relative w-full max-w-[290px] aspect-[9/16] rounded-xl overflow-hidden shadow-card border border-warm-border bg-cream-100">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-contain block"
            />
            {rendering && (
              <div className="absolute inset-0 bg-cream-50/80 flex flex-col items-center justify-center gap-2 text-charcoal-600">
                <Loader2 className="w-6 h-6 animate-spin text-terracotta" />
                <span className="text-xs font-medium">{dict.preparing}</span>
              </div>
            )}
          </div>
          <p className="t-caption text-center mt-3">
            {dict.formatHint}
          </p>
        </div>

        <div className="px-5 py-4 border-t border-warm-border/70 flex items-center justify-end gap-2.5 bg-white">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-md btn-secondary"
          >
            {dict.closeButton}
          </button>
          <button
            type="button"
            disabled={!ready || downloading}
            onClick={handleDownload}
            className="btn btn-md btn-primary"
          >
            {downloading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>{dict.downloadButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
