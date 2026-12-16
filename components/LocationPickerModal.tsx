'use client';

import { useEffect, useState } from 'react';
import { Check, ExternalLink, Loader2, MapPin, Search, X } from 'lucide-react';
import type { PlaceSearchResult } from '@/app/api/places/search/route';

export interface LocationPickerModalProps {
  isOpen: boolean;
  initialQuery?: string;
  onClose: () => void;
  onSelect: (place: { address: string; mapsUrl: string }) => void;
}

function buildOsmEmbedUrl(lat: number, lon: number): string {
  const delta = 0.006;
  const bbox = `${lon - delta},${lat - delta},${lon + delta},${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    bbox
  )}&layer=mapnik&marker=${lat},${lon}`;
}

export function buildGoogleMapsAppUrl(queryOrCoords: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(queryOrCoords)}`;
}

/**
 * Modal de seleção de local usando API gratuita OpenStreetMap Nominatim + mapa interativo.
 */
export default function LocationPickerModal({
  isOpen,
  initialQuery = '',
  onClose,
  onSelect,
}: LocationPickerModalProps) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<PlaceSearchResult[]>([]);
  const [selected, setSelected] = useState<PlaceSearchResult | null>(null);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setQuery(initialQuery);
    setSearchError('');
    setSelected(null);
  }, [isOpen, initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const runSearch = async (searchText: string) => {
    const trimmed = searchText.trim();
    if (trimmed.length < 3) {
      setResults([]);
      setSearchError('Digite pelo menos 3 caracteres (ex: rua, bairro, buffet ou cidade).');
      return;
    }

    setSearching(true);
    setSearchError('');
    try {
      const res = await fetch(`/api/places/search?q=${encodeURIComponent(trimmed)}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erro ao buscar endereços.');
      }
      const list = Array.isArray(data.results) ? (data.results as PlaceSearchResult[]) : [];
      setResults(list);
      if (list.length > 0) {
        setSelected(list[0]);
      } else {
        setSelected(null);
        setSearchError('Nenhum local encontrado. Tente incluir cidade ou bairro.');
      }
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : 'Erro ao consultar o mapa.');
    } finally {
      setSearching(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Selecionar local do evento no mapa"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-charcoal-900/55 backdrop-blur-sm p-0 sm:p-4"
    >
      <div className="w-full sm:max-w-xl bg-white dark:bg-[#201D25] rounded-t-3xl sm:rounded-3xl border border-warm-border dark:border-[#322C39] shadow-elevated overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-5 py-4 border-b border-warm-border/70 dark:border-[#322C39] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-terracotta-light text-terracotta flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="font-serif text-base sm:text-lg font-semibold text-charcoal-900 dark:text-stone-100 truncate">
                Selecionar local no mapa
              </h2>
              <p className="text-[11px] text-charcoal-500 dark:text-stone-400">
                Busca gratuita via OpenStreetMap · Abre no app do Google Maps para os convidados
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar seletor de mapa"
            className="w-9 h-9 rounded-full border border-warm-border dark:border-[#3A3342] text-charcoal-600 dark:text-stone-300 hover:bg-cream-100 dark:hover:bg-[#2E2935] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runSearch(query);
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex: Rua Augusta 1500, São Paulo ou nome do salão"
                autoFocus
                className="field-input pl-9"
              />
            </div>
            <button
              type="submit"
              disabled={searching}
              className="btn btn-md btn-primary shrink-0 px-4"
            >
              {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Buscar'}
            </button>
          </form>

          {searchError && (
            <p className="text-xs text-dusty-rose bg-dusty-rose-light/60 border border-dusty-rose/30 rounded-xl px-3 py-2">
              {searchError}
            </p>
          )}

          {results.length > 0 && (
            <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
              {results.map((item) => {
                const isSelected = selected?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelected(item)}
                    className={`w-full text-left rounded-xl border px-3 py-2.5 transition flex items-start justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'border-terracotta bg-terracotta-light/60 dark:bg-terracotta/15'
                        : 'border-warm-border dark:border-[#3A3342] bg-cream-50/70 dark:bg-[#28242D] hover:border-terracotta/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-charcoal-900 dark:text-stone-100 truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-charcoal-600 dark:text-stone-400 line-clamp-2 mt-0.5">
                        {item.address}
                      </p>
                    </div>
                    {isSelected && (
                      <Check className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {selected ? (
            <div className="space-y-2.5">
              <div className="rounded-2xl overflow-hidden border border-warm-border dark:border-[#3A3342] bg-cream-100 h-52 sm:h-60">
                <iframe
                  title={`Mapa de ${selected.title}`}
                  src={buildOsmEmbedUrl(selected.lat, selected.lon)}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-600 dark:text-stone-300">
                <span className="truncate max-w-full sm:max-w-[60%]">
                  Selecionado: <strong className="text-charcoal-900 dark:text-stone-100">{selected.address}</strong>
                </span>
                <a
                  href={selected.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-terracotta hover:underline"
                >
                  <span>Testar no app do Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-warm-border dark:border-[#3A3342] bg-cream-50/60 dark:bg-[#28242D]/50 p-6 text-center space-y-2">
              <MapPin className="w-6 h-6 text-terracotta mx-auto" />
              <p className="text-xs text-charcoal-600 dark:text-stone-300">
                Busque o endereço acima para marcar o ponto exato no mapa gratuito e gerar o atalho direto para o app do Google Maps.
              </p>
              {query.trim().length >= 3 && (
                <a
                  href={buildGoogleMapsAppUrl(query.trim())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline pt-1"
                >
                  <span>Abrir &ldquo;{query.trim()}&rdquo; direto no Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="px-5 py-4 border-t border-warm-border/70 dark:border-[#322C39] bg-cream-50/70 dark:bg-[#1A171E] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-md btn-secondary w-full sm:w-auto"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={!selected}
            onClick={() => {
              if (!selected) return;
              onSelect({
                address: selected.address,
                mapsUrl: selected.mapsUrl,
              });
              onClose();
            }}
            className="btn btn-md btn-primary w-full sm:w-auto"
          >
            <Check className="w-4 h-4" />
            <span>Usar este local</span>
          </button>
        </div>
      </div>
    </div>
  );
}
