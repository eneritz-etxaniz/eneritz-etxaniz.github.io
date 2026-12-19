export const DEFAULT_LOCALE = 'es';

// Basque, French, Italian and Catalan stay here until their texts are written by hand.
export const PLANNED_LOCALES = ['eu', 'fr', 'it', 'ca'] as const;

export const PUBLISHED_LOCALES = ['es', 'en'] as const;

export type Locale = (typeof PUBLISHED_LOCALES)[number];

export function isPublishedLocale(value: string): value is Locale {
  return (PUBLISHED_LOCALES as readonly string[]).includes(value);
}
