import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import {
  comparePassword,
  signJwt,
  AUTH_COOKIE_NAME,
  sanitizeEventPayload,
  isPasswordWithinBcryptLimit,
} from '@/lib/auth';

export const dynamic = 'force-dynamic';

// Hash bcrypt válido (10 rounds) usado para mitigar timing attack quando o e-mail não existe
const DUMMY_PASSWORD_HASH = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      return NextResponse.json(
        { error: 'Por favor, informe e-mail e senha.' },
        { status: 400 }
      );
    }

    if (!isPasswordWithinBcryptLimit(password)) {
      return NextResponse.json(
        { error: 'E-mail ou senha inválidos.' },
        { status: 401 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
      include: {
        events: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    if (!user) {
      // Executa comparação bcrypt dummy para equalizar tempo de resposta contra enumeração
      await comparePassword(password, DUMMY_PASSWORD_HASH);
      return NextResponse.json(
        { error: 'E-mail ou senha inválidos.' },
        { status: 401 }
      );
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'E-mail ou senha inválidos.' },
        { status: 401 }
      );
    }

    if (!user.emailVerifiedAt) {
      return NextResponse.json(
        {
          error:
            'Confirme seu e-mail antes de entrar. Verifique sua caixa de entrada ou solicite um novo link.',
          code: 'EMAIL_NOT_VERIFIED',
          email: user.email,
        },
        { status: 403 }
      );
    }

    const token = signJwt({
      userId: user.id,
      email: user.email,
      role: user.role,
      tokenVersion: user.tokenVersion,
    });

    const response = NextResponse.json({
      message: 'Login realizado com sucesso!',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      event: sanitizeEventPayload(user.events[0]),
    });

    response.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error: unknown) {
    console.error('Erro no login:', error);
    return NextResponse.json(
      { error: 'Ocorreu um erro ao processar o login. Tente novamente mais tarde.' },
      { status: 500 }
    );
  }
}
