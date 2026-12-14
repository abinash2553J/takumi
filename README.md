# Takumi

Takumi is a collaborative workspace where an AI agent plans across a document and a visual canvas.

## Features

- Turn a prompt into a documented plan, diagram, or database schema.
- Edit ERD tables and connect relationships on a tldraw canvas.
- Write in a BlockNote document with Yjs collaboration.
- Organize work in a team workspace and kanban board.
- Share read-only workspace links and export documents or canvases to PDF.
- Use Clerk Organizations and Billing for teams, plans, and subscriptions.

## Stack

- Next.js App Router, React, and TypeScript
- PostgreSQL with Prisma
- Clerk for authentication, organizations, and billing
- Google Gemini through the Vercel AI SDK
- Supabase Realtime and Yjs for collaborative documents
- tldraw with a Cloudflare Worker and Durable Objects for canvas sync

## Requirements

- Node.js 20.9 or later and npm
- A PostgreSQL database
- Clerk and Supabase projects
- A Google AI API key
- Cloudflare and Wrangler for the self-hosted canvas sync server

## Local development

1. Copy the environment template:

   ```powershell
   Copy-Item .env.example .env.local
   ```

2. Fill in the credentials described below. Keep `.env.local` out of version control.
3. Install dependencies and apply the existing database migrations:

   ```bash
   npm ci
   npx prisma migrate deploy
   ```

4. Start the Next.js app:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

### Run the canvas sync server

Start the Cloudflare Worker in a second terminal:

```bash
cd tldraw-sync
npm ci
npm run dev
```

Wrangler serves the worker at `http://127.0.0.1:8787`. This matches the default
`NEXT_PUBLIC_TLDRAW_SYNC_URL` in `.env.example`. Restart Next.js after changing
`NEXT_PUBLIC_*` values.

If that URL is unset, the canvas falls back to tldraw's demo sync service. Demo
rooms are public and temporary; do not use that fallback for production data.

## Environment variables

Use `.env.example` as the template. Values prefixed with `NEXT_PUBLIC_` are
available to browser code; never put secrets in those variables.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection used by the app. Use a pooled connection for serverless runtime. |
| `DIRECT_URL` | Direct PostgreSQL connection for Prisma migrations. |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key. |
| `CLERK_SECRET_KEY` | Clerk server-side secret key. |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google Gemini API key. |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key for Realtime. |
| `SUPABASE_JWT_SECRET` | Server-side secret used to sign Supabase Realtime tokens. |
| `TLDRAW_SYNC_SECRET` | Server-side secret for canvas sync tickets. |
| `NEXT_PUBLIC_TLDRAW_SYNC_URL` | Canvas Worker origin, such as `http://127.0.0.1:8787`. |
| `NEXT_PUBLIC_TLDRAW_LICENSE_KEY` | Optional tldraw license key. |

Prisma reads `.env.local` and `.env` through `prisma.config.ts`. Set
`DIRECT_URL` for migration commands; it falls back to `DATABASE_URL` if omitted.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve a production build locally. |
| `npx prisma migrate dev --name <name>` | Create and apply a development migration. |
| `npx prisma migrate deploy` | Apply committed migrations to a database. |

Run `npm run dev` from the repository root. Run the Worker commands from
`tldraw-sync/`.

## Deployment

Deploy the Next.js app to Vercel and the canvas sync Worker to Cloudflare
separately. Set the production `NEXT_PUBLIC_TLDRAW_SYNC_URL` to the Worker
origin, configure production environment variables in Vercel, and apply Prisma
migrations with `npx prisma migrate deploy` before releasing app code that needs
them. Use separate credentials for preview deployments.

Configure Clerk's production domain, redirect URLs, organizations, and billing
plans in the Clerk Dashboard. Enable Supabase Realtime for the production
project.

> **Production security:** document collaboration currently uses public Supabase
> Realtime channels, and the canvas Worker does not yet verify signed tickets.
> Secure both paths before using the public deployment with private workspace
> data.

## Project structure

- `app/` — routes, pages, and route-specific UI
- `actions/` — server actions
- `components/` — shared interface components
- `hooks/` and `lib/` — collaboration, agent, and service integrations
- `prisma/` — database schema and migrations
- `tldraw-sync/` — Cloudflare canvas sync Worker

## License

GPL-3.0-only
