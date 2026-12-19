// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { DEFAULT_LOCALE, PUBLISHED_LOCALES } from './src/i18n/locales';

export default defineConfig({
  site: 'https://eneritz-etxaniz.github.io',
  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: [...PUBLISHED_LOCALES],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
