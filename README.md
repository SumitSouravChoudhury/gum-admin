# Gum Admin

Admin dashboard built with React, Vite, Tailwind CSS v4, TanStack Query, Supabase and React Router.

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

Set these in `.env`:

| Variable                 | Description                    |
| ------------------------ | ------------------------------ |
| `VITE_SUPABASE_URL`      | Supabase project URL           |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon (public) API key |

Without them the app runs in dev mode: auth is bypassed and the header shows a "No backend" badge.

## Scripts

| Command                | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the dev server             |
| `npm run build`        | Production build                 |
| `npm run preview`      | Preview the production build     |
| `npm run typecheck`    | Type-check with `tsc --noEmit`   |
| `npm run lint`         | Lint with oxlint                 |
| `npm run format`       | Format with Prettier             |
| `npm run format:check` | Check formatting without writing |

`build` does not type-check, so run `typecheck` separately. A Husky pre-commit hook runs `lint-staged` and then `npm run build`.

## Project structure

```
src/
  api/         Supabase calls (endpoints.ts), helpers (api.ts), query key factory (queryKeys.ts)
  constants/   static and mock data (created when first needed)
  components/  shared UI
  hooks/       custom hooks (useGet, usePost, usePut, usePatch, useDelete, ...)
  lib/         supabase client, queryClient, error handling
  pages/       one component per route
  routes/      router and lazy-loaded pages
  types/       shared TypeScript types
```

Unknown routes redirect to `/`.

## Conventions

Code conventions (data fetching, error handling, styling, import order and more) are in [CLAUDE.md](./CLAUDE.md).
