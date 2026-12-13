/**
 * ============================================================================
 * PÁGINA PÚBLICA DO CHÁ DE BEBÊ OU REVELAÇÃO (/[slug])
 * ============================================================================
 * A página compartilhada com amigos e família (ex: fralda.online/mariana-e-lucas).
 *
 * Funcionalidades:
 * - Geração dinâmica de metadados OpenGraph (`generateMetadata`) para que,
 *   ao colar o link no WhatsApp, apareça o card com a foto do casal ou a nova
 *   logo oficial da plataforma, título do chá e status de revelação.
 * - Carregamento otimizado de presentes e livro de recados no Server Component.
 * - Suporta 404 instantâneo (`notFound()`) caso o slug não exista.
 */

import { notFound } from 'next/navigation';
import prisma from '@/lib/prisma';
import PublicEventClient from './PublicEventClient';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await prisma.event.findUnique({
    where: { slug },
    select: {
      slug: true,
      parentsNames: true,
      babyName: true,
      boyName: true,
      girlName: true,
      revealedGender: true,
      coverImageUrl: true,
      storyMessage: true,
      user: { select: { emailVerifiedAt: true } },
    },
  });

  if (!event || !event.user?.emailVerifiedAt) {
    return {
      title: { absolute: 'Chá de Bebê - Fralda Online' },
      robots: { index: false, follow: false },
    };
  }

  let title = `Chá de Bebê de ${event.parentsNames} - Fralda Online`;
  if (event.revealedGender === 'BOY' && (event.boyName || event.babyName)) {
    title = `É Menino! Chá de ${event.boyName || event.babyName} (${event.parentsNames}) - Fralda Online`;
  } else if (event.revealedGender === 'GIRL' && (event.girlName || event.babyName)) {
    title = `É Menina! Chá de ${event.girlName || event.babyName} (${event.parentsNames}) - Fralda Online`;
  } else if (event.boyName && event.girlName) {
    title = `Chá Revelação: ${event.boyName} ou ${event.girlName}? (${event.parentsNames}) - Fralda Online`;
  } else if (event.babyName) {
    title = `Chá de ${event.babyName} (${event.parentsNames}) - Fralda Online`;
  }

  const ogImages = event.coverImageUrl
    ? [
        {
          url: event.coverImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ]
    : [
        {
          url: '/opengraph-image.png',
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: title,
        },
      ];

  const description =
    event.storyMessage ||
    'Acesse nossa página para ver a lista de presentes de fraldas via Pix e deixar seu recado de carinho!';

  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: `/${event.slug}`,
      siteName: 'Fralda Online',
      locale: 'pt_BR',
      type: 'website',
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImages,
    },
  };
}

export default async function PublicEventPage({ params }: Props) {
  const { slug } = await params;
  const event = await prisma.event.findUnique({
    where: { slug },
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
      diaperGoal: true,
      allowFreeMessages: true,
      coverImageUrl: true,
      storyMessage: true,
      themeColor: true,
      revealedGender: true,
      feePayer: true,
      mpConnected: true,
      mpPublicKey: true,
      raffleEnabled: true,
      rafflePrize: true,
      raffleWinnerName: true,
      raffleWinnerTicket: true,
      raffleDrawnAt: true,
      user: { select: { emailVerifiedAt: true } },
      items: {
        where: { active: true },
        orderBy: { price: 'asc' },
        select: {
          id: true,
          title: true,
          description: true,
          price: true,
          imageUrl: true,
          category: true,
          active: true,
        },
      },
      guestMessages: {
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          message: true,
          createdAt: true,
          order: {
            select: {
              pollGuess: true,
            },
          },
        },
      },
    },
  });

  if (!event || !event.user?.emailVerifiedAt) {
    notFound();
  }

  // Contagem de votos do bolão, total de presentes aprovados e presente mais escolhido
  const [boyVotes, girlVotes, totalApprovedOrders, popularGroups] = await Promise.all([
    prisma.pollVote.count({ where: { eventId: event.id, guess: 'BOY' } }),
    prisma.pollVote.count({ where: { eventId: event.id, guess: 'GIRL' } }),
    prisma.order.count({ where: { eventId: event.id, status: 'APPROVED' } }),
    prisma.order.groupBy({
      by: ['giftItemId'],
      where: {
        eventId: event.id,
        status: 'APPROVED',
        giftItemId: { not: null },
      },
      _count: { giftItemId: true },
      orderBy: { _count: { giftItemId: 'desc' } },
      take: 1,
    }),
  ]);

  const mostPopularGiftId = popularGroups[0]?.giftItemId ?? null;

  return (
    <PublicEventClient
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
        diaperGoal: event.diaperGoal,
        allowFreeMessages: event.allowFreeMessages,
        coverImageUrl: event.coverImageUrl,
        storyMessage: event.storyMessage,
        themeColor: event.themeColor,
        revealedGender: event.revealedGender,
        feePayer: (event.feePayer as 'GUEST' | 'PARENTS') || 'GUEST',
        mpConnected: event.mpConnected,
        mpPublicKey: event.mpPublicKey,
        raffleEnabled: event.raffleEnabled,
        rafflePrize: event.rafflePrize,
        raffleWinnerName: event.raffleWinnerName,
        raffleWinnerTicket: event.raffleWinnerTicket,
        raffleDrawnAt: event.raffleDrawnAt ? event.raffleDrawnAt.toISOString() : null,
      }}
      initialItems={event.items}
      initialMessages={event.guestMessages.map((m) => ({
        id: m.id,
        name: m.name,
        message: m.message,
        createdAt: m.createdAt.toISOString(),
        order: m.order,
      }))}
      initialBoyVotes={boyVotes}
      initialGirlVotes={girlVotes}
      totalApprovedOrders={totalApprovedOrders}
      mostPopularGiftId={mostPopularGiftId}
    />
  );
}
