# 성경 해석의 원칙 (Principles of Biblical Interpretation)

A Next.js app that collects **all Bible verses** aligned with the sermon “성경 해석의 원칙,” from **KJV only**, and presents them in **tables by category** with:

- **KJV** text (sourced from the public-domain KJV at [aruljohn/Bible-kjv-1611](https://github.com/aruljohn/Bible-kjv-1611))
- **흠정역 한글성경전서** (Korean) — to be filled from that edition only

## Docs

| Doc | Description |
|-----|-------------|
| **[Quick Start](docs/QUICKSTART.md)** | Get running in under 2 minutes |
| **[Manual](docs/MANUAL.md)** | Full user manual — usage, adding Korean, build, troubleshooting |
| **[Tutorial](docs/TUTORIAL.md)** | Step-by-step tutorial from install to adding your first verse |
| **[Ads & copy](docs/ads/)** | Ready-to-use text for Facebook, Instagram, Threads, Blogger, Naver, Tistory, WordPress, Newsletter, Email |

## Features

- Verses grouped by **category** (fellowship, milk/principles, one blood/one flesh, Christ’s flesh and blood, kingdom inheritance, etc.)
- **No redundancy**: each verse appears once under one category
- **No omissions**: all verses referenced in the sermon are included
- **Single source for English**: KJV only; no other English sources

## Adding Korean (흠정역 한글성경전서)

Edit `src/data/koreanVerses.ts`. Keys are `"Book chapter:verse"` (e.g. `"Genesis 6:1"`). Add or replace values with the exact text from **흠정역 한글성경전서** only.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

KJV text is fetched at build time from the public-domain repo and cached (revalidate 1 day).

## Landing page

The first page is a **landing page** with:

- **Left sidebar** (desktop): scrollable list of sections; click to jump to that section. Active section is highlighted.
- **Main area**: hero, then all verse categories in colorful cards, then a **Features & Functions** section.
- **Bottom right**: **View on GitHub** button — set `NEXT_PUBLIC_GITHUB_REPO_URL` in `.env` (see `.env.example`) to your repo URL so the button links there.
- **Mobile**: dropdown at the top to jump to any section.
