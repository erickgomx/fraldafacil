import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { createPixPayment } from '@/lib/mercadopago';
import { calculatePaymentFees } from '@/lib/fees';
import { rejectOrder } from '@/lib/orders';
import {
  cleanDigits,
  isValidCpf,
  isValidEmail,
  isValidOrderAmount,
  MAX_ID_LENGTH,
  MAX_ORDER_AMOUNT,
  MAX_PAYER_EMAIL_LENGTH,
  MAX_PAYER_MESSAGE_LENGTH,
  MAX_PAYER_NAME_LENGTH,
  MAX_PAYER_PHONE_LENGTH,
  parseOptionalString,
} from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
      return NextResponse.json({ error: 'Payload inválido.' }, { status: 400 });
    }

    const {
      eventId,
      giftItemId,
      items,
      amount,
      payerName,
      payerEmail,
      payerPhone,
      payerCpf,
      payerMessage,
      pollGuess,
    } = rawBody as Record<string, unknown>;

    if (typeof eventId !== 'string' || eventId.trim() === '' || eventId.trim().length > MAX_ID_LENGTH) {
      return NextResponse.json(
        { error: 'Por favor, informe um evento válido.' },
        { status: 400 }
      );
    }
    const cleanEventId = eventId.trim();

    if (
      giftItemId !== undefined &&
      giftItemId !== null &&
      giftItemId !== '' &&
      (typeof giftItemId !== 'string' || giftItemId.trim().length > MAX_ID_LENGTH)
    ) {
      return NextResponse.json({ error: 'Identificador de presente inválido.' }, { status: 400 });
    }
    const cleanGiftItemId = typeof giftItemId === 'string' && giftItemId.trim() !== '' ? giftItemId.trim() : null;

    const hasCartItems = Array.isArray(items) && items.length > 0;

    if (!hasCartItems && !cleanGiftItemId && !isValidOrderAmount(amount)) {
      return NextResponse.json(
        { error: `O valor do presente deve estar entre R$ 1,00 e R$ ${MAX_ORDER_AMOUNT.toLocaleString('pt-BR')},00.` },
        { status: 400 }
      );
    }

    const parsedName = parseOptionalString(payerName, MAX_PAYER_NAME_LENGTH);
    if (!parsedName.valid) {
      return NextResponse.json(
        { error: `O nome deve ser um texto de até ${MAX_PAYER_NAME_LENGTH} caracteres.` },
        { status: 400 }
      );
    }

    const parsedEmail = parseOptionalString(payerEmail, MAX_PAYER_EMAIL_LENGTH);
    if (!parsedEmail.valid) {
      return NextResponse.json(
        { error: 'Por favor, informe um endereço de e-mail válido.' },
        { status: 400 }
      );
    }

    const parsedPhone = parseOptionalString(payerPhone, MAX_PAYER_PHONE_LENGTH);
    if (!parsedPhone.valid) {
      return NextResponse.json(
        { error: 'Por favor, informe um telefone válido.' },
        { status: 400 }
      );
    }

    const parsedCpf = parseOptionalString(payerCpf, 20);
    if (!parsedCpf.valid) {
      return NextResponse.json(
        { error: 'Por favor, informe um CPF válido.' },
        { status: 400 }
      );
    }

    const parsedMessage = parseOptionalString(payerMessage, MAX_PAYER_MESSAGE_LENGTH);
    if (!parsedMessage.valid) {
      return NextResponse.json(
        { error: `A mensagem deve ter no máximo ${MAX_PAYER_MESSAGE_LENGTH} caracteres.` },
        { status: 400 }
      );
    }

    const trimmedEmail = parsedEmail.value;
    if (trimmedEmail && !isValidEmail(trimmedEmail)) {
      return NextResponse.json(
        { error: 'Por favor, informe um endereço de e-mail válido.' },
        { status: 400 }
      );
    }

    // CPF opcional: valida apenas se o convidado optar por informar
    const digitsCpf = cleanDigits(parsedCpf.value);
    if (digitsCpf && !isValidCpf(digitsCpf)) {
      return NextResponse.json(
        { error: 'Por favor, informe um CPF válido.' },
        { status: 400 }
      );
    }

    const resolvedPayerName = parsedName.value || 'Convidado Anônimo';
    const resolvedPayerEmail = (trimmedEmail || 'convidado@fralda.online').toLowerCase();

    const numAmount = cleanGiftItemId ? 0 : Math.round(Number(amount) * 100) / 100;

    // Verifica se o evento existe
    const event = await prisma.event.findUnique({
      where: { id: cleanEventId },
      include: { user: true },
    });

    if (!event || !event.user?.emailVerifiedAt) {
      return NextResponse.json({ error: 'Evento não encontrado.' }, { status: 404 });
    }

    if (!event.mpConnected || !event.mpAccessToken) {
      return NextResponse.json(
        {
          error:
            'Os pais ainda estão finalizando a configuração de recebimento deste chá. Tente novamente em breve.',
        },
        { status: 409 }
      );
    }

    // Se o sorteio estiver ativo, exige identificação mínima (nome + e-mail ou WhatsApp)
    const isRaffleActive = false;
    if (isRaffleActive) {
      const trimmedName = parsedName.value;
      const hasValidName =
        trimmedName.length >= 2 && trimmedName.toLowerCase() !== 'convidado anônimo';
      const cleanPhoneDigits = cleanDigits(parsedPhone.value);
      const hasValidContact =
        (trimmedEmail !== '' && isValidEmail(trimmedEmail)) || cleanPhoneDigits.length >= 10;

      if (!hasValidName || !hasValidContact) {
        return NextResponse.json(
          {
            error:
              'Para concorrer ao sorteio deste chá, informe seu nome e pelo menos um e-mail ou WhatsApp de contato.',
          },
          { status: 400 }
        );
      }
    }

    const allowPollGuess = event.eventType !== 'FRALDA' && !event.revealedGender;

    // Se houver carrinho multi-itens ou giftItemId, valida propriedade e preço no servidor
    let giftTitle = 'Presente em Dinheiro';
    let basePresentAmount = numAmount;
    let validGiftId: string | null = null;
    let serializedItemsJson: string | null = null;

    if (hasCartItems) {
      const rawItems = items as Array<Record<string, unknown>>;
      if (rawItems.length > 30) {
        return NextResponse.json({ error: 'Limite máximo de 30 itens por pedido.' }, { status: 400 });
      }

      const catalogIds = rawItems
        .map((it) => (typeof it?.giftItemId === 'string' ? it.giftItemId.trim() : ''))
        .filter((id) => id.length > 0);

      const dbGifts = catalogIds.length > 0
        ? await prisma.giftItem.findMany({
            where: { id: { in: catalogIds }, eventId: cleanEventId, active: true },
          })
        : [];
      const giftMap = new Map(dbGifts.map((g) => [g.id, g]));

      const validatedItems: Array<{ giftItemId?: string; title: string; price: number; quantity: number }> = [];
      let sum = 0;

      for (const it of rawItems) {
        if (!it || typeof it !== 'object') {
          return NextResponse.json({ error: 'Item do carrinho inválido.' }, { status: 400 });
        }
        const qty = Math.trunc(Number(it.quantity ?? 1));
        if (!Number.isFinite(qty) || qty < 1 || qty > 50) {
          return NextResponse.json({ error: 'Quantidade de item inválida.' }, { status: 400 });
        }
        const itemId = typeof it.giftItemId === 'string' && it.giftItemId.trim() ? it.giftItemId.trim() : undefined;
        if (itemId) {
          const dbGift = giftMap.get(itemId);
          if (!dbGift) {
            return NextResponse.json({ error: 'Um ou mais presentes do carrinho estão indisponíveis.' }, { status: 400 });
          }
          validatedItems.push({ giftItemId: dbGift.id, title: dbGift.title, price: dbGift.price, quantity: qty });
          sum += dbGift.price * qty;
        } else {
          const itemTitle = typeof it.title === 'string' ? it.title.trim().slice(0, 120) : '';
          const itemPrice = Math.round(Number(it.price) * 100) / 100;
          if (!itemTitle || !Number.isFinite(itemPrice) || itemPrice < 1 || itemPrice > MAX_ORDER_AMOUNT) {
            return NextResponse.json({ error: 'Item personalizado do carrinho inválido.' }, { status: 400 });
          }
          validatedItems.push({ title: itemTitle, price: itemPrice, quantity: qty });
          sum += itemPrice * qty;
        }
      }

      basePresentAmount = Math.round(sum * 100) / 100;
      if (!Number.isFinite(basePresentAmount) || basePresentAmount < 1 || basePresentAmount > MAX_ORDER_AMOUNT) {
        return NextResponse.json(
          { error: `O valor total do carrinho deve estar entre R$ 1,00 e R$ ${MAX_ORDER_AMOUNT.toLocaleString('pt-BR')},00.` },
          { status: 400 }
        );
      }
      serializedItemsJson = JSON.stringify(validatedItems);
      validGiftId = validatedItems[0]?.giftItemId ?? null;
      giftTitle = validatedItems
        .map((i) => (i.quantity > 1 ? `${i.quantity}x ${i.title}` : i.title))
        .join(', ')
        .slice(0, 200);
    } else if (cleanGiftItemId) {
      const gift = await prisma.giftItem.findUnique({
        where: { id: cleanGiftItemId },
      });
      if (!gift || gift.eventId !== cleanEventId || !gift.active) {
        return NextResponse.json({ error: 'Presente indisponível.' }, { status: 400 });
      }
      giftTitle = gift.title;
      basePresentAmount = gift.price;
      validGiftId = gift.id;
    }

    // Calcula o split de taxas
    const feePayer = (event.feePayer as 'GUEST' | 'PARENTS') || 'GUEST';
    const feeCalc = calculatePaymentFees({
      baseAmount: basePresentAmount,
      paymentMethod: 'PIX',
      feePayer,
    });

    // 1. Cria a Order no banco de dados com status PENDING
    const order = await prisma.order.create({
      data: {
        eventId: cleanEventId,
        giftItemId: validGiftId,
        itemsJson: serializedItemsJson,
        amount: feeCalc.chargeAmount,
        netAmount: feeCalc.parentsNetAmount,
        feeAmount: feeCalc.totalFee,
        platformFee: feeCalc.platformFee,
        gatewayFee: feeCalc.gatewayFee,
        feePayer: feeCalc.feePayer,
        payerName: resolvedPayerName,
        payerEmail: resolvedPayerEmail,
        payerPhone: parsedPhone.value || null,
        payerCpf: digitsCpf || null,
        payerMessage: parsedMessage.value || null,
        pollGuess: allowPollGuess && (pollGuess === 'BOY' || pollGuess === 'GIRL') ? pollGuess : null,
        paymentMethod: 'PIX',
        status: 'PENDING',
      },
    });

    // 2. Gera o Pix no Mercado Pago com Split Oficial via application_fee
    let pixData;
    try {
      pixData = await createPixPayment({
        orderId: order.id,
        eventId: event.id,
        amount: feeCalc.chargeAmount,
        description: `${giftTitle} - ${event.parentsNames}`,
        payerEmail: order.payerEmail,
        payerName: order.payerName,
        payerCpf: digitsCpf || null,
        sellerAccessToken: event.mpAccessToken || null,
        sellerRefreshToken: event.mpRefreshToken || null,
        applicationFee: feeCalc.platformFee,
      });
    } catch (mpErr) {
      await rejectOrder(order.id);
      throw mpErr;
    }

    // 3. Atualiza o pedido com o ID da transação
    await prisma.order.update({
      where: { id: order.id },
      data: {
        mpPaymentId: pixData.id,
      },
    });

    return NextResponse.json({
      orderId: order.id,
      paymentId: pixData.id,
      status: pixData.status,
      qrCode: pixData.qrCode,
      qrCodeBase64: pixData.qrCodeBase64,
      chargeAmount: feeCalc.chargeAmount,
      baseAmount: feeCalc.baseAmount,
      feePayer: feeCalc.feePayer,
    });
  } catch (error: unknown) {
    console.error('Erro ao criar pedido Pix:', error);
    const rawMsg = error instanceof Error ? error.message : '';
    const lowerMsg = rawMsg.toLowerCase();

    let friendlyMsg =
      process.env.NODE_ENV === 'production'
        ? 'Não foi possível gerar o pagamento Pix no momento. Por favor, tente novamente em instantes.'
        : rawMsg || 'Erro ao processar Pix.';

    if (lowerMsg.includes('without key enabled for qr')) {
      friendlyMsg =
        'O organizador ainda não ativou uma chave Pix na conta do Mercado Pago. Assim que ativar, tente novamente.';
    } else if (lowerMsg.includes('application_fee')) {
      friendlyMsg =
        'Não foi possível concluir o pagamento para esta conta no momento. Se você for o organizador, conecte uma conta do Mercado Pago diferente nas configurações do painel.';
    }

    return NextResponse.json({ error: friendlyMsg }, { status: 500 });
  }
}
