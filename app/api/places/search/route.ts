import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

interface NominatimItem {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
  name?: string;
  address?: {
    road?: string;
    house_number?: string;
    suburb?: string;
    neighbourhood?: string;
    city?: string;
    town?: string;
    municipality?: string;
    state?: string;
  };
}

export interface PlaceSearchResult {
  id: string;
  title: string;
  address: string;
  lat: number;
  lon: number;
  mapsUrl: string;
}

function formatCompactAddress(item: NominatimItem): { title: string; address: string } {
  const addr = item.address;
  if (!addr) {
    const parts = item.display_name.split(',').map((s) => s.trim());
    return {
      title: item.name?.trim() || parts[0] || item.display_name,
      address: parts.slice(0, 4).join(', '),
    };
  }

  const street = [addr.road, addr.house_number].filter(Boolean).join(', ');
  const district = addr.neighbourhood || addr.suburb || '';
  const city = addr.city || addr.town || addr.municipality || '';
  const state = addr.state || '';

  const title = item.name?.trim() || street || district || city || item.display_name;
  const fullParts = [item.name?.trim() && item.name.trim() !== street ? item.name.trim() : '', street, district, city, state]
    .filter(Boolean);

  return {
    title,
    address: fullParts.length > 0 ? fullParts.join(' — ') : item.display_name,
  };
}

/**
 * Busca gratuita de endereços e locais via OpenStreetMap Nominatim (sem API key paga).
 */
export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const q = (req.nextUrl.searchParams.get('q') || '').trim();
    if (q.length < 3 || q.length > 160) {
      return NextResponse.json({ results: [] });
    }

    const url = new URL('https://nominatim.openstreetmap.org/search');
    url.searchParams.set('q', q);
    url.searchParams.set('format', 'jsonv2');
    url.searchParams.set('addressdetails', '1');
    url.searchParams.set('limit', '6');
    url.searchParams.set('accept-language', 'pt-BR,pt;q=0.9,en;q=0.8');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    try {
      const response = await fetch(url.toString(), {
        headers: {
          'User-Agent': 'FraldaOnline/1.0 (https://fralda.online)',
          Accept: 'application/json',
        },
        signal: controller.signal,
        cache: 'no-store',
      });

      if (!response.ok) {
        return NextResponse.json(
          { error: 'Serviço de busca de mapas temporariamente indisponível.' },
          { status: 502 }
        );
      }

      const data = (await response.json()) as NominatimItem[];
      const results: PlaceSearchResult[] = (Array.isArray(data) ? data : []).map((item) => {
        const lat = Number(item.lat);
        const lon = Number(item.lon);
        const formatted = formatCompactAddress(item);
        return {
          id: String(item.place_id),
          title: formatted.title,
          address: formatted.address,
          lat,
          lon,
          mapsUrl: `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
        };
      });

      return NextResponse.json({ results });
    } finally {
      clearTimeout(timeout);
    }
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return NextResponse.json(
        { error: 'Tempo limite excedido ao consultar o mapa. Tente novamente.' },
        { status: 504 }
      );
    }
    console.error('Erro ao buscar locais no Nominatim:', err);
    return NextResponse.json(
      { error: 'Não foi possível buscar endereços no momento.' },
      { status: 500 }
    );
  }
}
