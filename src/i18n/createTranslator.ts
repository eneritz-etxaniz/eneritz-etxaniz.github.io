export function createTranslator<Key extends string>(
  dictionaries: Record<string, Record<Key, string>>,
  locale: string,
  fallbackLocale: string,
): (key: Key) => string {
  return (key) => dictionaries[locale]?.[key] || dictionaries[fallbackLocale]?.[key] || key;
}
