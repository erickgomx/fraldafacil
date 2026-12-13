import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { signEmailVerificationToken } from '@/lib/auth';
import { sendEmailVerificationEmail } from '@/lib/email';
import { isValidEmail } from '@/lib/validation';

export const dynamic = 'force-dynamic';

const GENERIC_SUCCESS_MESSAGE =
  'Se este e-mail estiver cadastrado e pendente de confirmação, enviaremos um novo link agora.';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawEmail = body?.email;

    if (typeof rawEmail !== 'string' || !rawEmail.trim()) {
      return NextResponse.json(
        { error: 'Por favor, informe um e-mail válido.' },
        { status: 400 }
      );
    }

    const normalizedEmail = rawEmail.trim().toLowerCase();
    if (!isValidEmail(normalizedEmail)) {
      return NextResponse.json(
        { error: 'Por favor, informe um endereço de e-mail válido.' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
      select: {
        id: true,
        name: true,
        email: true,
        emailVerifiedAt: true,
      },
    });

    if (!user || user.emailVerifiedAt) {
      return NextResponse.json({ message: GENERIC_SUCCESS_MESSAGE });
    }

    const verificationToken = signEmailVerificationToken({
      userId: user.id,
      email: user.email,
    });

    const defaultBase = 'https://fralda.online';
    const envBase = process.env.NEXT_PUBLIC_APP_URL;
    const baseUrl =
      envBase && !envBase.includes('localhost') && !envBase.includes('vercel.app')
        ? envBase
        : defaultBase;
    const hostHeader = req.headers.get('host');
    const proto = req.headers.get('x-forwarded-proto') || 'http';
    const requestOrigin = hostHeader ? `${proto}://${hostHeader}` : baseUrl;
    const finalBase = process.env.NODE_ENV === 'production' ? baseUrl : requestOrigin;
    const verifyLink = `${finalBase.replace(/\/$/, '')}/verificar-email?token=${encodeURIComponent(
      verificationToken
    )}`;

    const emailResult = await sendEmailVerificationEmail({
      to: user.email,
      name: user.name,
      verifyLink,
    });

    if (!emailResult.success) {
      console.error('[Resend Verification] Falha ao reenviar e-mail de confirmação.');
    }

    return NextResponse.json({
      message: GENERIC_SUCCESS_MESSAGE,
      ...(process.env.NODE_ENV !== 'production' ? { devVerifyUrl: verifyLink } : {}),
    });
  } catch (error) {
    console.error('Erro ao reenviar verificação de e-mail:', error);
    return NextResponse.json(
      { error: 'Não foi possível processar a solicitação. Tente novamente.' },
      { status: 500 }
    );
  }
}
