import { describe, expect, it } from 'vitest';
import { getLocaleFromUrl } from './getLocaleFromUrl';

describe('getLocaleFromUrl', () => {
  it('returns the default language for pages without a prefix', () => {
    expect(getLocaleFromUrl(new URL('https://example.com/'))).toBe('es');
    expect(getLocaleFromUrl(new URL('https://example.com/projects/'))).toBe('es');
  });

  it('returns the language from the first part of the path', () => {
    expect(getLocaleFromUrl(new URL('https://example.com/en/'))).toBe('en');
    expect(getLocaleFromUrl(new URL('https://example.com/en/projects/demo'))).toBe('en');
  });

  it('ignores languages that are not published yet', () => {
    expect(getLocaleFromUrl(new URL('https://example.com/fr/'))).toBe('es');
  });
});
