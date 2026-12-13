import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function PATCH(
  _req: NextRequest,
  context: { params: Promise<{ orderId: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const { orderId } = await context.params;
    const cleanOrderId = (orderId || '').trim();
    if (!cleanOrderId) {
      return NextResponse.json({ error: 'ID do pedido é obrigatório.' }, { status: 400 });
    }

    const existing = await prisma.order.findUnique({
      where: { id: cleanOrderId },
      select: {
        id: true,
        thankedAt: true,
        event: { select: { userId: true } },
      },
    });

    if (!existing || existing.event.userId !== session.userId) {
      return NextResponse.json(
        { error: 'Pedido não encontrado ou acesso não permitido.' },
        { status: 404 }
      );
    }

    const nextThankedAt = existing.thankedAt ? null : new Date();

    const updated = await prisma.order.update({
      where: { id: existing.id },
      data: { thankedAt: nextThankedAt },
      select: { id: true, thankedAt: true },
    });

    return NextResponse.json({ order: updated });
  } catch (error) {
    console.error('Erro ao atualizar agradecimento do pedido:', error);
    return NextResponse.json(
      { error: 'Não foi possível atualizar o status de agradecimento.' },
      { status: 500 }
    );
  }
}
