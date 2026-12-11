# Week 11 — TypeScript Migration: Abanyamuryango

**Course:** Advanced Frontend Web Development  
**Student:** Saro Nelly  
**Migrated project:** Week 9 — `members-table` (Rwanda Cooperative Members Directory)

> Add the public repository, live deployment, and 4–6 minute demonstration links before submission.

- **GitHub repository:** `https://github.com/<your-username>/week11-typescript-migration`
- **Live app:** Add your Vercel deployment URL
- **Video:** Add your unlisted YouTube or shareable Google Drive URL

## What the app does

A responsive members directory with server-side pagination (10/20/50 rows), sortable member name/email/age columns, 400ms debounced search, a gender filter, URL-synced table state, TanStack Query caching and next-page prefetching, loading/refreshing/empty/error states, and a dark Rwanda-inspired interface.

The project keeps the Week 9 behavior and uses the DummyJSON Users API, with the Rwanda member display transformation retained.

## Tech stack

- React 19 + Vite
- TypeScript with `strict` and `noUncheckedIndexedAccess`
- Tailwind CSS v4
- TanStack Query, Axios, React Router
- Zod runtime validation
- Vitest schema tests

## Type organisation

```text
src/
├── api/                 # Axios client and validated API functions
├── components/          # Empty and error states
├── data/                # Rwanda display-name transformation
├── features/users/      # Table, toolbar, pagination, query hooks, reducer
├── hooks/               # Generic debounce and URL table-state hook
├── schemas/             # Zod API schemas
├── test/                # Compile-time and runtime type tests
└── types/               # Domain models, unions, assertNever helper
```

## Three important types

1. `User` / `UsersResponse` (`src/types/user.types.ts`): the domain model and paginated API result shape.
2. `UserQueryParams`: a single typed contract for page, page size, sort field/order, search, and gender filter; invalid variants are excluded by literal unions.
3. `TableUiAction`: a discriminated union for local search state; `assertNever` ensures every action is handled.

API response types are inferred from Zod schemas using `z.infer`, so the runtime validator and compile-time types share one source of truth.

## Type tests

`src/test/type-tests.ts` verifies that TypeScript rejects:

- a gender outside `female | male`;
- an unsupported page size;
- an unsupported sort field;
- a component missing its required callback;
- a query state missing its required page number.

`src/test/user.schema.test.ts` includes six runtime schema tests, including malformed API payloads.

## Before vs after: was TypeScript worth it?

Before migration, JavaScript allowed URL parameters and API payloads to flow through the table without compile-time guarantees. A malformed gender, page size, sort field, or unexpected API response could cause incorrect requests or UI failures. TypeScript now models the table's supported states as literal unions and makes the API boundary explicit. Zod validates external data at runtime instead of assuming that an Axios response is correct. The reducer's discriminated union and exhaustive check make future UI actions safer to extend. The extra types require more code, but they make the table easier to maintain and refactor with confidence.

## Run locally

```bash
npm install
npm run dev
```

## Type-check, test, and build

```bash
npm run typecheck
npm run test
npm run build
```

The production build runs TypeScript project checks before Vite bundles the app. The repository includes 19 ordered migration commits. The supplied original source archive did not include its `.git` directory, so its earlier commit history could not be imported. Do not weaken the strict compiler options to bypass errors.
