import { describe, expect, it } from 'vitest';
import { createTranslator } from './createTranslator';

const dictionaries = {
  es: { greeting: 'Hola', farewell: 'Adios' },
  en: { greeting: 'Hello', farewell: '' },
};

describe('createTranslator', () => {
  it('returns the text in the chosen language', () => {
    const t = createTranslator(dictionaries, 'en', 'es');
    expect(t('greeting')).toBe('Hello');
  });

  it('falls back to the default language when a text is empty', () => {
    const t = createTranslator(dictionaries, 'en', 'es');
    expect(t('farewell')).toBe('Adios');
  });

  it('falls back to the default language when the language has no texts', () => {
    const t = createTranslator(dictionaries, 'eu', 'es');
    expect(t('greeting')).toBe('Hola');
  });
});
