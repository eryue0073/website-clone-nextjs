# Repository Guidelines

## Project Structure & Module Organization

- `app/`: Next.js App Router routes/layout and global CSS (`app/globals.css`).
- `components/`: Reusable React components; `components/ui/` contains shadcn/ui primitives (see `components.json`).
- `hooks/`: Custom React hooks.
- `lib/`: Shared utilities (example: `lib/utils.ts` exports `cn()` for Tailwind class merging).
- `public/`: Static assets served from `/`.

## Build, Test, and Development Commands

Use `pnpm` (see `pnpm-lock.yaml`).

- `pnpm install`: Install dependencies.
- `pnpm dev`: Start the local dev server.
- `pnpm build`: Create a production build.
- `pnpm start`: Run the production server (requires `pnpm build` first).
- `pnpm lint`: Run `eslint .`.

## Coding Style & Naming Conventions

- Language: TypeScript + React (TSX). Keep type errors fixed; don’t rely on `typescript.ignoreBuildErrors: true` in `next.config.mjs`.
- Imports: Prefer the `@/*` alias (example: `import { cn } from "@/lib/utils"`).
- Naming: `PascalCase` component exports in kebab-case files (`components/hero-section.tsx` → `HeroSection`).
- Hooks: `useX` exports; filenames like `hooks/use-x.ts`.
- Formatting: 2-space indentation and minimal diffs; match the surrounding style.

## Testing Guidelines

No test runner is configured (no `pnpm test`). If adding tests, use `*.test.ts` / `*.test.tsx` and add a `test` script to `package.json`.

## Commit & Pull Request Guidelines

This folder does not include a `.git/` directory, so commit conventions can’t be inferred from history. Recommended convention: Conventional Commits:

- `feat: add pricing section`
- `fix: correct mobile nav spacing`

PRs should include a short summary, screenshots for UI changes, and steps to verify (example: `pnpm dev`, then open `/`).

## Security & Configuration Tips

- Put secrets in `.env.local`; never commit `.env*` files (see `.gitignore`).
