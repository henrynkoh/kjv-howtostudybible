# User Manual — 성경 해석의 원칙

## What This App Does

- **Collects** every Bible verse from the sermon “성경 해석의 원칙” (Principles of Biblical Interpretation).
- **Uses only the KJV** for English text (no other English sources).
- **Shows Korean** from 흠정역 한글성경전서 (you can add or edit verses).
- **Groups verses by category** so you can study by theme (fellowship, one blood/one flesh, Christ’s flesh and blood, kingdom inheritance, etc.).
- **No duplicate verses** — each reference appears once under one category.

---

## How to Use

### Viewing the Site

1. Run the app (see [QUICKSTART.md](./QUICKSTART.md)).
2. Open the home page. You’ll see sections, one per category.
3. Each section has a **table** with:
   - **Reference** — e.g. Genesis 6:1
   - **KJV** — English text from the King James Version
   - **흠정역 한글성경전서** — Korean (or a placeholder if not added yet)
4. Scroll by category to study.

### Adding or Editing Korean (흠정역)

1. Open `src/data/koreanVerses.ts`.
2. Use the key format: `"Book chapter:verse"` (e.g. `"Genesis 6:1"`, `"1 Corinthians 11:24"`).
3. Set the value to the exact text from **흠정역 한글성경전서**.
4. Save the file. If the dev server is running, refresh the page to see changes.

Example:

```ts
export const koreanVerses: Record<string, string> = {
  "Genesis 6:1": "사람이 땅 위에서 번성하기 시작하고...",
  "Romans 15:4": "그런 일들이 옛적에 기록된 것은...",
};
```

### Running Locally (Development)

- **Start:** `npm run dev`  
- **URL:** http://localhost:3000  
- **Hot reload:** Edits to code (including `koreanVerses.ts`) update after refresh.

### Building for Production

- **Build:** `npm run build`  
- **Run:** `npm start`  
- KJV text is fetched at build time and cached (revalidate 1 day).

### Project Structure (for reference)

- `src/app/page.tsx` — Main page (tables by category).
- `src/data/categories.ts` — Category names and descriptions.
- `src/data/verseRefs.ts` — All verse references and their category.
- `src/data/koreanVerses.ts` — Korean text (흠정역 한글성경전서).
- `src/lib/kjv.ts` — Fetches KJV text from the public-domain source.

---

## Requirements

- **Node.js** 18+ (or 20+ recommended)
- **npm** (comes with Node)

---

## Troubleshooting

- **Blank or missing KJV text**  
  The app fetches from GitHub (aruljohn/Bible-kjv-1611). If the build or server has no internet, KJV may be missing. Run with network access and rebuild.

- **Korean not showing**  
  Only verses listed in `koreanVerses.ts` show Korean. Add the verse key and text from 흠정역 한글성경전서.

- **Port 3000 in use**  
  Run on another port: `npm run dev -- -p 3001` then open http://localhost:3001.

For a step-by-step walkthrough, see [TUTORIAL.md](./TUTORIAL.md).
