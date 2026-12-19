import { DEFAULT_LOCALE, isPublishedLocale, type Locale } from './locales';

export function getLocaleFromUrl(url: URL): Locale {
  const [firstSegment = ''] = url.pathname.split('/').filter(Boolean);
  return isPublishedLocale(firstSegment) ? firstSegment : DEFAULT_LOCALE;
}
