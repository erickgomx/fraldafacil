import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { cleanDigits, isValidEmail, MAX_ID_LENGTH } from '@/lib/validation';

export const dynamic = 'force-dynamic';

/**
 * Consulta pública de Números da Sorte por e-mail ou CPF.
 * Retorna apenas `{ tickets: number[], payerName: string | null }` sem expor dados sensíveis.
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const eventId = (searchParams.get('eventId') || '').trim();
    const rawQuery = (searchParams.get('query') || '').trim();

    if (!eventId || eventId.length > MAX_ID_LENGTH) {
      return NextResponse.json({ error: 'Evento inválido.' }, { status: 400 });
    }

    if (!rawQuery || rawQuery.length < 3 || rawQuery.length > 160) {
      return NextResponse.json(
        { error: 'Informe um e-mail ou CPF válido para consultar seus números.' },
        { status: 400 }
      );
    }

    const normalizedEmail = rawQuery.toLowerCase();
    const digitsCpf = cleanDigits(rawQuery);
    const lookupByEmail = isValidEmail(normalizedEmail) && normalizedEmail !== 'convidado@fralda.online';
    const lookupByCpf = digitsCpf.length === 11;

    if (!lookupByEmail && !lookupByCpf) {
      return NextResponse.json(
        { error: 'Informe um e-mail completo ou CPF com 11 dígitos.' },
        { status: 400 }
      );
    }

    const event = await prisma.event.findUnique({
      where: { id: eventId },
      select: { id: true, raffleEnabled: true },
    });

    if (!event) {
      return NextResponse.json({ error: 'Evento não encontrado.' }, { status: 404 });
    }

    const orders = await prisma.order.findMany({
      where: {
        eventId: event.id,
        status: 'APPROVED',
        raffleTicketNumber: { not: null },
        ...(lookupByEmail ? { payerEmail: normalizedEmail } : { payerCpf: digitsCpf }),
      },
      select: {
        raffleTicketNumber: true,
        payerName: true,
      },
      orderBy: { raffleTicketNumber: 'asc' },
    });

    const tickets = orders
      .map((o) => o.raffleTicketNumber)
      .filter((t): t is number => typeof t === 'number');

    const payerName = orders.length > 0 ? orders[0].payerName : null;

    return NextResponse.json({
      tickets,
      payerName,
    });
  } catch (error) {
    console.error('Erro ao consultar números da sorte:', error);
    return NextResponse.json(
      { error: 'Não foi possível consultar seus números no momento.' },
      { status: 500 }
    );
  }
}
