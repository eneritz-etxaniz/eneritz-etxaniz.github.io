import { createTranslator } from './createTranslator';
import { DEFAULT_LOCALE, type Locale } from './locales';
import { TRANSLATIONS, type TranslationKey } from './translations';

export function getTranslator(locale: Locale): (key: TranslationKey) => string {
  return createTranslator(TRANSLATIONS, locale, DEFAULT_LOCALE);
}
