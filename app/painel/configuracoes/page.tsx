/**
 * ============================================================================
 * PÁGINA DE CONFIGURAÇÕES DO CHÁ (/painel/configuracoes)
 * ============================================================================
 * Carrega as preferências do evento ativo e renderiza o cliente interativo
 * de edição de dados dos pais, data comemorativa, split de taxas e integração Mercado Pago.
 */

import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';
import ConfigClient from './ConfigClient';

export default async function ConfiguracoesPage() {
  const session = await getSession();
  if (!session) redirect('/login');

  const event = await prisma.event.findFirst({
    where: { userId: session.userId },
  });

  if (!event) redirect('/cadastro');

  return (
    <ConfigClient
      event={{
        id: event.id,
        eventType: event.eventType,
        parentsNames: event.parentsNames,
        babyName: event.babyName,
        boyName: event.boyName,
        girlName: event.girlName,
        eventDate: event.eventDate.toISOString(),
        eventTime: event.eventTime,
        eventLocation: event.eventLocation,
        eventLocationUrl: event.eventLocationUrl,
        diaperGoal: event.diaperGoal,
        allowFreeMessages: event.allowFreeMessages,
        coverImageUrl: event.coverImageUrl,
        storyMessage: event.storyMessage,
        pixKey: event.pixKey,
        mpConnected: event.mpConnected,
        mpUserId: event.mpUserId,
        feePayer: (event.feePayer as 'GUEST' | 'PARENTS') || 'GUEST',
        raffleEnabled: event.raffleEnabled,
        rafflePrize: event.rafflePrize,
        raffleDrawnAt: event.raffleDrawnAt ? event.raffleDrawnAt.toISOString() : null,
      }}
    />
  );
}
