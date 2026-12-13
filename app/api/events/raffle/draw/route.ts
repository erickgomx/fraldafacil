import { NextRequest, NextResponse } from 'next/server';
import { randomInt } from 'crypto';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { MAX_ID_LENGTH } from '@/lib/validation';

export const dynamic = 'force-dynamic';

/**
 * Realiza o sorteio definitivo entre todos os presentes aprovados com Número da Sorte.
 * Executa dentro de transação atômica com lock pessimista (`FOR UPDATE`) no Evento
 * para evitar corrida com aprovações simultâneas (`approveOrder`) e impedir re-sorteio.
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const rawBody = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
      return NextResponse.json({ error: 'Payload inválido.' }, { status: 400 });
    }

    const { eventId } = rawBody as { eventId?: unknown };

    if (typeof eventId !== 'string' || eventId.trim() === '' || eventId.trim().length > MAX_ID_LENGTH) {
      return NextResponse.json({ error: 'ID do evento é obrigatório.' }, { status: 400 });
    }
    const cleanEventId = eventId.trim();

    const drawResult = await prisma.$transaction(async (tx) => {
      // Lock pessimista no evento para serializar com atribuição de tickets em approveOrder
      await tx.$queryRaw`SELECT id FROM "Event" WHERE id = ${cleanEventId} FOR UPDATE`;

      const event = await tx.event.findFirst({
        where: { id: cleanEventId, userId: session.userId },
        select: {
          id: true,
          raffleEnabled: true,
          rafflePrize: true,
          raffleDrawnAt: true,
        },
      });

      if (!event) {
        return { error: 'Evento não encontrado ou acesso não permitido.', status: 404 as const };
      }

      if (!event.raffleEnabled) {
        return { error: 'O sorteio não está ativado neste evento.', status: 400 as const };
      }

      if (event.raffleDrawnAt) {
        return { error: 'O sorteio já foi realizado e o resultado é definitivo.', status: 409 as const };
      }

      const candidates = await tx.order.findMany({
        where: {
          eventId: event.id,
          status: 'APPROVED',
          raffleTicketNumber: { not: null },
        },
        select: {
          id: true,
          payerName: true,
          raffleTicketNumber: true,
        },
        orderBy: { raffleTicketNumber: 'asc' },
      });

      if (candidates.length === 0) {
        return {
          error: 'Ainda não há participantes com presentes confirmados para sortear.',
          status: 400 as const,
        };
      }

      const winner = candidates[randomInt(0, candidates.length)];
      const drawnAt = new Date();

      const { count } = await tx.event.updateMany({
        where: {
          id: event.id,
          raffleDrawnAt: null,
        },
        data: {
          raffleWinnerOrderId: winner.id,
          raffleWinnerName: winner.payerName,
          raffleWinnerTicket: winner.raffleTicketNumber,
          raffleDrawnAt: drawnAt,
        },
      });

      if (count === 0) {
        return { error: 'O sorteio já foi realizado anteriormente.', status: 409 as const };
      }

      return {
        winner: {
          orderId: winner.id,
          name: winner.payerName,
          ticketNumber: winner.raffleTicketNumber,
          drawnAt: drawnAt.toISOString(),
          prize: event.rafflePrize,
        },
      };
    });

    if ('error' in drawResult) {
      return NextResponse.json({ error: drawResult.error }, { status: drawResult.status });
    }

    return NextResponse.json({ winner: drawResult.winner });
  } catch (error) {
    console.error('Erro ao realizar sorteio:', error);
    return NextResponse.json({ error: 'Erro interno ao realizar o sorteio.' }, { status: 500 });
  }
}
