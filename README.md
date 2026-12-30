# Christiana Omole — Portfolio Monorepo

Monorepo for **Christiana Ololade Omole**'s UX/UI & Product Design portfolio, combining the Next.js frontend (with dynamic `/projects/[slug]` case study pages) and a standalone Sanity Studio CMS so projects can be added, edited, and reordered without touching code.

## Repository Structure

```text
christiana-portfolio/
├── portfolio/      # Next.js 16 + React 19 + Tailwind CSS v4 frontend (Vercel)
└── studio-omole/   # Standalone Sanity Studio CMS
```

---

## Local Development

### 1. Start the Portfolio (`portfolio/`)
Create `portfolio/.env.local` from `portfolio/.env.example`:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=o1t4uh1y
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_REVALIDATE_SECRET=your-secret-here
```

Install dependencies and run the dev server:
```bash
cd portfolio
pnpm install
pnpm dev
```
Open http://localhost:3000.

### 2. Start Sanity Studio (`studio-omole/`)
```bash
cd studio-omole
pnpm install
pnpm dev
```
Open http://localhost:3333.

*(On Windows networks with a local root CA, prefix Node/pnpm commands with `NODE_OPTIONS="--use-system-ca"` if TLS verification fails.)*

---

## Managing Projects (For the Portfolio Owner)

1. Open your deployed Sanity Studio URL and sign in with your invited Sanity account.
2. Open **Projects** and click **+ Create** (or select an existing project to edit/delete).
3. Fill in the project details (title, slug, subtitle, summary, accent colors, card & hero images) and build the case study using modular **Sections** (`Rich Text`, `Bullet List`, `Audience Banner`, `Tools Banner`, `Initiative Banner`, `Design Process`, `Titled Items`, `Image Showcase`, `Gallery`).
4. Click **Publish** — the live portfolio and `/projects/[slug]` page refresh automatically via the `/api/revalidate` webhook.

---

## Deployment

### Vercel (`portfolio/`)
- **Root Directory:** `portfolio`
- **Environment Variables:**
  - `NEXT_PUBLIC_SANITY_PROJECT_ID` (`o1t4uh1y`)
  - `NEXT_PUBLIC_SANITY_DATASET` (`production`)
  - `SANITY_REVALIDATE_SECRET` (matches the `x-sanity-secret` header in your Sanity webhook)

### Sanity Studio (`studio-omole/`)
Deploy schema or Studio updates with:
```bash
cd studio-omole
pnpm dlx sanity deploy
```

### Sanity Webhook
- **URL:** `https://<your-vercel-domain>/api/revalidate`
- **HTTP Method:** `POST`
- **Filter:** `_type == "project"`
- **Trigger on:** Create, Update, Delete
- **Header:** `x-sanity-secret: <SANITY_REVALIDATE_SECRET>`
