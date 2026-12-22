"use client";

import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { searchItems } from "@/data/search";

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();

  const q = query.toLowerCase();
  const results = searchItems.filter((i) => i.name.toLowerCase().includes(q.trim())).slice(0, 5);
  const current = results[active];
  const ghost = q && current?.name.toLowerCase().startsWith(q) ? current.name.slice(query.length) : "";
  const type = "text-lg font-semibold leading-8 md:text-xl";

  const go = (href: string) => {
    router.push(href);
    onClose();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-60 bg-black/25 px-4 pt-[14svh] text-snow backdrop-blur-md"
    >
      <motion.div
        initial={{ y: 24, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-snow/25 bg-ink/85 shadow-2xl backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 border-b border-snow/20 px-4 py-4 md:px-6">
          <MagnifyingGlassIcon size={22} className="shrink-0" />
          <div className="relative min-w-0 flex-1">
            <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden whitespace-pre ${type}`}>
              <span className="invisible">{query}</span>
              <span className="text-snow/35">{ghost}</span>
            </div>
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  const step = e.key === "ArrowDown" ? 1 : -1;
                  setActive((a) => Math.max(0, Math.min(a + step, results.length - 1)));
                }
                if (e.key === "Tab" && ghost) {
                  e.preventDefault();
                  setQuery(current.name);
                  setActive(0);
                }
                if (e.key === "Enter" && current) go(current.href);
              }}
              placeholder="Search a trek or peak"
              aria-label="Search a trek or peak"
              autoComplete="off"
              spellCheck={false}
              className={`relative block w-full bg-transparent outline-none placeholder:text-snow/50 ${type}`}
            />
          </div>
          <button type="button" onClick={onClose} aria-label="Close search" className="shrink-0 cursor-pointer p-1 hover:text-brass">
            <XIcon size={22} />
          </button>
        </div>

        <div className="p-2 md:p-3">
          {!query && <p className="px-3 py-2 text-sm text-snow/60">Recommended</p>}
          <ul>
            {results.map((item, i) => (
              <li key={item.href}>
                <button
                  type="button"
                  onClick={() => go(item.href)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg border px-3 py-3 text-left font-semibold transition-colors ${
                    i === active ? "border-brass/60 bg-snow/10 text-brass" : "border-transparent"
                  }`}
                >
                  {item.name}
                  <span className="text-sm font-normal text-snow/60">
                    {item.href.startsWith("/treks") ? "Trek" : "Peak"}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {results.length === 0 && <p className="px-3 py-3 text-sm">No trek or peak by that name.</p>}
        </div>
      </motion.div>
    </motion.div>
  );
}