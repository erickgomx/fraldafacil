/**
 * ============================================================================
 * INTEGRAÇÃO COM SUPABASE STORAGE (Upload Seguro de Foto de Capa)
 * ============================================================================
 * Realiza upload, validação de cabeçalho binário (magic bytes) e remoção
 * de fotos de capa do evento diretamente no bucket público configurado (`capas`)
 * usando a chave administrativa do servidor (`SUPABASE_SERVICE_ROLE_KEY`).
 */

import { randomUUID } from 'crypto';

export interface SupabaseStorageConfig {
  url: string;
  serviceRoleKey: string;
  bucket: string;
}

export interface MagicBytesValidationResult {
  valid: boolean;
  mimeType?: 'image/jpeg' | 'image/png' | 'image/webp';
  ext?: 'jpg' | 'png' | 'webp';
}

export function getSupabaseStorageConfig(): SupabaseStorageConfig | null {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '')
    .trim()
    .replace(/\/$/, '');
  const serviceRoleKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  const bucket = (process.env.SUPABASE_COVERS_BUCKET || 'capas').trim() || 'capas';

  if (!url || !serviceRoleKey) {
    return null;
  }

  return { url, serviceRoleKey, bucket };
}

/**
 * Valida a assinatura binária real do arquivo (magic bytes) para impedir
 * envio de HTML, SVG, scripts ou executáveis disfarçados de imagem.
 */
export function validateImageMagicBytes(buffer: Buffer): MagicBytesValidationResult {
  if (!buffer || buffer.length < 12) {
    return { valid: false };
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { valid: true, mimeType: 'image/jpeg', ext: 'jpg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { valid: true, mimeType: 'image/png', ext: 'png' };
  }

  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { valid: true, mimeType: 'image/webp', ext: 'webp' };
  }

  return { valid: false };
}

/**
 * Remove segmentos de metadados sensíveis (APP1–APP15: EXIF/GPS/XMP/IPTC e COM)
 * de buffers JPEG mantendo os marcadores essenciais da imagem intactos.
 */
function stripJpegMetadata(buffer: Buffer): Buffer {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    return buffer;
  }

  const chunks: Buffer[] = [buffer.subarray(0, 2)];
  let offset = 2;

  while (offset < buffer.length) {
    if (buffer[offset] !== 0xff) {
      return buffer;
    }

    // Pula eventuais bytes de preenchimento 0xFF
    let markerPos = offset;
    while (markerPos < buffer.length && buffer[markerPos] === 0xff) {
      markerPos++;
    }
    if (markerPos >= buffer.length) {
      return buffer;
    }

    const marker = buffer[markerPos];
    const nextOffset = markerPos + 1;

    // Marcadores sem payload (SOI, EOI, TEM, RST0–RST7)
    if (
      marker === 0xd8 ||
      marker === 0xd9 ||
      marker === 0x01 ||
      (marker >= 0xd0 && marker <= 0xd7)
    ) {
      chunks.push(buffer.subarray(offset, nextOffset));
      offset = nextOffset;
      if (marker === 0xd9) {
        break;
      }
      continue;
    }

    // SOS (Start of Scan): copia dados comprimidos + EOI até o fim
    if (marker === 0xda) {
      chunks.push(buffer.subarray(offset));
      break;
    }

    // Marcadores com comprimento de 2 bytes (big-endian, inclui os 2 bytes de tamanho)
    if (nextOffset + 2 > buffer.length) {
      return buffer;
    }
    const segLen = buffer.readUInt16BE(nextOffset);
    const segEnd = nextOffset + segLen;
    if (segLen < 2 || segEnd > buffer.length) {
      return buffer;
    }

    // Remove APP1–APP15 (0xE1–0xEF: EXIF, GPS, XMP, etc.) e COM (0xFE: comentários)
    const isMetadataSegment = (marker >= 0xe1 && marker <= 0xef) || marker === 0xfe;
    if (!isMetadataSegment) {
      chunks.push(buffer.subarray(offset, segEnd));
    }

    offset = segEnd;
  }

  return Buffer.concat(chunks);
}

const PNG_METADATA_CHUNKS = new Set(['eXIf', 'tEXt', 'zTXt', 'iTXt']);

/**
 * Remove chunks de metadados EXIF e texto (`eXIf`, `tEXt`, `zTXt`, `iTXt`)
 * de buffers PNG mantendo a integridade dos chunks de imagem.
 */
function stripPngMetadata(buffer: Buffer): Buffer {
  if (buffer.length < 8) {
    return buffer;
  }

  const chunks: Buffer[] = [buffer.subarray(0, 8)];
  let offset = 8;

  while (offset < buffer.length) {
    if (offset + 12 > buffer.length) {
      return buffer;
    }

    const dataLength = buffer.readUInt32BE(offset);
    const chunkType = buffer.subarray(offset + 4, offset + 8).toString('ascii');
    const chunkEnd = offset + 12 + dataLength;

    if (chunkEnd > buffer.length) {
      return buffer;
    }

    if (!PNG_METADATA_CHUNKS.has(chunkType)) {
      chunks.push(buffer.subarray(offset, chunkEnd));
    }

    offset = chunkEnd;
    if (chunkType === 'IEND') {
      break;
    }
  }

  return Buffer.concat(chunks);
}

const WEBP_METADATA_CHUNKS = new Set(['EXIF', 'XMP ']);

/**
 * Remove chunks `EXIF` e `XMP ` de containers WebP (RIFF), atualizando flags VP8X
 * e o tamanho total no cabeçalho RIFF.
 */
function stripWebpMetadata(buffer: Buffer): Buffer {
  if (
    buffer.length < 12 ||
    buffer.subarray(0, 4).toString('ascii') !== 'RIFF' ||
    buffer.subarray(8, 12).toString('ascii') !== 'WEBP'
  ) {
    return buffer;
  }

  const keptChunks: Buffer[] = [];
  let offset = 12;
  let strippedAny = false;

  while (offset + 8 <= buffer.length) {
    const fourCC = buffer.subarray(offset, offset + 4).toString('ascii');
    const chunkSize = buffer.readUInt32LE(offset + 4);
    const paddedSize = chunkSize + (chunkSize % 2);
    const chunkEnd = offset + 8 + paddedSize;

    if (chunkEnd > buffer.length) {
      return buffer;
    }

    if (WEBP_METADATA_CHUNKS.has(fourCC)) {
      strippedAny = true;
    } else if (fourCC === 'VP8X' && chunkSize >= 1) {
      const vp8xCopy = Buffer.from(buffer.subarray(offset, chunkEnd));
      // Limpa bits de EXIF (0x08) e XMP (0x04) no byte de flags do VP8X
      vp8xCopy[8] = vp8xCopy[8] & ~(0x08 | 0x04);
      keptChunks.push(vp8xCopy);
    } else {
      keptChunks.push(buffer.subarray(offset, chunkEnd));
    }

    offset = chunkEnd;
  }

  if (!strippedAny) {
    return buffer;
  }

  const body = Buffer.concat(keptChunks);
  const header = Buffer.alloc(12);
  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(4 + body.length, 4);
  header.write('WEBP', 8, 'ascii');
  return Buffer.concat([header, body]);
}

/**
 * Remove metadados sensíveis (EXIF/GPS/XMP/comentários) de imagens JPG, PNG ou WebP
 * sem dependências nativas externas.
 */
export function stripImageMetadata(
  buffer: Buffer,
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp'
): Buffer {
  if (!buffer || buffer.length === 0) return buffer;
  if (mimeType === 'image/jpeg') return stripJpegMetadata(buffer);
  if (mimeType === 'image/png') return stripPngMetadata(buffer);
  if (mimeType === 'image/webp') return stripWebpMetadata(buffer);
  return buffer;
}

export async function uploadCoverToSupabase(params: {
  eventId: string;
  buffer: Buffer;
  contentType: string;
  ext: string;
}): Promise<{ publicUrl: string }> {
  const config = getSupabaseStorageConfig();
  if (!config) {
    throw new Error('Configuração do Supabase Storage ausente no servidor.');
  }

  const safeEventId = params.eventId.replace(/[^a-zA-Z0-9_-]/g, '');
  const safeExt = params.ext.replace(/[^a-z0-9]/gi, '').toLowerCase();
  const objectPath = `${safeEventId}/${Date.now()}-${randomUUID().slice(0, 8)}.${safeExt}`;

  const uploadUrl = `${config.url}/storage/v1/object/${encodeURIComponent(config.bucket)}/${objectPath}`;
  const res = await fetch(uploadUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.serviceRoleKey}`,
      apikey: config.serviceRoleKey,
      'Content-Type': params.contentType,
      'x-upsert': 'true',
      'cache-control': '31536000',
    },
    body: new Uint8Array(params.buffer),
    cache: 'no-store',
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(
      `Falha ao enviar imagem para o Supabase Storage (HTTP ${res.status}): ${errText.slice(0, 200)}`
    );
  }

  const publicUrl = `${config.url}/storage/v1/object/public/${config.bucket}/${objectPath}`;
  return { publicUrl };
}

export async function deleteCoverFromSupabaseByUrl(
  coverImageUrl: string | null | undefined
): Promise<void> {
  if (!coverImageUrl) return;

  const config = getSupabaseStorageConfig();
  if (!config) return;

  const publicPrefix = `${config.url}/storage/v1/object/public/${config.bucket}/`;
  if (!coverImageUrl.startsWith(publicPrefix)) {
    return;
  }

  const objectPath = coverImageUrl.slice(publicPrefix.length).split('?')[0];
  if (!objectPath) return;

  try {
    const segments = objectPath.split('/').filter(Boolean);
    if (segments.some((seg) => seg === '.' || seg === '..')) {
      return;
    }

    const encodedPath = segments.map((seg) => encodeURIComponent(seg)).join('/');

    await fetch(
      `${config.url}/storage/v1/object/${encodeURIComponent(config.bucket)}/${encodedPath}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${config.serviceRoleKey}`,
          apikey: config.serviceRoleKey,
        },
        cache: 'no-store',
      }
    );
  } catch (err) {
    console.warn('[Supabase Storage] Falha não bloqueante ao remover capa antiga:', err);
  }
}
