import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { isValidEmail, MAX_ID_LENGTH, parseOptionalString } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
      return NextResponse.json({ error: 'Payload inválido.' }, { status: 400 });
    }

    const {
      eventId,
      guestName,
      guestEmail,
      guestPhone,
      status,
      companions,
      message,
    } = rawBody as Record<string, unknown>;

    if (typeof eventId !== 'string' || eventId.trim() === '' || eventId.trim().length > MAX_ID_LENGTH) {
      return NextResponse.json({ error: 'Evento inválido.' }, { status: 400 });
    }
    const cleanEventId = eventId.trim();

    const parsedName = parseOptionalString(guestName, 120);
    if (!parsedName.valid || parsedName.value.length < 2) {
      return NextResponse.json({ error: 'Por favor, informe seu nome completo (mínimo 2 caracteres).' }, { status: 400 });
    }

    const parsedEmail = parseOptionalString(guestEmail, 160);
    if (!parsedEmail.valid || (parsedEmail.value && !isValidEmail(parsedEmail.value))) {
      return NextResponse.json({ error: 'Por favor, informe um e-mail válido.' }, { status: 400 });
    }

    const parsedPhone = parseOptionalString(guestPhone, 40);
    if (!parsedPhone.valid) {
      return NextResponse.json({ error: 'Telefone inválido.' }, { status: 400 });
    }

    const parsedMessage = parseOptionalString(message, 500);
    if (!parsedMessage.valid) {
      return NextResponse.json({ error: 'A mensagem deve ter no máximo 500 caracteres.' }, { status: 400 });
    }

    const cleanStatus = status === 'DECLINED' ? 'DECLINED' : 'CONFIRMED';

    let cleanCompanions = 0;
    if (cleanStatus === 'CONFIRMED' && companions !== undefined && companions !== null && companions !== '') {
      const n = Math.trunc(Number(companions));
      if (!Number.isFinite(n) || n < 0 || n > 20) {
        return NextResponse.json({ error: 'Número de acompanhantes inválido (0 a 20).' }, { status: 400 });
      }
      cleanCompanions = n;
    }

    const event = await prisma.event.findUnique({
      where: { id: cleanEventId },
      select: { id: true },
    });

    if (!event) {
      return NextResponse.json({ error: 'Evento não encontrado.' }, { status: 404 });
    }

    const rsvp = await prisma.rsvp.create({
      data: {
        eventId: cleanEventId,
        guestName: parsedName.value,
        guestEmail: parsedEmail.value ? parsedEmail.value.toLowerCase() : null,
        guestPhone: parsedPhone.value || null,
        status: cleanStatus,
        companions: cleanCompanions,
        message: parsedMessage.value || null,
      },
    });

    return NextResponse.json({ rsvp }, { status: 201 });
  } catch (error) {
    console.error('Erro ao registrar RSVP:', error);
    return NextResponse.json({ error: 'Não foi possível confirmar presença.' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const requestedEventId = (searchParams.get('eventId') || '').trim();

    const event = requestedEventId
      ? await prisma.event.findFirst({
          where: { id: requestedEventId, userId: session.userId },
          select: { id: true },
        })
      : await prisma.event.findFirst({
          where: { userId: session.userId },
          orderBy: { createdAt: 'desc' },
          select: { id: true },
        });

    if (!event) {
      return NextResponse.json({ error: 'Evento não encontrado ou acesso não permitido.' }, { status: 404 });
    }

    const rsvps = await prisma.rsvp.findMany({
      where: { eventId: event.id },
      orderBy: { createdAt: 'desc' },
    });

    const confirmed = rsvps.filter((r) => r.status === 'CONFIRMED');
    const declined = rsvps.filter((r) => r.status === 'DECLINED');
    const totalCompanions = confirmed.reduce((acc, r) => acc + (r.companions || 0), 0);
    const totalPeople = confirmed.length + totalCompanions;

    return NextResponse.json({
      rsvps,
      summary: {
        confirmedCount: confirmed.length,
        declinedCount: declined.length,
        totalCompanions,
        totalPeople,
      },
    });
  } catch (error) {
    console.error('Erro ao listar RSVPs:', error);
    return NextResponse.json({ error: 'Erro ao carregar confirmações de presença.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    let id = (searchParams.get('id') || '').trim();
    if (!id) {
      const body = await req.json().catch(() => null);
      if (body && typeof body.id === 'string') {
        id = body.id.trim();
      }
    }

    if (!id) {
      return NextResponse.json({ error: 'ID da confirmação é obrigatório.' }, { status: 400 });
    }

    const existing = await prisma.rsvp.findUnique({
      where: { id },
      include: { event: { select: { userId: true } } },
    });

    if (!existing || existing.event.userId !== session.userId) {
      return NextResponse.json({ error: 'Confirmação não encontrada ou acesso não permitido.' }, { status: 404 });
    }

    await prisma.rsvp.delete({ where: { id: existing.id } });

    return NextResponse.json({ message: 'Confirmação removida com sucesso.' });
  } catch (error) {
    console.error('Erro ao excluir RSVP:', error);
    return NextResponse.json({ error: 'Não foi possível remover a confirmação.' }, { status: 500 });
  }
}
