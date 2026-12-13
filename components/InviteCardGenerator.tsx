'use client';

import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Loader2, X, Sparkles } from 'lucide-react';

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

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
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

function formatEventDatePt(dateStr?: string | null): string | null {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function InviteCardGenerator({
  isOpen,
  onClose,
  event,
}: InviteCardGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [rendering, setRendering] = useState(false);
  const [ready, setReady] = useState(false);
  const [downloading, setDownloading] = useState(false);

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

      // 1. Background gradient (warm cream)
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, '#FDFBF7');
      bgGrad.addColorStop(0.5, '#F8F2E9');
      bgGrad.addColorStop(1, '#F3E9DC');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Soft decorative circles
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = '#E87A64';
      ctx.beginPath();
      ctx.arc(140, 200, 260, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5B9BD5';
      ctx.beginPath();
      ctx.arc(960, 1740, 280, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#E07A9A';
      ctx.beginPath();
      ctx.arc(940, 260, 190, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Inner frame border
      ctx.save();
      drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 44);
      ctx.strokeStyle = 'rgba(180, 155, 130, 0.45)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // 2. Kicker badge
      const kicker =
        event.eventType === 'FRALDA'
          ? 'CHÁ DE FRALDAS'
          : event.eventType === 'AMBOS'
          ? 'CHÁ REVELAÇÃO & FRALDAS'
          : 'CHÁ REVELAÇÃO';

      ctx.save();
      ctx.font = '600 28px system-ui, -apple-system, sans-serif';
      const kickerWidth = ctx.measureText(kicker).width + 72;
      drawRoundedRect(ctx, (W - kickerWidth) / 2, 118, kickerWidth, 62, 31);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = 'rgba(201, 106, 83, 0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#C96A53';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(kicker, W / 2, 150);
      ctx.restore();

      // 3. Cover image (with CORS fallback)
      let currentY = 230;
      let drewCover = false;
      if (event.coverImageUrl) {
        try {
          const img = await loadImage(event.coverImageUrl, true);
          if (!cancelled) {
            const boxW = 760;
            const boxH = 440;
            const boxX = (W - boxW) / 2;
            const boxY = currentY;

            ctx.save();
            drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 36);
            ctx.clip();

            // Object-cover crop
            const imgRatio = img.width / (img.height || 1);
            const boxRatio = boxW / boxH;
            let sx = 0;
            let sy = 0;
            let sw = img.width;
            let sh = img.height;
            if (imgRatio > boxRatio) {
              sw = img.height * boxRatio;
              sx = (img.width - sw) / 2;
            } else {
              sh = img.width / boxRatio;
              sy = (img.height - sh) / 2;
            }
            ctx.drawImage(img, sx, sy, sw, sh, boxX, boxY, boxW, boxH);
            ctx.restore();

            ctx.save();
            drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 36);
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 8;
            ctx.stroke();
            ctx.restore();

            currentY += boxH + 64;
            drewCover = true;
          }
        } catch {
          // CORS or network error: fallback cleanly without tainting canvas
          drewCover = false;
        }
      }

      if (!drewCover) {
        currentY = 300;
        // Decorative emblem
        ctx.save();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(W / 2, currentY + 55, 64, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(201, 106, 83, 0.35)';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = '#C96A53';
        ctx.font = '600 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('♥', W / 2, currentY + 58);
        ctx.restore();
        currentY += 175;
      }

      if (cancelled) return;

      // 4. Title (Baby / Parents name)
      const displayName =
        event.babyName ||
        (event.boyName && event.girlName
          ? `${event.boyName} ou ${event.girlName}`
          : event.boyName || event.girlName || event.parentsNames);

      ctx.save();
      ctx.fillStyle = '#2A2623';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.font = '700 76px Georgia, "Times New Roman", serif';
      const titleLines = wrapText(ctx, displayName, W - 180, 2);
      for (const line of titleLines) {
        ctx.fillText(line, W / 2, currentY);
        currentY += 90;
      }

      // Subtitle
      currentY += 12;
      ctx.font = '500 36px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = '#5D554E';
      const subLines = wrapText(ctx, `Com carinho, ${event.parentsNames}`, W - 180, 2);
      for (const line of subLines) {
        ctx.fillText(line, W / 2, currentY);
        currentY += 48;
      }
      ctx.restore();

      // 5. Event Details Card (Date, Time, Location)
      const formattedDate = formatEventDatePt(event.eventDate);
      const detailRows: string[] = [];
      if (formattedDate && event.eventTime) {
        detailRows.push(`📅  ${formattedDate}  •  ⏰ ${event.eventTime}`);
      } else if (formattedDate) {
        detailRows.push(`📅  ${formattedDate}`);
      } else if (event.eventTime) {
        detailRows.push(`⏰  ${event.eventTime}`);
      }
      if (event.eventLocation) {
        detailRows.push(`📍  ${event.eventLocation}`);
      }

      if (detailRows.length > 0) {
        currentY += 36;
        const cardW = W - 180;
        const cardX = 90;
        ctx.save();
        ctx.font = '500 32px system-ui, -apple-system, sans-serif';
        const wrappedDetailLines: string[] = [];
        for (const row of detailRows) {
          wrappedDetailLines.push(...wrapText(ctx, row, cardW - 80, 2));
        }
        const cardH = Math.max(110, wrappedDetailLines.length * 48 + 56);

        drawRoundedRect(ctx, cardX, currentY, cardW, cardH, 28);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(218, 206, 192, 0.9)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#2A2623';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const startY = currentY + (cardH - (wrappedDetailLines.length - 1) * 48) / 2;
        wrappedDetailLines.forEach((line, idx) => {
          ctx.fillText(line, W / 2, startY + idx * 48);
        });
        ctx.restore();

        currentY += cardH + 40;
      }

      // 6. QR Code Card (anchored near bottom)
      const eventUrl =
        typeof window !== 'undefined'
          ? `${window.location.origin}/${event.slug}`
          : `https://fralda.online/${event.slug}`;
      const displayUrl = `fralda.online/${event.slug}`;

      const qrCardW = W - 180;
      const qrCardH = 470;
      const qrCardX = 90;
      const qrCardY = Math.max(currentY + 20, H - qrCardH - 135);

      ctx.save();
      drawRoundedRect(ctx, qrCardX, qrCardY, qrCardW, qrCardH, 36);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = 'rgba(218, 206, 192, 0.9)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#5D554E';
      ctx.font = '600 30px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('Confirme presença e escolha seu presente:', W / 2, qrCardY + 36);
      ctx.restore();

      try {
        const qrDataUrl = await QRCode.toDataURL(eventUrl, {
          width: 280,
          margin: 1,
          color: {
            dark: '#2A2623',
            light: '#FFFFFF',
          },
        });
        const qrImg = await loadImage(qrDataUrl, false);
        if (!cancelled) {
          const qrSize = 270;
          ctx.drawImage(qrImg, (W - qrSize) / 2, qrCardY + 95, qrSize, qrSize);
        }
      } catch {
        // Ignore QR generation error
      }

      if (cancelled) return;

      ctx.save();
      ctx.fillStyle = '#C96A53';
      ctx.font = '700 34px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(displayUrl, W / 2, qrCardY + qrCardH - 34);

      // Footer
      ctx.fillStyle = '#8C8177';
      ctx.font = '500 24px system-ui, -apple-system, sans-serif';
      ctx.fillText('Criado com carinho em fralda.online', W / 2, H - 76);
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
  }, [isOpen, event]);

  if (!isOpen) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setDownloading(true);
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `convite-${event.slug}.png`;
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
      aria-label="Gerar convite em imagem"
    >
      <div
        className="bg-white rounded-2xl border border-warm-border shadow-elevated w-full max-w-md overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-warm-border/70 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-terracotta" />
            <h2 className="t-h3">Convite para WhatsApp / Stories</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-charcoal-500 hover:text-charcoal-900 hover:bg-cream-100 transition"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 bg-cream-50/70 flex flex-col items-center justify-center overflow-y-auto">
          <div className="relative w-full max-w-[290px] aspect-[9/16] rounded-xl overflow-hidden shadow-card border border-warm-border bg-cream-100">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-contain block"
            />
            {rendering && (
              <div className="absolute inset-0 bg-cream-50/80 flex flex-col items-center justify-center gap-2 text-charcoal-600">
                <Loader2 className="w-6 h-6 animate-spin text-terracotta" />
                <span className="text-xs font-medium">Preparando convite...</span>
              </div>
            )}
          </div>
          <p className="t-caption text-center mt-3">
            Formato vertical (1080×1920) pronto para enviar no WhatsApp ou postar nos Stories.
          </p>
        </div>

        <div className="px-5 py-4 border-t border-warm-border/70 flex items-center justify-end gap-2.5 bg-white">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-md btn-secondary"
          >
            Fechar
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
            <span>Baixar Convite (PNG)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
