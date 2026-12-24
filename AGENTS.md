# AGENTS.md

Instructions for AI coding agents working in `cybar-ai-ui`.

## Stack
- React 17, TypeScript, Vite 2, Tailwind CSS 3, React Router v6

## Commands
- `npm run dev` — Start Vite dev server (`http://localhost:3000/`)
- `npm run build` — Type-check (`tsc`) and build (`vite build`) into `dist/`

## Conventions
- **Commits:** Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, `refactor:`, `test:`, `docs:`). Enforced locally via Husky + commitlint and in CI.
- **Verification:** Run `npm run build` after making changes to ensure TypeScript and Vite build cleanly.
