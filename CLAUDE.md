# Gum Admin

Admin dashboard. React + Vite, Tailwind CSS v4, TanStack Query, Supabase, React Router.
Read this file before writing or changing code, and follow it.

## Commands

- `npm run dev`: start the dev server
- `npm run build`: production build (also run by the pre-commit hook)
- `npm run typecheck`: `tsc --noEmit`; `build` does NOT type-check, so run this yourself
- `npm run lint`: oxlint (this project uses oxlint, not ESLint)
- `npm run format` / `npm run format:check`: Prettier

Before saying a task is done, run `npm run typecheck`, `npm run lint` and `npm run build`. Fix failures; never skip them or use `--no-verify`.

## Language

- Write all code in TypeScript (`.ts` / `.tsx`). The whole project is TypeScript; do not add `.js` / `.jsx` files.
- `strict` is on. No `any`; use `unknown` and narrow. No `// @ts-ignore`; use `// @ts-expect-error` with a reason if unavoidable.
- Shared types live in `src/types/` and are exported from `src/types/index.ts`. Use `import type` for type-only imports.
- Prefer `interface` for object shapes, `type` for unions and utilities.

## Folder structure

```
src/
  api/         api.ts (unwrap helper), endpoints.ts (all Supabase calls)
  components/  shared UI (Layout, ProtectedRoute, ErrorFallback)
  hooks/       custom hooks (useGet, usePost, usePut, usePatch, useDelete, useDebounce, useSession)
  lib/         setup and utilities (supabase client, queryClient, handleError)
  pages/       one component per route
  routes/      router definition
  types/       shared TypeScript types
```

- One component per file, PascalCase file and component name. Hooks are `useXxx`, camelCase file name.
- Pages go in `pages/` and are registered in `routes/index.tsx`. Don't put route logic in components.
- Don't create new top-level folders without asking.

## Data fetching (most important rules)

- ALL server calls go through functions in `src/api/endpoints`. Components and hooks never call `supabase.from(...)` directly.
- Every Supabase call MUST be wrapped in `unwrap<T>()` from `src/api/api`, stating the result type (e.g. `unwrap<Post[]>(...)`). Supabase returns `{ data, error }` and does not throw; without `unwrap` TanStack Query treats failures as success and the global error handler never runs.
- Reads use `useGet(queryKey, fetcher)`. Writes use `usePost`, `usePut`, `usePatch`, `useDelete`. Do not call `fetch` or `useQuery` / `useMutation` directly in components.
- Fetchers used as a `queryFn` accept `{ signal }` and call `.abortSignal(signal)` so requests cancel.
- Mutation shapes: `usePost` takes the data; `usePut` / `usePatch` take `{ id, data }`; `useDelete` takes the `id`.
- Query keys are arrays, most general first: `['posts']`, `['posts', id]`, `['posts', { filter }]`. Keep them consistent so invalidation works.
- After a mutation, invalidate the affected keys in `onSuccess` with `queryClient.invalidateQueries`.
- Debounce search/filter input with `useDebounce` before it goes into a query key.
- Never copy server data into `useState`. Server state belongs to TanStack Query; `useState` is for UI state only.
- Don't set `staleTime` globally. It is deliberately the default (0). Set it per query only with a reason.

## Error handling

- Global errors are handled in `src/lib/handleError.ts` through `QueryCache` / `MutationCache` `onError`. Don't add `try/catch` around queries just to log.
- A 401 / `PGRST301` signs the user out and redirects to `/login`. Don't reimplement that per screen.
- If a screen handles its own error (form validation, inline "not found"), pass `meta: { silent: true }` so the global handler skips it.
- To show a query error in the error boundary, use `throwOnError: true`. Render crashes are caught by the `ErrorBoundary` in `main.tsx`.
- Always render loading and error states for data-driven UI (`isPending`, `error`). Never leave a blank screen.
- Never swallow errors with an empty `catch`.

## Auth and security

- Auth uses Supabase (`supabase.auth`). Read the session with `useSession`. Protected pages go under `ProtectedRoute` in `routes/index.tsx`.
- Row Level Security is the real protection. The anon key is public. Never assume the frontend hides data; any new table needs RLS policies.
- NEVER use or reference the Supabase `service_role` key in this project.
- Env vars are `VITE_`-prefixed and read via `import.meta.env`. Add every new variable to `.env.example` (no real values). `.env` is gitignored; never commit secrets.
- Never log tokens, passwords or full user objects. No `dangerouslySetInnerHTML` with user data.

## React

- Function components and hooks only. No class components (the error boundary is from `react-error-boundary`).
- Follow the rules of hooks. Include every dependency in effect dependency arrays and clean up subscriptions and timers.
- Don't use `useEffect` to derive state or to fetch data. Derive during render, or use TanStack Query.
- Use stable, unique `key`s (ids), never array indexes for dynamic lists.
- Use `<Link>` and `useNavigate` from `react-router` for navigation, not `<a href>` or `window.location` (the one exception is the sign-out redirect in `handleError`).
- Use `react-router`, not `react-router-dom`.
- Keep components small. Extract a component or a hook when logic is reused or a file grows past roughly 150 lines.

## Styling

- Tailwind utility classes only. No inline `style`, no new CSS files; `src/index.css` only imports Tailwind.
- Tailwind v4: there is no `tailwind.config.js`. Customize with `@theme` in CSS if needed.
- Mobile first: base classes for small screens, `sm:` / `md:` / `lg:` for larger.
- Use semantic elements (`button`, `main`, `nav`, `form`, `label`) and make controls keyboard accessible. Inputs need labels or `aria-label`. Don't use a `div` with `onClick` as a button.
- Class order is handled by `prettier-plugin-tailwindcss`; don't sort by hand.

## Imports

- Order imports in three groups, in this order: (1) external packages, (2) parent imports (`../`), (3) sibling imports (`./`). Side-effect and CSS imports (`import './index.css'`) go after packages. Within a group, sort alphabetically by module path.
- Use relative imports only; there is no path alias yet. Don't add one without asking.
- Omit file extensions on relative imports (`'./App'`, not `'./App.tsx'`). Only non-code files keep theirs (`'./index.css'`).
- Type-only imports use `import type { Post } from '../types'`. When mixing values and types from one module, use inline `type`: `import { useQuery, type QueryKey } from '@tanstack/react-query'`.
- Import shared types from the barrel `../types`, not from `../types/post`.
- Barrel files (`index.ts` that re-export) are allowed only in `src/types/`. Don't add barrels elsewhere; import from the file directly.
- Import from `react-router`, never `react-router-dom`.
- No wildcard imports (`import * as x`), no default-import renaming that hides the original name, no `require()`.
- Remove unused imports. Don't leave an import "for later".
- Dependency direction is one way: `pages` → `components` / `hooks` → `api` → `lib` / `types`. A lower layer never imports from a higher one (for example, `api` never imports a hook, `lib` never imports `api`). Avoid circular imports.
- Only `src/api/` imports the Supabase client for data queries. Auth code (`useSession`, `handleError`, `Layout` sign-out) may use `supabase.auth` directly.
- Use `React.lazy` with dynamic `import()` to code-split heavy route pages, not for small components.

## Performance

- Never fetch a whole table. List screens paginate in the database with `.range(from, to)` and `select(..., { count: 'exact' })`, read through `unwrapPage<T>()`. Keep page size small (10-50).
- Select only the columns a screen needs (`select('id, title')`), never `select('*')` for lists. Define a narrow `...Summary` type for it in `src/types/`.
- Filter, search and sort in the query (`.ilike()`, `.eq()`, `.order()`), never by loading rows and filtering in JS. Escape user input used in `.ilike()` (see `escapeLike`) and debounce it with `useDebounce`.
- Build query keys only through `queryKeys` in `src/api/queryKeys.ts`, so reads, prefetches and invalidation always match.
- Paginated queries use `placeholderData: keepPreviousData` so the table doesn't flash empty between pages. Prefetch the next page when it is cheap.
- Lazy-load route pages: add them to `src/routes/lazyPages.ts` (`React.lazy`), and render them inside `<Suspense>`. Small shared shell components (`Layout`, `ProtectedRoute`) stay eager.
- Reset the page to 1 in the change handler when a filter or search changes. Don't use an effect for that.
- Set `staleTime` per query for data that rarely changes (dropdown options, settings). Leave live tables at the default.
- Use targeted `invalidateQueries` (by `queryKeys`) after mutations, not a blanket invalidate. Use optimistic updates for quick actions like toggles and deletes.
- Virtualize lists that render hundreds of rows (`@tanstack/react-virtual`; ask before adding it).
- Don't add `useMemo` / `useCallback` without a measured reason. Check the bundle size impact before adding a dependency.
- The only allowed `useEffect` for data is prefetching; everything else uses TanStack Query.

## Code style

- Prettier decides formatting: no semicolons, single quotes, trailing commas, 100 columns. Run `npm run format` rather than formatting by hand.
- `const` over `let`; no `var`. Early returns over deep nesting.
- Named exports for hooks, utilities and API functions. Default export for page and component files (the existing convention).
- Relative imports (there is no path alias yet).
- No `console.log` left in code. `console.error` is allowed only in `handleError`.
- Comments explain WHY, not what. Don't leave commented-out code or TODOs without a reason.
- Don't add a dependency when the platform or an existing dependency already does the job. Ask before adding libraries.

## Git

- A Husky pre-commit hook runs `lint-staged` (oxlint + Prettier on staged files) and then `npm run build`. A failing hook blocks the commit: fix the cause, don't bypass it.
- Never commit `.env`, `dist/` or `node_modules/`.
- Keep commits focused; write messages that say what changed and why.
