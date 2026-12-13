import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, getSession, revokeUserSessions } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST() {
  try {
    const session = await getSession();
    if (session?.userId) {
      await revokeUserSessions(session.userId);
    }
  } catch (error) {
    console.error('Erro ao revogar sessões no logout:', error);
  }

  const response = NextResponse.json({ message: 'Logout realizado com sucesso.' });
  response.cookies.set(AUTH_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
