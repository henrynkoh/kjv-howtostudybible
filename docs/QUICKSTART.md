# Quick Start — 성경 해석의 원칙

Get the app running in under 2 minutes.

## 1. Install

```bash
cd kjv-howtostudybible
npm install
```

## 2. Run

```bash
npm run dev
```

## 3. Open

Go to **http://localhost:3000** in your browser.

You’ll see all sermon verses by category: KJV + 흠정역 한글성경전서 columns.

---

**Production**

```bash
npm run build
npm start
```

**Add Korean verses**  
Edit `src/data/koreanVerses.ts` — use keys like `"Genesis 6:1"` and paste text from 흠정역 한글성경전서.

See [MANUAL.md](./MANUAL.md) for full usage and [TUTORIAL.md](./TUTORIAL.md) for a step-by-step walkthrough.
