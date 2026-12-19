# eneritz-etxaniz.github.io

Personal website: projects, interactive CV and more.

## Commands

- `npm install` installs the dependencies
- `npm start` starts the site locally
- `npm run build` builds the site into `dist/`
- `npm run lint` checks the code with ESLint
- `npm run format` formats the code with Prettier
- `npm test` runs the unit tests with Vitest

## Languages

Spanish is the default language and lives at `/`. English lives at `/en/`.
UI texts are in `src/i18n/translations/`, one file per language.
To publish a new language, move it from `PLANNED_LOCALES` to `PUBLISHED_LOCALES` in `src/i18n/locales.ts` and add its translation file with texts written by hand.
