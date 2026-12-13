import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import prisma from '@/lib/prisma';
import { approveOrder, rejectOrder } from '@/lib/orders';
import { cardStatusMessage, createCardPayment } from '@/lib/mercadopago';
import { calculatePaymentFees } from '@/lib/fees';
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

const MAX_INSTALLMENTS = 12;

/**
 * Processa um presente pago com cartão de crédito via Mercado Pago.
 *
 * O cartão é tokenizado no navegador pelo Card Payment Brick do Mercado Pago:
 * nenhum dado sensível (número, CVV, validade) passa por este servidor —
 * recebemos apenas o `token` de uso único.
 */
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
      card,
      idempotencyKey,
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

    if (!card || typeof card !== 'object' || Array.isArray(card)) {
      return NextResponse.json({ error: 'Dados do cartão incompletos.' }, { status: 400 });
    }
    const cardObj = card as {
      token?: unknown;
      payment_method_id?: unknown;
      issuer_id?: unknown;
      installments?: unknown;
      transaction_amount?: unknown;
      payer?: {
        email?: unknown;
        identification?: { type?: unknown; number?: unknown };
      };
    };

    if (
      typeof cardObj.token !== 'string' ||
      cardObj.token.trim() === '' ||
      cardObj.token.length > 200 ||
      typeof cardObj.payment_method_id !== 'string' ||
      cardObj.payment_method_id.trim() === '' ||
      cardObj.payment_method_id.length > 50
    ) {
      return NextResponse.json({ error: 'Dados do cartão incompletos.' }, { status: 400 });
    }

    const parsedCardEmail = parseOptionalString(cardObj.payer?.email, MAX_PAYER_EMAIL_LENGTH);
    if (!parsedCardEmail.valid || (parsedCardEmail.value && !isValidEmail(parsedCardEmail.value))) {
      return NextResponse.json(
        { error: 'Por favor, informe um endereço de e-mail válido.' },
        { status: 400 }
      );
    }

    const rawCardIdNumber = cardObj.payer?.identification?.number;
    const rawCardIdType =
      typeof cardObj.payer?.identification?.type === 'string'
        ? cardObj.payer.identification.type.trim().toUpperCase()
        : 'CPF';
    const parsedCardIdNumber = parseOptionalString(
      rawCardIdNumber !== undefined && rawCardIdNumber !== null ? String(rawCardIdNumber) : '',
      20
    );
    if (!parsedCardIdNumber.valid) {
      return NextResponse.json({ error: 'Documento de identificação inválido.' }, { status: 400 });
    }

    const cleanCpfDigits = cleanDigits(parsedCpf.value || (rawCardIdType === 'CPF' ? parsedCardIdNumber.value : ''));
    if (cleanCpfDigits && !isValidCpf(cleanCpfDigits)) {
      return NextResponse.json(
        { error: 'Por favor, informe um CPF válido.' },
        { status: 400 }
      );
    }

    const event = await prisma.event.findUnique({
      where: { id: cleanEventId },
      include: { user: { select: { emailVerifiedAt: true } } },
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
    const isRaffleActive = Boolean(event.raffleEnabled && !event.raffleDrawnAt);
    if (isRaffleActive) {
      const trimmedName = parsedName.value;
      const hasValidName =
        trimmedName.length >= 2 && trimmedName.toLowerCase() !== 'convidado anônimo';
      const cardEmail = parsedCardEmail.value;
      const effectiveEmailForCheck =
        trimmedEmail ||
        (cardEmail && cardEmail.toLowerCase() !== 'convidado@fralda.online' ? cardEmail : '');
      const cleanPhoneDigits = cleanDigits(parsedPhone.value);
      const hasValidContact =
        (effectiveEmailForCheck !== '' && isValidEmail(effectiveEmailForCheck)) ||
        cleanPhoneDigits.length >= 10;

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

    // O valor é sempre validado pelo servidor quando há carrinho multi-itens ou presente do catálogo
    const hasCartItems = Array.isArray(items) && items.length > 0;
    let baseAmount = 0;
    let giftTitle = 'Presente em Dinheiro';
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

      baseAmount = Math.round(sum * 100) / 100;
      serializedItemsJson = JSON.stringify(validatedItems);
      validGiftId = validatedItems[0]?.giftItemId ?? null;
      giftTitle = validatedItems
        .map((i) => (i.quantity > 1 ? `${i.quantity}x ${i.title}` : i.title))
        .join(', ')
        .slice(0, 200);
    } else if (cleanGiftItemId) {
      const gift = await prisma.giftItem.findUnique({ where: { id: cleanGiftItemId } });
      if (!gift || gift.eventId !== cleanEventId || !gift.active) {
        return NextResponse.json({ error: 'Presente indisponível.' }, { status: 400 });
      }
      baseAmount = gift.price;
      giftTitle = gift.title;
      validGiftId = gift.id;
    } else {
      if (!isValidOrderAmount(amount)) {
        return NextResponse.json(
          { error: `O valor do presente deve estar entre R$ 1,00 e R$ ${MAX_ORDER_AMOUNT.toLocaleString('pt-BR')},00.` },
          { status: 400 }
        );
      }
      baseAmount = Number(amount);
    }

    if (!Number.isFinite(baseAmount) || baseAmount < 1 || baseAmount > MAX_ORDER_AMOUNT) {
      return NextResponse.json(
        { error: `O valor do presente deve estar entre R$ 1,00 e R$ ${MAX_ORDER_AMOUNT.toLocaleString('pt-BR')},00.` },
        { status: 400 }
      );
    }
    baseAmount = Math.round(baseAmount * 100) / 100;

    // Calcula o split de taxas
    const feePayer = (event.feePayer as 'GUEST' | 'PARENTS') || 'GUEST';
    const feeCalc = calculatePaymentFees({
      baseAmount,
      paymentMethod: 'CREDIT_CARD',
      feePayer,
    });

    const finalChargeAmount = feeCalc.chargeAmount;

    // O Brick calcula as parcelas a partir do valor exibido; se divergir além do limite, recusa
    if (cardObj.transaction_amount != null) {
      const rawBrick = Number(cardObj.transaction_amount);
      if (!Number.isFinite(rawBrick)) {
        return NextResponse.json(
          { error: 'Valor de pagamento inválido.' },
          { status: 400 }
        );
      }
      const brickAmount = Math.round(rawBrick * 100) / 100;
      if (Math.abs(brickAmount - finalChargeAmount) > 0.05) {
        return NextResponse.json(
          { error: 'O valor do pagamento não confere. Recarregue a página e tente novamente.' },
          { status: 400 }
        );
      }
    }

    const rawInstallments = Number(cardObj.installments);
    const installments = Number.isFinite(rawInstallments)
      ? Math.min(Math.max(Math.trunc(rawInstallments) || 1, 1), MAX_INSTALLMENTS)
      : 1;

    const resolvedPayerName = parsedName.value || 'Convidado Anônimo';
    const resolvedPayerEmail = (
      trimmedEmail ||
      parsedCardEmail.value ||
      'convidado@fralda.online'
    ).toLowerCase();

    const order = await prisma.order.create({
      data: {
        eventId: cleanEventId,
        giftItemId: validGiftId,
        itemsJson: serializedItemsJson,
        amount: finalChargeAmount,
        netAmount: feeCalc.parentsNetAmount,
        feeAmount: feeCalc.totalFee,
        platformFee: feeCalc.platformFee,
        gatewayFee: feeCalc.gatewayFee,
        feePayer: feeCalc.feePayer,
        payerName: resolvedPayerName,
        payerEmail: resolvedPayerEmail,
        payerPhone: parsedPhone.value || null,
        payerCpf: cleanCpfDigits || null,
        payerMessage: parsedMessage.value || null,
        pollGuess: allowPollGuess && (pollGuess === 'BOY' || pollGuess === 'GIRL') ? pollGuess : null,
        paymentMethod: 'CREDIT_CARD',
        status: 'PENDING',
      },
    });

    // ----- Processamento Real Mercado Pago -----
    let result;
    try {
      const issuerId =
        typeof cardObj.issuer_id === 'string' || typeof cardObj.issuer_id === 'number'
          ? cardObj.issuer_id
          : undefined;
      result = await createCardPayment({
        orderId: order.id,
        eventId: event.id,
        amount: finalChargeAmount,
        description: `${giftTitle} - ${event.parentsNames}`,
        token: cardObj.token.trim(),
        paymentMethodId: cardObj.payment_method_id.trim(),
        issuerId,
        installments,
        payerEmail: parsedCardEmail.value || order.payerEmail,
        payerName: order.payerName,
        identification: cleanCpfDigits
          ? { type: 'CPF', number: cleanCpfDigits }
          : parsedCardIdNumber.value
            ? { type: rawCardIdType, number: parsedCardIdNumber.value }
            : undefined,
        sellerAccessToken: event.mpAccessToken || null,
        sellerRefreshToken: event.mpRefreshToken || null,
        applicationFee: feeCalc.platformFee,
        idempotencyKey:
          typeof idempotencyKey === 'string' && idempotencyKey.trim().length >= 8 && idempotencyKey.length <= 64
            ? idempotencyKey.trim()
            : randomUUID(),
      });
    } catch (err) {
      console.error('Erro ao criar pagamento com cartão no Mercado Pago:', err);
      await rejectOrder(order.id);
      return NextResponse.json(
        {
          orderId: order.id,
          status: 'rejected',
          message: 'Não foi possível processar o cartão. Revise os dados ou pague via Pix.',
        },
        { status: 200 }
      );
    }

    await prisma.order.update({
      where: { id: order.id },
      data: {
        mpPaymentId: result.id,
      },
    });

    let raffleTicketNumber: number | null = null;
    if (result.status === 'approved') {
      await approveOrder(order.id);
      const updatedOrder = await prisma.order.findUnique({
        where: { id: order.id },
        select: { raffleTicketNumber: true },
      });
      raffleTicketNumber = updatedOrder?.raffleTicketNumber ?? null;
    } else if (result.status === 'rejected' || result.status === 'cancelled') {
      await rejectOrder(order.id);
    }

    return NextResponse.json({
      orderId: order.id,
      paymentId: result.id,
      status: result.status,
      statusDetail: result.statusDetail,
      message: cardStatusMessage(result.status, result.statusDetail),
      raffleTicketNumber,
    });
  } catch (error) {
    console.error('Erro ao processar pagamento com cartão:', error);
    return NextResponse.json(
      { error: 'Ocorreu um erro ao processar o pagamento. Tente novamente.' },
      { status: 500 }
    );
  }
}
