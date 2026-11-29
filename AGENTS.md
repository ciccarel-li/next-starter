# Project rules

This file is the single source of project rules for humans and agents.

## Stack

- Next.js (App Router), React, TypeScript strict, `src/` directory
- pnpm (version pinned in `package.json` `packageManager`), Node from `.nvmrc`
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`)
- Biome for lint and format. No ESLint, no Prettier.
- Vitest for unit tests, Playwright for end-to-end tests

## Commands

| Command            | What it does                                  |
| ------------------ | --------------------------------------------- |
| `pnpm dev`         | Start the dev server on http://localhost:3000 |
| `pnpm build`       | Production build                              |
| `pnpm lint`        | `biome check .`                               |
| `pnpm format`      | `biome check --write .` (format + safe fixes) |
| `pnpm typecheck`   | `next typegen && tsc --noEmit`                |
| `pnpm test`        | Unit tests (Vitest, single run)               |
| `pnpm e2e`         | Playwright; set `BASE_URL` to test a deploy   |
| `pnpm verify`      | typecheck + lint + test                       |
| `pnpm verify:full` | verify + build (what CI runs)                 |

## Folder conventions

- `src/app/` routes, layouts, and route-level files (`loading`, `error`, `not-found`)
- `src/components/` shared UI components, one named export per file
- `src/lib/` framework-agnostic code (config, utilities)
- Unit tests sit next to the code they test as `*.test.ts(x)`
- `e2e/` Playwright specs as `*.spec.ts`
- `docs/plan.md` the plan for the current piece of work

## Code

- Server Components by default. Add `"use client"` only when needed.
- No `any` without a comment explaining why.
- Import from `src` with the `@/` alias.
- Every data view has loading, empty, and error states.

## Rules

- Never commit to `main`. Branch, then open a PR.
- Use Conventional Commits (`feat:`, `fix:`, `chore:`, ...).
- Never weaken or skip a check to make it pass: no disabling lint rules,
  no `@ts-ignore`, no `.skip`, no loosening config. Fix the cause.
- Run `pnpm verify` before calling a change done.
- UI changes get looked at in a browser before being called done.
- Never read or commit `.env` files. Document new variables in `.env.example`.
- No new dependencies without agreement.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
