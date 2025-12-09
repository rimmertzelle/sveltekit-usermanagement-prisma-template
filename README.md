# SvelteKit + Prisma + PostgreSQL

This project is a minimal SvelteKit app wired to a PostgreSQL database through Prisma. The homepage shows a small todo list that reads/writes via Prisma Client.

## Getting started

```sh
npm install
```

1) Copy `.env.example` to `.env` and update `DATABASE_URL` with your Postgres connection string.  
2) Generate the Prisma client: `npm run db:generate`  
3) Apply the schema (creates the `Todo` table): `npm run db:migrate`  
4) Start the dev server: `npm run dev -- --open`

> If you prefer schema-first without migrations, use `npm run db:push` instead of `db:migrate`.

## Prisma tooling

- `npm run db:generate` – regenerate Prisma Client (run after schema changes)
- `npm run db:migrate` – create/apply a new migration (requires a connected Postgres)
- `npm run db:deploy` – apply existing migrations in production
- `npm run db:push` – sync schema to the database without migrations
- `npm run db:studio` – open Prisma Studio to inspect data

## Notes

- Prisma 7 uses the `@prisma/adapter-pg` + `pg` adapter in `src/lib/server/prisma.ts`, fed by `DATABASE_URL`.
- The Prisma client is created in `src/lib/server/prisma.ts` with a dev-mode singleton to avoid connection storms during hot reloads.
- The example UI and actions live in `src/routes/+page.server.ts` and `src/routes/+page.svelte`.
- Authentication is handled with Lucia + Prisma in `src/lib/server/auth.ts` and wired via `src/hooks.server.ts`.
- TailwindCSS powers styling; base directives live in `src/app.css` and Tailwind config in `tailwind.config.cjs`.

## Local Postgres (Docker)

- Start a local Postgres with a persistent volume:

```sh
docker run --name svelte-db \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_DB=private_frontend_setup \
  -p 5432:5432 \
  -v svelte-db-data:/var/lib/postgresql/data \
  -d postgres:16
```

- Set `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/private_frontend_setup?schema=public"` in `.env`.
- Apply schema: `npm run db:migrate -- --name init` (or `npm run db:push`), then run the app with `npm run dev -- --open`.
- Inspect data: `npm run db:studio`.
- Container controls: `docker stop svelte-db` / `docker start svelte-db`; remove container (keeps data) `docker rm svelte-db`; remove data volume `docker volume rm svelte-db-data` if you want a clean slate.

## Auth (Lucia + Prisma)

- Tables: `User` and `Session` live in `prisma/schema.prisma`. Migrations are in `prisma/migrations/`.
- Core auth config: `src/lib/server/auth.ts`; password hashing is in `src/lib/server/password.ts`.
- Session handling is centralized in `src/hooks.server.ts` (reads the Lucia session cookie and sets `locals.user`).
- Routes:
  - `/register` – creates a user, hashes password, logs in.
  - `/login` – verifies credentials and logs in.
  - `/logout` – POST endpoint to clear the session.
  - `/dashboard` – protected page (redirects to `/login` if not authenticated).
- UI code for forms is in `src/routes/login` and `src/routes/register`; the protected example lives in `src/routes/dashboard`.
