"use client";

import type { NavItem } from "./SidebarNav";

export function MobileNav({ items }: { items: NavItem[] }) {
  return (
    <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur lg:hidden">
      <label htmlFor="section-jump" className="sr-only">
        Jump to section
      </label>
      <select
        id="section-jump"
        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 shadow-inner focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        onChange={(e) => {
          const id = e.target.value;
          if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }}
        defaultValue=""
      >
        <option value="">Navigate to section...</option>
        {items.map((item) => (
          <option key={item.id} value={item.id}>
            {item.title}
          </option>
        ))}
      </select>
    </div>
  );
}
