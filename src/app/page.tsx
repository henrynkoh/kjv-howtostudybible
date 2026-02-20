import { verseCategories } from "@/data/categories";
import { verseRefs } from "@/data/verseRefs";
import { koreanVerses } from "@/data/koreanVerses";
import { getKjvVerses } from "@/lib/kjv";
import { SidebarNav } from "@/components/SidebarNav";
import { MobileNav } from "@/components/MobileNav";
import { GitHubLink } from "@/components/GitHubLink";

function refKey(book: string, chapter: number, verse: number) {
  return `${book} ${chapter}:${verse}`;
}

const navItems = [
  { id: "hero", title: "Overview", titleEn: "Overview" },
  ...verseCategories.map((c) => ({ id: c.id, title: c.title, titleEn: c.titleEn })),
  { id: "features", title: "Features & Functions", titleEn: "Features" },
];

export default async function Home() {
  const kjvMap = await getKjvVerses(verseRefs);

  const versesByCategory = verseCategories.map((cat) => {
    const refs = verseRefs.filter((r) => r.categoryId === cat.id);
    const rows = refs.map((r) => {
      const key = refKey(r.book, r.chapter, r.verse);
      return {
        ref: key,
        kjv: kjvMap.get(`${r.book}-${r.chapter}-${r.verse}`) ?? "",
        kr: koreanVerses[key] ?? "",
      };
    });
    return { category: cat, rows };
  });

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Left sidebar — scrollable nav */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <SidebarNav items={navItems} />
      </aside>

      {/* Main content — scrollable */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        <MobileNav items={navItems} />
        {/* Hero */}
        <section
          id="hero"
          className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 px-6 py-16 text-white shadow-xl sm:px-8 md:px-10 lg:px-12"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-80" />
          <div className="relative mx-auto max-w-4xl">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              성경 해석의 원칙
            </h1>
            <p className="mt-3 text-lg text-indigo-100 sm:text-xl">
              Principles of Biblical Interpretation
            </p>
            <p className="mt-2 max-w-2xl text-sm text-indigo-200/90">
              All verses from the sermon in one place — KJV only, with 흠정역 한글성경전서. Browse by category in the sidebar.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
                KJV only
              </span>
              <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
                흠정역 한글
              </span>
              <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
                No redundancy
              </span>
            </div>
          </div>
        </section>

        {/* Verse sections */}
        <div className="mx-auto max-w-4xl px-6 py-8 sm:px-8 md:px-10 lg:px-12">
          {versesByCategory.map(({ category, rows }, idx) => {
            const accents = [
              "border-l-4 border-emerald-500",
              "border-l-4 border-amber-500",
              "border-l-4 border-sky-500",
              "border-l-4 border-rose-500",
              "border-l-4 border-violet-500",
              "border-l-4 border-teal-500",
            ];
            const accent = accents[idx % accents.length];
            return (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-lg transition-shadow hover:shadow-xl sm:p-6"
                style={{ scrollMarginTop: "1.5rem" }}
              >
                <div className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm ${accent}`}>
                  <h2 className="text-xl font-semibold text-slate-800 sm:text-2xl">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    {category.description}
                  </p>
                  <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-100/80">
                          <th className="px-3 py-2.5 text-left font-semibold text-slate-700">
                            Reference
                          </th>
                          <th className="px-3 py-2.5 text-left font-semibold text-slate-700">
                            KJV
                          </th>
                          <th className="px-3 py-2.5 text-left font-semibold text-slate-700">
                            흠정역 한글성경전서
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row, i) => (
                          <tr
                            key={row.ref}
                            className={
                              i % 2 === 0
                                ? "bg-white"
                                : "bg-slate-50/60"
                            }
                          >
                            <td className="whitespace-nowrap px-3 py-2 font-medium text-slate-600">
                              {row.ref}
                            </td>
                            <td className="px-3 py-2 text-slate-800">
                              {row.kjv}
                            </td>
                            <td className="px-3 py-2 text-slate-700">
                              {row.kr || (
                                <span className="italic text-slate-400">
                                  (흠정역 한글성경전서에서 대조하여 기입)
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            );
          })}

          {/* Features */}
          <section
            id="features"
            className="scroll-mt-6 rounded-2xl border-2 border-slate-200/80 bg-gradient-to-br from-slate-50 to-white p-6 shadow-lg sm:p-8"
            style={{ scrollMarginTop: "1.5rem" }}
          >
            <h2 className="text-2xl font-bold text-slate-800">
              Features & Functions
            </h2>
            <p className="mt-2 text-slate-600">
              Everything you need to study the sermon verses in one place.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "All sermon verses in one place — no omissions",
                "KJV only for English (no other sources)",
                "흠정역 한글성경전서 for Korean",
                "Grouped by category — no duplicate verses",
                "Scrollable sidebar for quick navigation",
                "Responsive tables: Reference, KJV, Korean",
                "Modern, colorful, interactive layout",
                "Quick link to GitHub (bottom right)",
              ].map((text, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 rounded-lg bg-white/80 px-4 py-3 text-slate-700 shadow-sm ring-1 ring-slate-200/60"
                >
                  <span className="mt-0.5 text-indigo-500" aria-hidden>✓</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-500">
              KJV source: public domain. Korean: 흠정역 한글성경전서 only.
            </p>
          </section>
        </div>

        <footer className="border-t border-slate-200 bg-white px-6 py-4 text-center text-xs text-slate-400">
          성경 해석의 원칙 · KJV & 흠정역 한글성경전서
        </footer>
      </main>

      <GitHubLink />
    </div>
  );
}
