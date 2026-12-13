import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { stripImageMetadata, validateImageMagicBytes } from '../lib/storage';

function makePngChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4); // CRC placeholder para testes estruturais de chunks
  return Buffer.concat([len, typeBuf, data, crc]);
}

function makeWebpChunk(fourCC: string, data: Buffer): Buffer {
  const header = Buffer.alloc(8);
  header.write(fourCC, 0, 'ascii');
  header.writeUInt32LE(data.length, 4);
  const pad = data.length % 2 === 1 ? Buffer.from([0x00]) : Buffer.alloc(0);
  return Buffer.concat([header, data, pad]);
}

describe('validateImageMagicBytes', () => {
  it('aceita assinatura binária JPEG válida', () => {
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01]);
    assert.deepEqual(validateImageMagicBytes(jpeg), {
      valid: true,
      mimeType: 'image/jpeg',
      ext: 'jpg',
    });
  });

  it('aceita assinatura binária PNG válida', () => {
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);
    assert.deepEqual(validateImageMagicBytes(png), {
      valid: true,
      mimeType: 'image/png',
      ext: 'png',
    });
  });

  it('aceita assinatura binária WebP válida', () => {
    const webp = Buffer.from('RIFF\x24\x00\x00\x00WEBPVP8 ', 'latin1');
    assert.deepEqual(validateImageMagicBytes(webp), {
      valid: true,
      mimeType: 'image/webp',
      ext: 'webp',
    });
  });

  it('rejeita SVG, HTML, buffers curtos e conteúdo arbitrário', () => {
    assert.deepEqual(
      validateImageMagicBytes(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>', 'utf8')),
      { valid: false }
    );
    assert.deepEqual(
      validateImageMagicBytes(Buffer.from('<!DOCTYPE html><html></html>', 'utf8')),
      { valid: false }
    );
    assert.deepEqual(validateImageMagicBytes(Buffer.from([0xff, 0xd8, 0xff])), { valid: false });
    assert.deepEqual(validateImageMagicBytes(Buffer.alloc(24, 0x41)), { valid: false });
  });
});

describe('stripImageMetadata', () => {
  it('remove segmentos APP1 (EXIF/GPS) e COM de JPEG mantendo APP0, SOS e dados de imagem', () => {
    const soi = Buffer.from([0xff, 0xd8]);
    // APP0 (JFIF) — deve ser mantido
    const app0Payload = Buffer.from('JFIF\x00\x01\x01\x00\x00\x01\x00\x01\x00\x00', 'latin1');
    const app0Len = Buffer.alloc(2);
    app0Len.writeUInt16BE(app0Payload.length + 2, 0);
    const app0 = Buffer.concat([Buffer.from([0xff, 0xe0]), app0Len, app0Payload]);

    // APP1 (EXIF GPS) — deve ser removido
    const app1Payload = Buffer.from('Exif\x00\x00GPS_LAT_LON_SECRET', 'latin1');
    const app1Len = Buffer.alloc(2);
    app1Len.writeUInt16BE(app1Payload.length + 2, 0);
    const app1 = Buffer.concat([Buffer.from([0xff, 0xe1]), app1Len, app1Payload]);

    // COM (comentário) — deve ser removido
    const comPayload = Buffer.from('Camera comment secret', 'latin1');
    const comLen = Buffer.alloc(2);
    comLen.writeUInt16BE(comPayload.length + 2, 0);
    const com = Buffer.concat([Buffer.from([0xff, 0xfe]), comLen, comPayload]);

    // SOS + dados da imagem + EOI — deve ser mantido
    const sosAndImage = Buffer.from([0xff, 0xda, 0x00, 0x08, 0x01, 0x01, 0x00, 0x00, 0x3f, 0x00, 0xaa, 0xbb, 0xff, 0xd9]);

    const jpegWithExif = Buffer.concat([soi, app0, app1, com, sosAndImage]);
    const cleaned = stripImageMetadata(jpegWithExif, 'image/jpeg');

    assert.equal(validateImageMagicBytes(cleaned).valid, true);
    assert.equal(cleaned.includes(Buffer.from('GPS_LAT_LON_SECRET')), false);
    assert.equal(cleaned.includes(Buffer.from('Camera comment secret')), false);
    assert.equal(cleaned.includes(Buffer.from('JFIF')), true);
    assert.equal(cleaned.includes(Buffer.from([0xaa, 0xbb, 0xff, 0xd9])), true);
    assert.deepEqual(cleaned, Buffer.concat([soi, app0, sosAndImage]));
  });

  it('remove chunks eXIf, tEXt, zTXt e iTXt de PNG mantendo IHDR, IDAT e IEND', () => {
    const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const ihdr = makePngChunk('IHDR', Buffer.alloc(13, 0x01));
    const exif = makePngChunk('eXIf', Buffer.from('GPS_COORDS_PNG', 'utf8'));
    const text = makePngChunk('tEXt', Buffer.from('Author\x00SecretName', 'latin1'));
    const ztxt = makePngChunk('zTXt', Buffer.from('Comment\x00compressed', 'latin1'));
    const itxt = makePngChunk('iTXt', Buffer.from('XML:com.adobe.xmp\x00xmp', 'latin1'));
    const idat = makePngChunk('IDAT', Buffer.from([0xde, 0xad, 0xbe, 0xef]));
    const iend = makePngChunk('IEND', Buffer.alloc(0));

    const pngWithMeta = Buffer.concat([sig, ihdr, exif, text, ztxt, itxt, idat, iend]);
    const cleaned = stripImageMetadata(pngWithMeta, 'image/png');

    assert.equal(validateImageMagicBytes(cleaned).valid, true);
    assert.equal(cleaned.includes(Buffer.from('GPS_COORDS_PNG')), false);
    assert.equal(cleaned.includes(Buffer.from('SecretName')), false);
    assert.equal(cleaned.includes(Buffer.from('compressed')), false);
    assert.equal(cleaned.includes(Buffer.from('adobe.xmp')), false);
    assert.deepEqual(cleaned, Buffer.concat([sig, ihdr, idat, iend]));
  });

  it('remove chunks EXIF e XMP de WebP e limpa flags VP8X atualizando tamanho RIFF', () => {
    const vp8xPayload = Buffer.alloc(10, 0x00);
    vp8xPayload[0] = 0x10 | 0x08 | 0x04; // Alpha + EXIF + XMP
    const vp8x = makeWebpChunk('VP8X', vp8xPayload);
    const vp8 = makeWebpChunk('VP8 ', Buffer.from([0x01, 0x02, 0x03, 0x04]));
    const exif = makeWebpChunk('EXIF', Buffer.from('WEBP_GPS_SECRET', 'utf8'));
    const xmp = makeWebpChunk('XMP ', Buffer.from('<x:xmpmeta/>', 'utf8'));

    const body = Buffer.concat([vp8x, vp8, exif, xmp]);
    const header = Buffer.alloc(12);
    header.write('RIFF', 0, 'ascii');
    header.writeUInt32LE(4 + body.length, 4);
    header.write('WEBP', 8, 'ascii');
    const webpWithMeta = Buffer.concat([header, body]);

    const cleaned = stripImageMetadata(webpWithMeta, 'image/webp');
    assert.equal(validateImageMagicBytes(cleaned).valid, true);
    assert.equal(cleaned.includes(Buffer.from('WEBP_GPS_SECRET')), false);
    assert.equal(cleaned.includes(Buffer.from('xmpmeta')), false);
    assert.equal(cleaned.readUInt32LE(4), cleaned.length - 8);
    // Bit de Alpha (0x10) preservado; bits EXIF (0x08) e XMP (0x04) limpos
    assert.equal(cleaned[12 + 8], 0x10);
  });
});
