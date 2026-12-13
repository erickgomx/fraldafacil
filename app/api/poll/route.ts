import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { MAX_ID_LENGTH, MAX_VOTER_NAME_LENGTH } from '@/lib/validation';

export const dynamic = 'force-dynamic';

const POLL_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 dias

function buildPollCookieName(eventId: string): string {
  const safeId = eventId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  return `poll_voted_${safeId}`;
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
      return NextResponse.json({ error: 'Payload inválido.' }, { status: 400 });
    }

    const { eventId, voterName, guess } = rawBody as Record<string, unknown>;

    if (
      typeof eventId !== 'string' ||
      eventId.trim() === '' ||
      eventId.trim().length > MAX_ID_LENGTH ||
      typeof voterName !== 'string' ||
      typeof guess !== 'string'
    ) {
      return NextResponse.json(
        { error: 'Por favor, informe seu nome e seu palpite (Menino ou Menina).' },
        { status: 400 }
      );
    }

    const cleanEventId = eventId.trim();

    if (guess !== 'BOY' && guess !== 'GIRL') {
      return NextResponse.json({ error: 'Palpite inválido.' }, { status: 400 });
    }

    const cleanName = voterName.trim();
    if (cleanName.length < 2) {
      return NextResponse.json({ error: 'Nome muito curto.' }, { status: 400 });
    }
    if (cleanName.length > MAX_VOTER_NAME_LENGTH) {
      return NextResponse.json(
        { error: `O nome deve ter no máximo ${MAX_VOTER_NAME_LENGTH} caracteres.` },
        { status: 400 }
      );
    }

    // Mitigação anti-ballot-stuffing via cookie HttpOnly por evento
    const pollCookieName = buildPollCookieName(cleanEventId);
    if (req.cookies.get(pollCookieName)?.value === '1') {
      return NextResponse.json(
        { error: 'Você já registrou seu palpite neste bolão.' },
        { status: 409 }
      );
    }

    // Valida se o evento existe, está com e-mail verificado e permite palpites antes de registrar voto
    const event = await prisma.event.findUnique({
      where: { id: cleanEventId },
      select: {
        id: true,
        eventType: true,
        revealedGender: true,
        user: { select: { emailVerifiedAt: true } },
      },
    });

    if (!event || !event.user?.emailVerifiedAt) {
      return NextResponse.json({ error: 'Evento não encontrado.' }, { status: 404 });
    }

    if (event.eventType === 'FRALDA') {
      return NextResponse.json(
        { error: 'Este evento não possui bolão interativo ativo.' },
        { status: 400 }
      );
    }

    if (event.revealedGender) {
      return NextResponse.json(
        { error: 'O sexo do bebê já foi revelado! As votações do bolão foram encerradas.' },
        { status: 409 }
      );
    }

    const vote = await prisma.pollVote.create({
      data: {
        eventId: event.id,
        voterName: cleanName,
        guess,
      },
    });

    const [boyVotes, girlVotes] = await Promise.all([
      prisma.pollVote.count({ where: { eventId: event.id, guess: 'BOY' } }),
      prisma.pollVote.count({ where: { eventId: event.id, guess: 'GIRL' } }),
    ]);

    const total = boyVotes + girlVotes;
    const boyPercent = total > 0 ? Math.round((boyVotes / total) * 100) : 50;
    const girlPercent = total > 0 ? 100 - boyPercent : 50;

    const response = NextResponse.json({
      message: 'Voto registrado!',
      vote,
      stats: {
        total,
        boyVotes,
        girlVotes,
        boyPercent,
        girlPercent,
      },
    });

    response.cookies.set(pollCookieName, '1', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/api/poll',
      maxAge: POLL_COOKIE_MAX_AGE_SECONDS,
    });

    return response;
  } catch (error) {
    console.error('Erro ao registrar voto:', error);
    return NextResponse.json({ error: 'Erro ao registrar voto.' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const eventId = (searchParams.get('eventId') || '').trim();

    if (!eventId || eventId.length > MAX_ID_LENGTH) {
      return NextResponse.json({ error: 'eventId obrigatório' }, { status: 400 });
    }

    const [boyVotes, girlVotes, recentVotes] = await Promise.all([
      prisma.pollVote.count({ where: { eventId, guess: 'BOY' } }),
      prisma.pollVote.count({ where: { eventId, guess: 'GIRL' } }),
      prisma.pollVote.findMany({
        where: { eventId },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
    ]);

    const total = boyVotes + girlVotes;
    const boyPercent = total > 0 ? Math.round((boyVotes / total) * 100) : 50;
    const girlPercent = total > 0 ? 100 - boyPercent : 50;

    return NextResponse.json({
      total,
      boyVotes,
      girlVotes,
      boyPercent,
      girlPercent,
      recentVotes,
    });
  } catch (error) {
    console.error('Erro ao buscar estatísticas do bolão:', error);
    return NextResponse.json({ error: 'Erro ao buscar votos.' }, { status: 500 });
  }
}
