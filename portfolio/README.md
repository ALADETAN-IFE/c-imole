# Christiana Omole — Portfolio

Personal portfolio website for **Christiana Omole**, a UX/UI & Product Designer building interfaces for logistics, tourism, education, food, and consumer web applications.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (`@theme inline` design tokens) |
| Animations | [Motion](https://motion.dev) (`motion/react`) |
| Fonts | [Outfit](https://fonts.google.com/specimen/Outfit) & [Secular One](https://fonts.google.com/specimen/Secular+One) (`next/font/google`) |
| Icons | [Lucide React](https://lucide.dev) & custom SVG assets |
| Package Manager | pnpm |
| Deployment | [Vercel](https://vercel.com) |

---

## Features

- **Sticky glass-pill header** — Transparent over the hero banner at the top of the page and transitions to a frosted glass pill (`backdrop-blur-md`) with scroll-spy active section highlighting on scroll.
- **Responsive layout** — Aligned across mobile (`< 640px`), tablet (`768px`), and desktop (`1440px`) viewports with a mobile drawer menu.
- **Design token system** — Figma colors, fonts, spacing, border radii, and card shadows mapped to CSS variables and `@theme inline` tokens in `src/app/globals.css`.
- **Interactive contact form** — Opens the user's email client with pre-filled inquiry details, alongside direct Email, Phone, and LinkedIn cards.
- **SEO metadata** — OpenGraph, Twitter, and robots metadata configured in `src/app/layout.tsx`.

---

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx        # Root layout with Outfit & Secular One fonts and metadata
│   ├── page.tsx          # Home page with hero blob/portrait and main sections
│   └── globals.css       # Tailwind v4 theme tokens & global styles
├── components/
│   ├── sections/
│   │   ├── hero/         # Hero intro, CTA buttons, and mobile/tablet portrait
│   │   ├── portfolio/    # Selected projects (VoyVista, Elisha Global Logistic, Class-Sync, Foodie-Fi)
│   │   ├── design_process/ # 8-step process grid (01 Discover → 08 Deliver)
│   │   └── skills/       # Few More bio + Core Skills, Design Tools, Productivity Tools
│   └── ui/
│       ├── header/       # Sticky scroll-spy header & mobile navigation
│       └── footer/       # Contact cards, Write To Us form, and bottom wave
public/
└── assets/               # Hero, portfolio, skills, contact, and footer images/SVGs
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm

```bash
npm install -g pnpm
```

### Install dependencies

```bash
pnpm install
```

### Run development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
pnpm build
```

### Start production server

```bash
pnpm start
```

---

## Sections

| Section | Description |
|---|---|
| **Hero** | Role eyebrow (`UX/UI DESIGNER`), `Secular One` headline, bio, `Projects` & `Download CV` CTAs, and masked portrait |
| **Projects** | 4 alternating project cards: **VoyVista**, **Elisha Global Logistic**, **Class-Sync**, and **Foodie-Fi** |
| **The Process** | 8-step workflow: `01 Discover` → `02 Define` → `03 Ideate` → `04 Wireframe` → `05 Design` → `06 Prototype` → `07 Test` → `08 Deliver` |
| **Few More & Skills** | About summary and dark teal skills card covering **Core Skills**, **Design Tools** (Figma, FigJam), and **Productivity Tools** (Google Workspace, Microsoft 365) |
| **Contact & Footer** | Direct Email/Phone/LinkedIn cards, **Write To Us** form, and bottom decorative wave |

---

## Deployment

Deploy on [Vercel](https://vercel.com):

1. Push the repository to GitHub.
2. Import the `portfolio` project on [vercel.com/new](https://vercel.com/new).
3. If using a custom domain, set `NEXT_PUBLIC_SITE_URL` in Vercel environment variables so OpenGraph metadata resolves to your domain.
