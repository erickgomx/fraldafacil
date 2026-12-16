import { sanitizeSlug } from '@/lib/validation';

export type RegisterEventType = 'REVELACAO' | 'FRALDA' | 'AMBOS';

export type RegisterStep = 1 | 2 | 3 | 4 | 5 | 6;

export interface RegisterFormState {
  eventType: RegisterEventType;
  name: string;
  noNameYet: boolean;
  babyName: string;
  boyName: string;
  girlName: string;
  slug: string;
  eventDate: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function generateSuggestedSlug({
  parentsName,
  boyName,
  girlName,
  babyName,
  noNameYet,
  eventType,
}: {
  parentsName: string;
  boyName: string;
  girlName: string;
  babyName: string;
  noNameYet: boolean;
  eventType: RegisterEventType;
}): string {
  if (noNameYet) {
    const parents = sanitizeSlug(parentsName);
    return parents ? `cha-de-${parents}` : '';
  }

  const boy = sanitizeSlug(boyName);
  const girl = sanitizeSlug(girlName);
  const single = sanitizeSlug(babyName);

  if (eventType === 'REVELACAO' || eventType === 'AMBOS') {
    if (boy && girl) return `revelacao-${boy}-ou-${girl}`;
    if (boy) return `cha-do-${boy}`;
    if (girl) return `cha-da-${girl}`;
    if (single) return `cha-${single}`;
  } else {
    if (single) return `cha-do-${single}`;
    if (boy) return `cha-do-${boy}`;
    if (girl) return `cha-da-${girl}`;
  }

  const parents = sanitizeSlug(parentsName);
  return parents ? `cha-de-${parents}` : '';
}

export function formatBabySummary({
  noNameYet,
  babyName,
  boyName,
  girlName,
  pendingLabel,
  joiner,
}: {
  noNameYet: boolean;
  babyName: string;
  boyName: string;
  girlName: string;
  pendingLabel: string;
  joiner: string;
}): string {
  if (noNameYet) {
    return pendingLabel;
  }

  const cleanBaby = babyName.trim();
  const cleanBoy = boyName.trim();
  const cleanGirl = girlName.trim();
  const cleanJoiner = joiner.trim();

  if (cleanBaby) {
    return cleanBaby;
  }

  if (cleanBoy && cleanGirl) {
    return cleanJoiner ? `${cleanBoy} ${cleanJoiner} ${cleanGirl}` : `${cleanBoy} / ${cleanGirl}`;
  }

  if (cleanBoy) {
    return cleanBoy;
  }

  if (cleanGirl) {
    return cleanGirl;
  }

  return pendingLabel;
}
