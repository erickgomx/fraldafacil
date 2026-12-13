import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import {
  AUTH_COOKIE_NAME,
  signJwt,
  verifyEmailVerificationToken,
} from '@/lib/auth';
import { sendWelcomeEventEmail } from '@/lib/email';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = body?.token;

    if (typeof token !== 'string' || !token.trim()) {
      return NextResponse.json(
        { error: 'Token de verificação ausente.' },
        { status: 400 }
      );
    }

    const payload = verifyEmailVerificationToken(token.trim());
    if (!payload) {
      return NextResponse.json(
        { error: 'Link de verificação inválido ou expirado. Solicite um novo link.' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        tokenVersion: true,
        emailVerifiedAt: true,
        events: {
          orderBy: { createdAt: 'desc' },
          take: 1,
          select: {
            slug: true,
            babyName: true,
          },
        },
      },
    });

    if (!user || user.email.trim().toLowerCase() !== payload.email) {
      return NextResponse.json(
        { error: 'Link de verificação inválido ou conta não encontrada.' },
        { status: 400 }
      );
    }

    const isFirstVerification = !user.emailVerifiedAt;
    if (isFirstVerification) {
      await prisma.user.update({
        where: { id: user.id },
        data: { emailVerifiedAt: new Date() },
      });

      const primaryEvent = user.events[0];
      if (primaryEvent) {
        await sendWelcomeEventEmail({
          to: user.email,
          parentsName: user.name,
          slug: primaryEvent.slug,
          babyName: primaryEvent.babyName,
        }).catch((err) => {
          console.warn('[Welcome Email] Falha não bloqueante após verificação:', err);
        });
      }
    }

    const sessionToken = signJwt({
      userId: user.id,
      email: user.email,
      role: user.role,
      tokenVersion: user.tokenVersion,
    });

    const response = NextResponse.json({
      success: true,
      alreadyVerified: !isFirstVerification,
      message: isFirstVerification
        ? 'E-mail confirmado com sucesso! Sua página já está no ar.'
        : 'Seu e-mail já estava confirmado. Redirecionando para o painel...',
    });

    response.cookies.set(AUTH_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error('Erro ao verificar e-mail:', error);
    return NextResponse.json(
      { error: 'Ocorreu um erro ao confirmar seu e-mail. Tente novamente.' },
      { status: 500 }
    );
  }
}
