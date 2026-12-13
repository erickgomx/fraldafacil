/**
 * ============================================================================
 * PAINEL DE CONTROLE DO ORGANIZADOR (/painel)
 * ============================================================================
 * Tela principal dos pais:
 * - Resumo financeiro: total arrecadado, líquido a receber e taxa da plataforma.
 * - Placar em tempo real do Bolão (Menino vs Menina).
 * - Lista das últimas transações e presentes recebidos.
 * - Atalhos rápidos para compartilhar o convite no WhatsApp.
 */

import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import DashboardClient from './DashboardClient';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function PainelPage() {
  const session = await getSession();
  if (!session) redirect('/login');

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      events: {
        orderBy: { createdAt: 'desc' },
        take: 1,
        select: {
          id: true,
          slug: true,
          eventType: true,
          babyName: true,
          boyName: true,
          girlName: true,
          parentsNames: true,
          eventDate: true,
          eventTime: true,
          eventLocation: true,
          eventLocationUrl: true,
          coverImageUrl: true,
          diaperGoal: true,
          revealedGender: true,
          pixKey: true,
          mpConnected: true,
          feePayer: true,
          raffleEnabled: true,
          rafflePrize: true,
          raffleWinnerName: true,
          raffleWinnerTicket: true,
          raffleDrawnAt: true,
        },
      },
    },
  });

  if (!user || user.events.length === 0) redirect('/cadastro');

  const event = user.events[0];

  // Pedidos aprovados com nome do item escolhido (projeção mínima sem CPF/e-mail)
  const approvedOrders = await prisma.order.findMany({
    where: { eventId: event.id, status: 'APPROVED' },
    select: {
      id: true,
      amount: true,
      netAmount: true,
      platformFee: true,
      paymentMethod: true,
      payerName: true,
      payerPhone: true,
      pollGuess: true,
      raffleTicketNumber: true,
      createdAt: true,
      payerMessage: true,
      thankedAt: true,
      itemsJson: true,
      giftItem: {
        select: { title: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  // O total líquido dos pais considera os valores já calculados no split
  const totalGross = approvedOrders.reduce((sum, order) => sum + order.amount, 0);
  const totalNet = approvedOrders.reduce((sum, order) => sum + (order.netAmount ?? (order.amount * (1 - 0.0499))), 0);
  const platformFee = approvedOrders.reduce((sum, order) => sum + (order.platformFee ?? (order.amount * 0.0499)), 0);
  const netAmount = totalNet;

  // Bolão, participantes, recados e confirmações de presença (RSVP)
  const [boyVotes, girlVotes, totalMessages, pollVotes, rsvps] = await Promise.all([
    prisma.pollVote.count({ where: { eventId: event.id, guess: 'BOY' } }),
    prisma.pollVote.count({ where: { eventId: event.id, guess: 'GIRL' } }),
    prisma.guestMessage.count({ where: { eventId: event.id } }),
    prisma.pollVote.findMany({
      where: { eventId: event.id },
      orderBy: { createdAt: 'desc' },
      take: 200,
      select: {
        id: true,
        voterName: true,
        guess: true,
        createdAt: true,
      },
    }),
    prisma.rsvp.findMany({
      where: { eventId: event.id },
      orderBy: { createdAt: 'desc' },
      take: 300,
      select: {
        id: true,
        guestName: true,
        guestEmail: true,
        guestPhone: true,
        status: true,
        companions: true,
        message: true,
        createdAt: true,
      },
    }),
  ]);

  const totalVotes = boyVotes + girlVotes;
  const boyPercent = totalVotes > 0 ? Math.round((boyVotes / totalVotes) * 100) : 50;
  const girlPercent = totalVotes > 0 ? 100 - boyPercent : 50;
  const raffleParticipantsCount = approvedOrders.filter((o) => o.raffleTicketNumber !== null).length;

  return (
    <DashboardClient
      event={{
        id: event.id,
        slug: event.slug,
        eventType: event.eventType,
        babyName: event.babyName,
        boyName: event.boyName,
        girlName: event.girlName,
        parentsNames: event.parentsNames,
        eventDate: event.eventDate.toISOString(),
        eventTime: event.eventTime,
        eventLocation: event.eventLocation,
        eventLocationUrl: event.eventLocationUrl,
        coverImageUrl: event.coverImageUrl,
        diaperGoal: event.diaperGoal,
        revealedGender: event.revealedGender,
        pixKey: event.pixKey,
        mpConnected: event.mpConnected,
        feePayer: (event.feePayer as 'GUEST' | 'PARENTS') || 'GUEST',
        raffleEnabled: event.raffleEnabled,
        rafflePrize: event.rafflePrize,
        raffleWinnerName: event.raffleWinnerName,
        raffleWinnerTicket: event.raffleWinnerTicket,
        raffleDrawnAt: event.raffleDrawnAt ? event.raffleDrawnAt.toISOString() : null,
      }}
      metrics={{
        totalGross,
        platformFee,
        netAmount,
        totalOrders: approvedOrders.length,
        boyVotes,
        girlVotes,
        totalVotes,
        boyPercent,
        girlPercent,
        totalMessages,
        raffleParticipantsCount,
      }}
      orders={approvedOrders.map((o) => ({
        id: o.id,
        amount: o.amount,
        netAmount: o.netAmount ?? o.amount,
        paymentMethod: o.paymentMethod,
        payerName: o.payerName,
        payerPhone: o.payerPhone,
        giftTitle: o.giftItem?.title || 'Presente em Dinheiro',
        pollGuess: o.pollGuess,
        raffleTicketNumber: o.raffleTicketNumber,
        createdAt: o.createdAt.toISOString(),
        payerMessage: o.payerMessage,
        thankedAt: o.thankedAt ? o.thankedAt.toISOString() : null,
        itemsJson: o.itemsJson,
      }))}
      pollVotes={pollVotes.map((v) => ({
        id: v.id,
        voterName: v.voterName,
        guess: v.guess,
        createdAt: v.createdAt.toISOString(),
      }))}
      rsvps={rsvps.map((r) => ({
        id: r.id,
        guestName: r.guestName,
        guestEmail: r.guestEmail,
        guestPhone: r.guestPhone,
        status: r.status,
        companions: r.companions,
        message: r.message,
        createdAt: r.createdAt.toISOString(),
      }))}
    />
  );
}
