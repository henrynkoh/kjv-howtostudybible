# Tutorial — 성경 해석의 원칙

Step-by-step guide from zero to a running app and adding your first Korean verse.

---

## Step 1: Get the project

You should already have the project folder (e.g. `kjv-howtostudybible`). If not, clone or download it and open a terminal in that folder.

---

## Step 2: Install dependencies

In the project folder, run:

```bash
npm install
```

Wait until it finishes. You should see a `node_modules` folder.

---

## Step 3: Start the development server

```bash
npm run dev
```

You should see something like:

```
▲ Next.js 16.x.x
- Local: http://localhost:3000
```

---

## Step 4: Open the app in your browser

1. Open a browser (Chrome, Safari, Edge, etc.).
2. Go to **http://localhost:3000**.
3. You should see the title “성경 해석의 원칙” and tables of verses by category (KJV + Korean column).

---

## Step 5: Find a verse you want to add in Korean

1. On the page, pick a category (e.g. “한 피, 한 육체”).
2. Find a row where the Korean column says “(흠정역 한글성경전서에서 대조하여 기입)”.
3. Note the **Reference** (e.g. `Genesis 2:24`).

---

## Step 6: Open the Korean data file

1. In your editor, open: **`src/data/koreanVerses.ts`**.
2. You’ll see an object with keys like `"Genesis 6:1"` and values as Korean text.

---

## Step 7: Add one Korean verse from 흠정역 한글성경전서

1. Open your **흠정역 한글성경전서** (book or app).
2. Find the same reference (e.g. Genesis 2:24).
3. Copy the **exact** verse text.
4. In `koreanVerses.ts`, add a new line (or edit an existing one):

```ts
"Genesis 2:24": "그러므로 남자가 자기 아버지와 자기 어머니를 떠나 자기 아내와 결합하여 그들이 한 몸이 될지니라.",
```

5. Save the file.

---

## Step 8: See the change on the site

1. Go back to the browser.
2. Refresh the page (F5 or Cmd+R).
3. In the “한 피, 한 육체” section, find **Genesis 2:24**. The Korean column should now show the text you added.

---

## Step 9: Build for production (optional)

When you’re ready to deploy or run without the dev server:

```bash
npm run build
npm start
```

Then open http://localhost:3000 again. The app will run in production mode and KJV text will be cached.

---

## What you’ve learned

- How to install and run the app.
- How to add Korean verses from 흠정역 한글성경전서 in `src/data/koreanVerses.ts`.
- How to refresh the page to see changes and how to build for production.

For a short reference, see [QUICKSTART.md](./QUICKSTART.md). For full options and troubleshooting, see [MANUAL.md](./MANUAL.md).
