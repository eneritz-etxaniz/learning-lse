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
- Short comments that explain what a part does are welcome, like in the existing code. They make the code easier to learn from and review.
- Logic in `src/domain/` always has unit tests with Vitest.
- Keep files and components small.

## This project

A web app to learn Spanish Sign Language (LSE) with the webcam.

- Stack: Vite, React, TypeScript, MediaPipe Tasks Vision for hand and face tracking, Vitest.
- Everything runs in the browser. The video never leaves the user's computer, and neither do the hand or face points.
- Never invent how a sign is made. Only use signs already described in `docs/signs/` with their source. Do not write new sign descriptions.
- Every pull request passes lint and unit tests in GitHub Actions. If the workflow does not exist yet, add it first.
- The README always says what the app does, how to run it, and that the video stays on the device. Update it when that changes.
- UI text lives in translation files, never hardcoded. Spanish is the default language, English the second one.
- Accessible design: good contrast, large readable text, clear buttons, and every action can be done with the keyboard.
