"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

export function LandingFaq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-3 px-5 py-4 text-right text-sm font-bold text-ink"
            >
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-full transition ${
                  isOpen ? "bg-brand text-white" : "bg-slate-100 text-slate-500"
                }`}
              >
                <Icon name="chevron" size={15} className={isOpen ? "rotate-90" : "rotate-0"} />
              </span>
              <span className="flex-1">{item.q}</span>
            </button>
            {isOpen && (
              <p className="border-t border-slate-100 px-5 py-4 text-[12px] leading-7 text-slate-500">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
