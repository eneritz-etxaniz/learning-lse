# Project rules

These rules apply to every change in this repository. Read them before starting any work.

## Branches

- Never commit or push to `main` or `pre`.
- Always start from the latest `pre`.
- Branch names: `feature/short-name` or `fix/short-name`, in English and kebab-case.
- Open every pull request into `pre`. Never merge it: Eneritz reviews and merges.
- `pre` goes to `main` only after the E2E tests pass.

## Picking work

- Tasks live in `docs/ROADMAP.md`. Take the first unchecked task that is not already in an open pull request.
- Skip tasks marked `(needs Eneritz)`.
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

- Follow the structure that is already there: `src/components/` for React components, `src/services/` for code that talks to outside libraries, `src/domain/` for logic with no React, grouped by topic.
- Components in PascalCase, one per file, file named like the component: `Camera.tsx`.
- Hooks: `useHandTracking.ts`.
- Functions and utilities in camelCase: `countExtendedFingers`.
- Types in PascalCase, no `I` prefix.
- Tests next to the file they test: `fingers.test.ts`.
- Constants in UPPER_SNAKE_CASE: `PINKY_BASE`.
- Code and names in English.

## Code

- TypeScript in strict mode. No `any`.
- Short comments that explain what a part does are welcome, like in the existing code. Eneritz uses them to learn and review.
- Logic in `src/domain/` always has unit tests with Vitest.
- Keep files and components small.

## This project

A web app to learn Spanish Sign Language (LSE) with the webcam.

- Stack: Vite, React, TypeScript, MediaPipe Tasks Vision for hand tracking, Vitest.
- Everything runs in the browser. The video never leaves the user's computer.
- Never invent how a sign is made. How each LSE sign looks must come from a source Eneritz has confirmed. Tasks that need this are marked `(needs Eneritz)`.
- Once the translation files exist, UI text lives there, never hardcoded. Spanish is the default language.
