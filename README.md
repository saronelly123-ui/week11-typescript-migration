# Week 11 — TypeScript Migration: Abanyamuryango

**Course:** Advanced Frontend Web Development  
**Student:** Saro Nelly  
**Migrated project:** Week 9 — `members-table` (Rwanda Cooperative Members Directory)

## Project links

\*GitHub repository:https://github.com/saronelly123-ui/week11-typescript-migration



*Live app:https://week11-typescript-migration.vercel.app



*Demonstration video:https://drive.google.com/file/d/10rrvkz-J0wiMwRboYpw5Kgxo0niQWR0s/view?usp=sharing



What the app does

A responsive members directory with server-side pagination (10/20/50 rows), sortable member name/email/age columns, 400ms debounced search, a gender filter, URL-synced table state, TanStack Query caching and next-page prefetching, loading/refreshing/empty/error states, and a dark Rwanda-inspired interface.

The project preserves the Week 9 functionality and uses the DummyJSON Users API, with the Rwanda member display transformation retained.

## Tech stack

* React 19 + Vite
* TypeScript with `strict` and `noUncheckedIndexedAccess`
* Tailwind CSS v4
* TanStack Query, Axios, React Router
* Zod runtime validation
* Vitest schema tests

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

1. `User` / `UsersResponse`: the domain model and paginated API result shape.
2. `UserQueryParams`: a typed contract for page, page size, sort field/order, search, and gender filter, using literal unions.
3. `TableUiAction`: a discriminated union for local search state; `assertNever` ensures every action is handled.

API response types are inferred from Zod schemas using `z.infer`, so runtime validation and compile-time types share one source of truth.

## Type tests

`src/test/type-tests.ts` verifies that TypeScript rejects:

* A gender outside `female | male`.
* An unsupported page size.
* An unsupported sort field.
* A component missing its required callback.
* A query state missing its required page number.

`src/test/user.schema.test.ts` includes six runtime schema tests, including malformed API payloads.

## Before vs after: was TypeScript worth it?

Before migration, JavaScript allowed URL parameters and API payloads to flow through the table without compile-time guarantees. A malformed gender, page size, sort field, or unexpected API response could cause incorrect requests or UI failures.

TypeScript now models the table's supported states as literal unions and makes the API boundary explicit. Zod validates external data at runtime instead of assuming that an Axios response is correct. The reducer's discriminated union and exhaustive check make future UI actions safer to extend.

The additional types require more code, but they make the table easier to maintain and refactor with confidence.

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

The production build runs TypeScript project checks before Vite bundles the application.

The repository contains **21 commits**, documenting the project setup, TypeScript migration, API validation, component and hook typing, tests, documentation, and dependency lockfile.

The supplied original source archive did not include its `.git` directory, so its earlier commit history could not be imported. The migration history therefore documents the work performed in this repository.

