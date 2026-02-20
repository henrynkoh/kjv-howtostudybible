/**
 * Fetches KJV verse text from public-domain source (aruljohn/Bible-kjv-1611).
 * No other sources beyond KJV Bible.
 */

const KJV_BASE =
  "https://raw.githubusercontent.com/aruljohn/Bible-kjv-1611/main";

interface KjvChapter {
  chapter: number;
  verses: { verse: number; text: string }[];
}

interface KjvBookJson {
  book: string;
  "chapter-count"?: string;
  chapters: KjvChapter[];
}

export async function getKjvVerses(
  refs: { book: string; chapter: number; verse: number }[]
): Promise<Map<string, string>> {
  const byBook = new Map<string, { chapter: number; verse: number }[]>();
  for (const r of refs) {
    if (!byBook.has(r.book)) byBook.set(r.book, []);
    byBook.get(r.book)!.push({ chapter: r.chapter, verse: r.verse });
  }

  const results = new Map<string, string>();
  for (const [book, refsInBook] of byBook) {
    const filename = `${encodeURIComponent(book)}.json`;
    const url = `${KJV_BASE}/${filename}`;
    const res = await fetch(url, { next: { revalidate: 86400 } });
    if (!res.ok) {
      for (const r of refsInBook)
        results.set(
          `${book}-${r.chapter}-${r.verse}`,
          `[${book} ${r.chapter}:${r.verse}]`
        );
      continue;
    }
    const data = (await res.json()) as KjvBookJson;
    const chapters = data.chapters ?? [];
    for (const r of refsInBook) {
      const ch = chapters.find((c) => c.chapter === r.chapter);
      const v = ch?.verses?.find((x) => x.verse === r.verse);
      results.set(
        `${book}-${r.chapter}-${r.verse}`,
        v?.text ?? `[${book} ${r.chapter}:${r.verse}]`
      );
    }
  }
  return results;
}
