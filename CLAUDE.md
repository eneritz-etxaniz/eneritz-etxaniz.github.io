# Project rules

These rules apply to every change in this repository. Read them before starting any work.

## Branches

- Never commit or push to `main` or `pre`.
- Always start from the latest `pre`.
- Branch names: `feature/short-name` or `fix/short-name`, in English and kebab-case.
- Open every pull request into `pre`. Never merge it: the repository owner reviews and merges.
- `pre` goes to `main` only after the E2E tests pass.

## Picking work

- Tasks live in `docs/ROADMAP.md`. Take the first unchecked task that is not already in an open pull request.
- Skip a task that needs a decision, an account or a key the repository does not have yet.
- Mark the task as done in `docs/ROADMAP.md` in the same pull request.
- If there are 3 or more open pull requests waiting for review, do not open a new one.
- One task per session. Keep it small enough to review in a few minutes.

## Commits

- One commit per feature. Split only when the change is very large.
- English, with a prefix: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`.
- Plain words that anyone understands. No jargon.
- Lowercase after the prefix, no full stop at the end.
- Good examples:
  - `feat: add readme for shared component`
  - `fix: prevent users without permission from accessing view x`
- No `Co-Authored-By` lines, no signatures, no "Generated with" lines.

## Pull requests

- Short title in the same style as the commits.
- Body: 2 to 4 plain lines that say what was done. Nothing else.
- No testing steps, no headings, no checklists, no signatures.

## Writing style everywhere

- No emojis anywhere: code, comments, commits, pull requests, docs and UI text.
- Write like a person, not like a tool. Avoid words like enhance, leverage, comprehensive, robust, seamless, streamline, utilize, delve.

## Naming

- Astro pages and layouts in `src/pages/` and `src/layouts/`, React components in `src/components/`, content in `src/content/`.
- Components in PascalCase, one per file, file named like the component: `ProjectCard.astro`, `CvTimeline.tsx`.
- Functions and utilities in camelCase: `formatDateRange.ts`.
- Types in PascalCase, no `I` prefix.
- Tests next to the file they test: `formatDateRange.test.ts`.
- Constants in UPPER_SNAKE_CASE: `DEFAULT_LOCALE`.
- Code and names in English. UI text lives in the translation files, never hardcoded.

## Code

- TypeScript in strict mode. No `any`.
- Comments only to explain why, never what.
- Use React only where a page needs interaction, like the interactive CV. Everything else is plain Astro.
- Unit tests for logic with Vitest.
- Keep files and components small.

## This project

A personal website. One site with two sections: development first, translation later.

- Stack: Astro, React for interactive parts, TypeScript, Tailwind, Vitest, Playwright.
- Content in Markdown and content collections inside `src/content/`.
- Languages: Spanish (default), English, Basque, French, Italian and Catalan, with Astro's i18n routing. Spanish and English are written first. The other languages are only published from texts added by hand. Never machine-translate.
- Never invent personal facts: jobs, dates, studies, skills or opinions. Pages only show what is in `src/content/`. Tests use made-up example data.
- Only list the projects that are in `src/content/projects/`. Do not add `learning-lse`.
- Accessible and easy to read: good contrast, large text, short lines, no justified text, everything usable with the keyboard.
- Fast: no heavy libraries, images optimised with Astro.
- Deploy: GitHub Pages with GitHub Actions, from `main`.
- Every pull request passes lint and tests in GitHub Actions.
