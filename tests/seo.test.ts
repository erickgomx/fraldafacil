import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBreadcrumbSchema,
  buildHomeGraphJsonLd,
  DEFAULT_CANONICAL_SITE_URL,
  getCanonicalSiteUrl,
  safeJsonLdStringify,
  toAbsoluteUrl,
} from '../lib/seo';

describe('seo helpers', () => {
  it('retorna o domínio canônico padrão quando NEXT_PUBLIC_APP_URL não é válido ou é apex', () => {
    const prev = process.env.NEXT_PUBLIC_APP_URL;

    try {
      delete process.env.NEXT_PUBLIC_APP_URL;
      assert.equal(getCanonicalSiteUrl(), DEFAULT_CANONICAL_SITE_URL);

      process.env.NEXT_PUBLIC_APP_URL = 'http://localhost:3000';
      assert.equal(getCanonicalSiteUrl(), DEFAULT_CANONICAL_SITE_URL);

      process.env.NEXT_PUBLIC_APP_URL = 'https://fralda-online.vercel.app';
      assert.equal(getCanonicalSiteUrl(), DEFAULT_CANONICAL_SITE_URL);

      process.env.NEXT_PUBLIC_APP_URL = 'https://fralda.online/';
      assert.equal(getCanonicalSiteUrl(), DEFAULT_CANONICAL_SITE_URL);

      process.env.NEXT_PUBLIC_APP_URL = 'https://www.fralda.online/';
      assert.equal(getCanonicalSiteUrl(), 'https://www.fralda.online');
    } finally {
      if (prev === undefined) {
        delete process.env.NEXT_PUBLIC_APP_URL;
      } else {
        process.env.NEXT_PUBLIC_APP_URL = prev;
      }
    }
  });

  it('gera URLs absolutas consistentes a partir de caminhos relativos', () => {
    assert.equal(toAbsoluteUrl('/'), `${DEFAULT_CANONICAL_SITE_URL}/`);
    assert.equal(toAbsoluteUrl('/cha-de-fraldas-online'), `${DEFAULT_CANONICAL_SITE_URL}/cha-de-fraldas-online`);
    assert.equal(toAbsoluteUrl('demo'), `${DEFAULT_CANONICAL_SITE_URL}/demo`);
  });

  it('escapa caracteres < para evitar quebra de tag script no JSON-LD', () => {
    const serialized = safeJsonLdStringify({ text: '</script><script>alert(1)</script>' });
    assert.equal(serialized.includes('<'), false);
    assert.equal(serialized.includes('\\u003c/script>'), true);
  });

  it('monta o @graph completo da Home com Organization, WebSite, WebApplication e FAQPage', () => {
    const faqItems = [
      { q: 'Pergunta 1?', a: 'Resposta 1.' },
      { q: 'Pergunta 2?', a: 'Resposta 2.' },
    ];
    const graph = buildHomeGraphJsonLd(faqItems);

    assert.equal(graph['@context'], 'https://schema.org');
    assert.equal(graph['@graph'].length, 4);

    const types = graph['@graph'].map((node) => node['@type']);
    assert.deepEqual(types, ['Organization', 'WebSite', 'WebApplication', 'FAQPage']);

    const faqNode = graph['@graph'][3] as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    assert.equal(faqNode.mainEntity.length, 2);
    assert.equal(faqNode.mainEntity[0].name, 'Pergunta 1?');
    assert.equal(faqNode.mainEntity[0].acceptedAnswer.text, 'Resposta 1.');
  });

  it('gera BreadcrumbList com posições 1-based e URLs absolutas', () => {
    const breadcrumb = buildBreadcrumbSchema([
      { name: 'Início', path: '/' },
      { name: 'Chá de Fraldas Online', path: '/cha-de-fraldas-online' },
    ]);

    assert.equal(breadcrumb['@type'], 'BreadcrumbList');
    assert.equal(breadcrumb.itemListElement.length, 2);
    assert.deepEqual(breadcrumb.itemListElement[0], {
      '@type': 'ListItem',
      position: 1,
      name: 'Início',
      item: `${DEFAULT_CANONICAL_SITE_URL}/`,
    });
    assert.deepEqual(breadcrumb.itemListElement[1], {
      '@type': 'ListItem',
      position: 2,
      name: 'Chá de Fraldas Online',
      item: `${DEFAULT_CANONICAL_SITE_URL}/cha-de-fraldas-online`,
    });
  });
});
