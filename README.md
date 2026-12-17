# Takumi

Takumi is an open-source collaborative workspace where an AI agent plans, draws, and writes across a visual canvas and a live engineering spec.

## Features

- **Canvas & ERD**: Infinite tldraw canvas with custom typed ERD tables (`PK` / `FK`) and snapped relationship connectors.
- **Collaborative Specs**: BlockNote document editor synced in real time over private, token-authorized Supabase Yjs channels.
- **Workspace Agent**: Google Gemini browser tool loop that reads and edits both the canvas and the document in place.
- **Team Board & Delivery**: Organization kanban board, view-only share links, and crisp vector/2x PDF export for docs and canvases.
- **Auth & Optional Support**: Clerk authentication, organizations, and plan entitlements, plus optional one-time Razorpay "Buy me a coffee" checkout on the landing page.

## Stack

- Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4
- PostgreSQL with Prisma (`@prisma/adapter-pg`)
- Clerk for authentication, organizations, and workspace entitlements
- Google Gemini via the Vercel AI SDK (`ai`, `@ai-sdk/google`)
- Supabase Realtime + Yjs for private collaborative documents
- tldraw + Cloudflare Worker & Durable Objects for signed real-time canvas sync
- Razorpay Standard Web Checkout (`razorpay`) for voluntary developer support

## Requirements

- Node.js 20.9+ and npm
- PostgreSQL database
- Clerk and Supabase projects
- Google Gemini API key
- Cloudflare & Wrangler (for the self-hosted canvas sync Worker)
- Razorpay account keys (optional — required only for the landing-page coffee checkout)

## Local development

1. Copy the environment template and fill in your credentials (never commit `.env` or `.env.local`):

   ```powershell
   Copy-Item .env.example .env.local
   ```

2. Install dependencies and apply database migrations:

   ```bash
   npm ci
   npx prisma migrate deploy
   ```

3. Start the Next.js development server:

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

Wrangler serves the Worker at `http://127.0.0.1:8787` (matching `NEXT_PUBLIC_TLDRAW_SYNC_URL` in `.env.example`). Make sure the Worker's `TLDRAW_SYNC_SECRET` matches the Next.js app's `TLDRAW_SYNC_SECRET` so signed room tickets validate. If `NEXT_PUBLIC_TLDRAW_SYNC_URL` is unset, the canvas falls back to tldraw's public temporary demo sync server (development only).

## Environment variables

Use `.env.example` as the reference template. Variables prefixed with `NEXT_PUBLIC_` are exposed to browser code — never place secrets in them.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled PostgreSQL connection string used by the app runtime. |
| `DIRECT_URL` | Direct PostgreSQL connection string for Prisma migrations (falls back to `DATABASE_URL`). |
| `NEXT_PUBLIC_APP_URL` | Canonical base URL of the app (e.g. `http://localhost:3000`). |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key. |
| `CLERK_SECRET_KEY` | Clerk server-side secret key. |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google Gemini API key for the workspace agent. |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key for Realtime client connections. |
| `SUPABASE_JWT_SECRET` | Server-side secret used to mint short-lived Supabase Realtime tokens. |
| `TLDRAW_SYNC_SECRET` | Shared HMAC secret used to sign and verify Cloudflare canvas room tickets. |
| `NEXT_PUBLIC_TLDRAW_SYNC_URL` | Canvas sync Worker origin (e.g. `http://127.0.0.1:8787`). |
| `NEXT_PUBLIC_TLDRAW_LICENSE_KEY` | Optional tldraw production license key. |
| `RAZORPAY_KEY_ID` | Server-side Razorpay Key ID for `POST /api/create-order`. |
| `RAZORPAY_KEY_SECRET` | Server-side Razorpay Key Secret for order creation and `POST /api/verify-payment` HMAC verification. |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Public Razorpay Key ID passed to Razorpay Standard Checkout in the browser. |

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Build the production Next.js application. |
| `npm run start` | Serve the production build locally. |
| `npm run lint` | Run ESLint across the repository. |
| `npx tsx --test lib/*.test.ts` | Run unit tests (plan entitlements and Razorpay validation/HMAC checks). |
| `npx prisma migrate dev --name <name>` | Create and apply a new Prisma migration in development. |
| `npx prisma migrate deploy` | Apply committed Prisma migrations. |
| `npm run seed` | Run `prisma/seed.ts` using `.env`. |

## Deployment

1. **Database & Realtime**: Apply Prisma migrations (`npx prisma migrate deploy`) and apply the Supabase Realtime authorization policy in `supabase/migrations/` so private Yjs channels enforce signed workspace tokens.
2. **Canvas Worker (`tldraw-sync/`)**: Configure `TLDRAW_SYNC_SECRET` on Cloudflare (`npx wrangler secret put TLDRAW_SYNC_SECRET`) and run `npm run deploy`.
3. **Next.js App**: Deploy to Vercel with all production environment variables set (including `NEXT_PUBLIC_TLDRAW_SYNC_URL` pointing to the deployed Worker and live Clerk/Razorpay keys).

## Project structure

- `app/` — App Router pages, layouts, landing page surfaces, and API route handlers (`/api/agent`, `/api/workspaces/[id]/sync-token`, `/api/create-order`, `/api/verify-payment`)
- `actions/` — Server actions for workspaces, docs, canvases, and usage
- `components/` — Shared workspace editors, custom `EntityTable` tldraw shapes, headers, and UI primitives
- `hooks/` & `lib/` — Collaborative Yjs provider, agent tools, sync token signing, Clerk billing/limits, Prisma client, and Razorpay verification helpers
- `prisma/` — PostgreSQL schema, migrations, and seed script
- `supabase/` — Supabase Realtime channel authorization SQL migration
- `tldraw-sync/` — Cloudflare Worker and Durable Object room server for canvas sync

## License

GPL-3.0-only
