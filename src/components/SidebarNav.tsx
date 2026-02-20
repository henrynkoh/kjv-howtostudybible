"use client";

import { useEffect, useState } from "react";

export type NavItem = {
  id: string;
  title: string;
  titleEn?: string;
};

export function SidebarNav({ items }: { items: NavItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-15% 0px -75% 0px", threshold: 0 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      className="flex h-full flex-col overflow-y-auto border-r border-slate-200/80 bg-gradient-to-b from-slate-50/95 to-white py-4 pl-4 pr-2"
      aria-label="Section navigation"
    >
      <div className="sticky top-0 z-10 mb-2 bg-gradient-to-b from-slate-50 to-transparent pb-2 pt-1">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Navigate
        </h2>
      </div>
      <ul className="space-y-0.5">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`block rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
                activeId === item.id
                  ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/30"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <span className="line-clamp-2">{item.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
