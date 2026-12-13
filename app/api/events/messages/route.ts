import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { MAX_ID_LENGTH, parseOptionalString } from '@/lib/validation';

export const dynamic = 'force-dynamic';

// Limite simples em memória para recados gratuitos por IP+evento (evita spam básico)
const recentPostTimestamps = new Map<string, number>();
const MIN_POST_INTERVAL_MS = 15_000;

/**
 * Publica um recado gratuito no mural público (sem necessidade de presente),
 * quando `event.allowFreeMessages` está habilitado pelos pais.
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
      return NextResponse.json({ error: 'Payload inválido.' }, { status: 400 });
    }

    const { eventId, name, message } = rawBody as Record<string, unknown>;

    if (typeof eventId !== 'string' || eventId.trim() === '' || eventId.trim().length > MAX_ID_LENGTH) {
      return NextResponse.json({ error: 'Evento inválido.' }, { status: 400 });
    }
    const cleanEventId = eventId.trim();

    const parsedName = parseOptionalString(name, 80);
    if (!parsedName.valid || parsedName.value.length < 2) {
      return NextResponse.json({ error: 'Por favor, informe seu nome (mínimo 2 caracteres).' }, { status: 400 });
    }

    const parsedMessage = parseOptionalString(message, 500);
    if (!parsedMessage.valid || parsedMessage.value.length < 3) {
      return NextResponse.json({ error: 'Escreva um recado de 3 a 500 caracteres.' }, { status: 400 });
    }

    const clientIp =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';
    const rateKey = `${clientIp}:${cleanEventId}`;
    const now = Date.now();
    const lastTs = recentPostTimestamps.get(rateKey);
    if (lastTs && now - lastTs < MIN_POST_INTERVAL_MS) {
      return NextResponse.json(
        { error: 'Aguarde alguns segundos antes de enviar outro recado.' },
        { status: 429 }
      );
    }

    const event = await prisma.event.findUnique({
      where: { id: cleanEventId },
      select: {
        id: true,
        allowFreeMessages: true,
        user: { select: { emailVerifiedAt: true } },
      },
    });

    if (!event || !event.user?.emailVerifiedAt) {
      return NextResponse.json({ error: 'Evento não encontrado.' }, { status: 404 });
    }

    if (!event.allowFreeMessages) {
      return NextResponse.json(
        { error: 'Os pais desabilitaram recados avulsos neste chá.' },
        { status: 403 }
      );
    }

    const guestMessage = await prisma.guestMessage.create({
      data: {
        eventId: cleanEventId,
        orderId: null,
        name: parsedName.value,
        message: parsedMessage.value,
      },
    });

    recentPostTimestamps.set(rateKey, now);
    if (recentPostTimestamps.size > 500) {
      const cutoff = now - MIN_POST_INTERVAL_MS;
      for (const [k, v] of recentPostTimestamps.entries()) {
        if (v < cutoff) recentPostTimestamps.delete(k);
      }
    }

    return NextResponse.json({ guestMessage }, { status: 201 });
  } catch (error) {
    console.error('Erro ao publicar recado no mural:', error);
    return NextResponse.json(
      { error: 'Não foi possível publicar seu recado.' },
      { status: 500 }
    );
  }
}

/**
 * Remove uma mensagem do mural público (moderação dos pais),
 * preservando integralmente o pedido financeiro (Order) no banco.
 */
export async function DELETE(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = (searchParams.get('id') || '').trim();

    if (!id) {
      return NextResponse.json({ error: 'ID do recado é obrigatório.' }, { status: 400 });
    }

    const message = await prisma.guestMessage.findUnique({
      where: { id },
      include: {
        event: {
          select: { userId: true },
        },
      },
    });

    if (!message || message.event.userId !== session.userId) {
      return NextResponse.json(
        { error: 'Recado não encontrado ou acesso não permitido.' },
        { status: 404 }
      );
    }

    await prisma.guestMessage.delete({
      where: { id: message.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Erro ao excluir recado do mural:', error);
    return NextResponse.json(
      { error: 'Não foi possível remover o recado.' },
      { status: 500 }
    );
  }
}
