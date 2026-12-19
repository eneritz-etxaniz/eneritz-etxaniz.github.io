import type { Locale } from '../locales';
import { en } from './en';
import { es } from './es';

// Spanish is the source text, so every other language must have the same keys.
export type TranslationKey = keyof typeof es;

export type Dictionary = Record<TranslationKey, string>;

export const TRANSLATIONS: Record<Locale, Dictionary> = { es, en };
