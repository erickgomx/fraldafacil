import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import {
  hashPassword,
  signEmailVerificationToken,
  sanitizeEventPayload,
  isPasswordWithinBcryptLimit,
  MAX_PASSWORD_BYTES,
} from '@/lib/auth';
import {
  DEFAULT_GIFT_ITEMS,
  DEFAULT_STORY_MESSAGES,
  getDefaultGiftItems,
} from '@/lib/default-gifts';
import { LOCALE_COOKIE_NAME, normalizeLocale } from '@/lib/i18n/types';
import { sendEmailVerificationEmail } from '@/lib/email';
import {
  isValidEmail,
  isValidEventType,
  parseEventDateInput,
  sanitizeSlug,
  validateSlug,
} from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      password,
      confirmPassword,
      slug: rawSlug,
      eventType = 'REVELACAO',
      noNameYet = false,
      babyName,
      boyName,
      girlName,
      eventDate,
    } = body;

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      typeof rawSlug !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !password ||
      !rawSlug.trim()
    ) {
      return NextResponse.json(
        { error: 'Por favor, preencha todos os campos obrigatórios.' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'A senha deve conter no mínimo 6 caracteres.' },
        { status: 400 }
      );
    }

    if (!isPasswordWithinBcryptLimit(password)) {
      return NextResponse.json(
        { error: `A senha deve ter no máximo ${MAX_PASSWORD_BYTES} bytes.` },
        { status: 400 }
      );
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return NextResponse.json(
        { error: 'As senhas digitadas não coincidem.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidEmail(normalizedEmail)) {
      return NextResponse.json(
        { error: 'Por favor, informe um endereço de e-mail válido.' },
        { status: 400 }
      );
    }

    if (!isValidEventType(eventType)) {
      return NextResponse.json(
        { error: 'Modalidade de evento inválida.' },
        { status: 400 }
      );
    }

    const slug = sanitizeSlug(rawSlug);
    const slugCheck = validateSlug(slug);
    if (!slugCheck.valid) {
      return NextResponse.json(
        { error: slugCheck.error || 'Por favor, informe um link válido para o evento.' },
        { status: 400 }
      );
    }

    // Verifica se já existe usuário com esse e-mail
    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Este e-mail já está cadastrado. Faça login ou utilize outro.' },
        { status: 409 }
      );
    }

    // Verifica se o slug já está em uso
    const existingEvent = await prisma.event.findUnique({
      where: { slug },
    });

    if (existingEvent) {
      return NextResponse.json(
        { error: `O link "${slug}" já está em uso. Por favor, escolha outro link.` },
        { status: 409 }
      );
    }

    const hashedPassword = await hashPassword(password);
    let parsedEventDate: Date;
    if (eventDate !== undefined && eventDate !== null && String(eventDate).trim() !== '') {
      const parsed = parseEventDateInput(eventDate);
      if (!parsed) {
        return NextResponse.json({ error: 'Data do evento inválida.' }, { status: 400 });
      }
      parsedEventDate = parsed;
    } else {
      const defaultDateStr = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10);
      parsedEventDate = parseEventDateInput(defaultDateStr)!;
    }

    const resolvedLocale =
      normalizeLocale(body?.locale) ||
      normalizeLocale(req.cookies.get(LOCALE_COOKIE_NAME)?.value) ||
      'pt';
    const initialGiftItems = getDefaultGiftItems(resolvedLocale) || DEFAULT_GIFT_ITEMS;
    const joinerByLocale = { pt: 'ou', en: 'or', es: 'o' } as const;

    let resolvedBabyName: string | null = null;
    let resolvedBoyName: string | null = null;
    let resolvedGirlName: string | null = null;

    if (!noNameYet) {
      resolvedBoyName = boyName?.trim() || null;
      resolvedGirlName = girlName?.trim() || null;

      if (babyName?.trim()) {
        resolvedBabyName = babyName.trim();
      } else if (resolvedBoyName && resolvedGirlName) {
        resolvedBabyName = `${resolvedBoyName} ${joinerByLocale[resolvedLocale]} ${resolvedGirlName}`;
      } else if (resolvedBoyName) {
        resolvedBabyName = resolvedBoyName;
      } else if (resolvedGirlName) {
        resolvedBabyName = resolvedGirlName;
      }
    }

    // Criação atômica do usuário (pendente de verificação), evento e presentes padrão
    const newUser = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        emailVerifiedAt: null,
        events: {
          create: {
            slug,
            eventType,
            babyName: resolvedBabyName,
            boyName: resolvedBoyName,
            girlName: resolvedGirlName,
            parentsNames: name.trim(),
            eventDate: parsedEventDate,
            themeColor: '#38BDF8',
            storyMessage: DEFAULT_STORY_MESSAGES[resolvedLocale],
            items: {
              create: initialGiftItems.map((item) => ({
                title: item.title,
                description: item.description,
                price: item.price,
                imageUrl: item.imageUrl,
                category: item.category,
                active: true,
              })),
            },
          },
        },
      },
      include: {
        events: true,
      },
    });

    const verificationToken = signEmailVerificationToken({
      userId: newUser.id,
      email: newUser.email,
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
      to: newUser.email,
      name: newUser.name,
      verifyLink,
    }).catch((err) => {
      console.warn('[Verify Email] Falha não bloqueante no envio de confirmação:', err);
      return { success: false };
    });

    return NextResponse.json(
      {
        message: 'Cadastro criado! Enviamos um link de confirmação para o seu e-mail.',
        requiresEmailVerification: true,
        emailSent: emailResult.success,
        email: newUser.email,
        ...(process.env.NODE_ENV !== 'production' ? { devVerifyUrl: verifyLink } : {}),
        event: sanitizeEventPayload(newUser.events[0]),
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('Erro no registro:', error);
    return NextResponse.json(
      { error: 'Não foi possível completar o cadastro. Por favor, tente novamente.' },
      { status: 500 }
    );
  }
}
