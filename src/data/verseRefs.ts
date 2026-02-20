/**
 * All verse references from the sermon "성경 해석의 원칙", aligned with categories.
 * KJV text is fetched from a public-domain KJV source; Korean from 흠정역 한글성경전서.
 */
import type { CategoryId } from "./categories";

export interface VerseRef {
  book: string;
  chapter: number;
  verse: number;
  categoryId: CategoryId;
}

/** Book name as used in KJV JSON filename (e.g. "1 Corinthians"). */
export function bookToFilename(book: string): string {
  return book;
}

export const verseRefs: VerseRef[] = [
  // Fellowship — Mark 4
  { book: "Mark", chapter: 4, verse: 10, categoryId: "fellowship" },
  { book: "Mark", chapter: 4, verse: 11, categoryId: "fellowship" },
  { book: "Mark", chapter: 4, verse: 12, categoryId: "fellowship" },
  { book: "Mark", chapter: 4, verse: 33, categoryId: "fellowship" },
  { book: "Mark", chapter: 4, verse: 34, categoryId: "fellowship" },
  // Godliness mystery
  { book: "1 Timothy", chapter: 3, verse: 16, categoryId: "godliness-mystery" },
  // Milk and principles
  { book: "Hebrews", chapter: 5, verse: 12, categoryId: "milk-principles" },
  { book: "Hebrews", chapter: 5, verse: 13, categoryId: "milk-principles" },
  { book: "Hebrews", chapter: 5, verse: 14, categoryId: "milk-principles" },
  // Scripture and hope
  { book: "Romans", chapter: 15, verse: 4, categoryId: "scripture-hope" },
  { book: "2 Timothy", chapter: 3, verse: 16, categoryId: "scripture-hope" },
  // All about Christ
  { book: "Luke", chapter: 24, verse: 27, categoryId: "all-about-christ" },
  // Genesis 6
  { book: "Genesis", chapter: 6, verse: 1, categoryId: "genesis-six" },
  { book: "Genesis", chapter: 6, verse: 2, categoryId: "genesis-six" },
  { book: "Genesis", chapter: 6, verse: 3, categoryId: "genesis-six" },
  { book: "Genesis", chapter: 6, verse: 4, categoryId: "genesis-six" },
  // One blood, one flesh
  { book: "Acts", chapter: 17, verse: 26, categoryId: "one-blood-one-flesh" },
  { book: "Genesis", chapter: 2, verse: 18, categoryId: "one-blood-one-flesh" },
  { book: "Genesis", chapter: 2, verse: 19, categoryId: "one-blood-one-flesh" },
  { book: "Genesis", chapter: 2, verse: 20, categoryId: "one-blood-one-flesh" },
  { book: "Genesis", chapter: 2, verse: 21, categoryId: "one-blood-one-flesh" },
  { book: "Genesis", chapter: 2, verse: 22, categoryId: "one-blood-one-flesh" },
  { book: "Genesis", chapter: 2, verse: 23, categoryId: "one-blood-one-flesh" },
  { book: "Genesis", chapter: 2, verse: 24, categoryId: "one-blood-one-flesh" },
  { book: "Ephesians", chapter: 5, verse: 31, categoryId: "one-blood-one-flesh" },
  { book: "Ephesians", chapter: 5, verse: 32, categoryId: "one-blood-one-flesh" },
  // Body, flesh, spirit
  { book: "Luke", chapter: 24, verse: 39, categoryId: "body-flesh-spirit" },
  { book: "Matthew", chapter: 22, verse: 30, categoryId: "body-flesh-spirit" },
  { book: "1 Corinthians", chapter: 15, verse: 44, categoryId: "body-flesh-spirit" },
  { book: "1 Corinthians", chapter: 15, verse: 50, categoryId: "body-flesh-spirit" },
  { book: "Leviticus", chapter: 17, verse: 11, categoryId: "body-flesh-spirit" },
  { book: "1 Thessalonians", chapter: 5, verse: 23, categoryId: "body-flesh-spirit" },
  // Christ's flesh and blood
  { book: "Romans", chapter: 8, verse: 3, categoryId: "christs-flesh-blood" },
  { book: "Hebrews", chapter: 2, verse: 14, categoryId: "christs-flesh-blood" },
  { book: "Hebrews", chapter: 2, verse: 15, categoryId: "christs-flesh-blood" },
  { book: "Hebrews", chapter: 2, verse: 16, categoryId: "christs-flesh-blood" },
  { book: "Hebrews", chapter: 2, verse: 17, categoryId: "christs-flesh-blood" },
  { book: "Hebrews", chapter: 2, verse: 18, categoryId: "christs-flesh-blood" },
  { book: "Hebrews", chapter: 4, verse: 15, categoryId: "christs-flesh-blood" },
  { book: "Philippians", chapter: 2, verse: 5, categoryId: "christs-flesh-blood" },
  { book: "Philippians", chapter: 2, verse: 6, categoryId: "christs-flesh-blood" },
  { book: "Philippians", chapter: 2, verse: 7, categoryId: "christs-flesh-blood" },
  { book: "Philippians", chapter: 2, verse: 8, categoryId: "christs-flesh-blood" },
  // Body of sin, body broken
  { book: "Romans", chapter: 6, verse: 6, categoryId: "body-sin-broken" },
  { book: "1 Corinthians", chapter: 11, verse: 24, categoryId: "body-sin-broken" },
  { book: "1 Corinthians", chapter: 11, verse: 29, categoryId: "body-sin-broken" },
  { book: "1 Corinthians", chapter: 11, verse: 30, categoryId: "body-sin-broken" },
  { book: "1 Corinthians", chapter: 11, verse: 31, categoryId: "body-sin-broken" },
  { book: "1 Corinthians", chapter: 11, verse: 32, categoryId: "body-sin-broken" },
  // Sons of God at creation
  { book: "Job", chapter: 38, verse: 4, categoryId: "sons-of-god-creation" },
  { book: "Job", chapter: 38, verse: 5, categoryId: "sons-of-god-creation" },
  { book: "Job", chapter: 38, verse: 6, categoryId: "sons-of-god-creation" },
  { book: "Job", chapter: 38, verse: 7, categoryId: "sons-of-god-creation" },
  { book: "Hebrews", chapter: 1, verse: 5, categoryId: "sons-of-god-creation" },
  // Heirs, call things not
  { book: "Romans", chapter: 8, verse: 17, categoryId: "heirs-call-things-not" },
  { book: "Romans", chapter: 4, verse: 17, categoryId: "heirs-call-things-not" },
  { book: "Ephesians", chapter: 2, verse: 6, categoryId: "heirs-call-things-not" },
  // Kingdom inheritance
  { book: "1 Corinthians", chapter: 6, verse: 9, categoryId: "kingdom-inheritance" },
  { book: "1 Corinthians", chapter: 6, verse: 10, categoryId: "kingdom-inheritance" },
  { book: "Galatians", chapter: 5, verse: 19, categoryId: "kingdom-inheritance" },
  { book: "Galatians", chapter: 5, verse: 20, categoryId: "kingdom-inheritance" },
  { book: "Galatians", chapter: 5, verse: 21, categoryId: "kingdom-inheritance" },
  { book: "Galatians", chapter: 5, verse: 24, categoryId: "kingdom-inheritance" },
  { book: "Ephesians", chapter: 5, verse: 5, categoryId: "kingdom-inheritance" },
  { book: "Ephesians", chapter: 5, verse: 7, categoryId: "kingdom-inheritance" },
  // Blood for blood
  { book: "Genesis", chapter: 9, verse: 6, categoryId: "blood-for-blood" },
  // Angels and judgment
  { book: "2 Peter", chapter: 2, verse: 4, categoryId: "angels-judgment" },
  { book: "Jude", chapter: 1, verse: 6, categoryId: "angels-judgment" },
];

/** Unique book names for fetching KJV JSON. */
export const uniqueBooks = Array.from(
  new Set(verseRefs.map((v) => v.book))
) as string[];
