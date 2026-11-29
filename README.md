# Next Starter

A minimal Next.js skeleton to use as a GitHub template for new projects.
It has the toolchain, checks, and agent rules in place, and nothing else:
no auth, no database, no CMS, no component library.

## Stack

Next.js (App Router) · TypeScript strict · Tailwind CSS v4 · Biome · Vitest · Playwright · pnpm

## Start a project from it

1. On GitHub, click **Use this template → Create a new repository**.
2. Clone it, then:

   ```bash
   nvm use
   npm install -g corepack
   corepack enable
   pnpm install
   pnpm exec playwright install chromium
   pnpm dev
   ```

   Node 25 and later no longer bundle Corepack, hence the `npm install -g corepack`.
   Corepack then runs the pnpm version pinned in `package.json` (`packageManager`).

## Scripts

| Script             | What it does                                               |
| ------------------ | ---------------------------------------------------------- |
| `pnpm dev`         | Dev server on http://localhost:3000                        |
| `pnpm build`       | Production build                                           |
| `pnpm start`       | Serve the production build                                 |
| `pnpm lint`        | Biome lint + format check                                  |
| `pnpm format`      | Biome format and safe fixes                                |
| `pnpm typecheck`   | Next route types, then TypeScript, no emit                 |
| `pnpm test`        | Vitest unit tests                                          |
| `pnpm e2e`         | Playwright; starts the dev server unless `BASE_URL` is set |
| `pnpm verify`      | typecheck + lint + test                                    |
| `pnpm verify:full` | verify + build (runs in CI on every PR)                    |

Run e2e against a deployed URL:

```bash
BASE_URL=https://your-preview.vercel.app pnpm e2e
```

## After cloning

- [ ] Rename the project in `package.json` (`name`) and `src/lib/site.ts`
- [ ] Update the description in `src/lib/site.ts`
- [ ] Replace this README's intro with what the project is
- [ ] Update dependencies (`pnpm outdated`) and run `pnpm verify:full`
- [ ] Link the repo to Vercel, then enable the `e2e-preview` job in `.github/workflows/ci.yml`
- [ ] Protect `main` on GitHub and require the CI check
- [ ] Add Claude-specific notes to `CLAUDE.md` if needed; project rules go in `AGENTS.md`

Project rules for people and agents live in [AGENTS.md](AGENTS.md).
