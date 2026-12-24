"use client";

import { XIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { useContact } from "@/components/providers/ContactProvider";
import { navGroups } from "@/data/navigation";

const ease = [0.22, 1, 0.36, 1] as const;
const groups = [{ label: "Treks", items: [{ label: "All Treks", href: "/treks" }] }, ...navGroups];

export default function MenuDrawer({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const { openContact } = useContact();

  return (
    <div className="fixed inset-0 z-60">
      <motion.div
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />

      <motion.aside
        id="site-menu"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.7, ease }}
        className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-ink text-snow md:max-w-2xl"
      >
        <div className="flex shrink-0 justify-end px-6 pt-5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="cursor-pointer p-2 transition-colors hover:text-brass"
          >
            <XIcon size={26} weight="bold" />
          </button>
        </div>

        <motion.div
          layoutScroll
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto px-7 [scrollbar-width:none] md:px-12"
        >
          <nav
            aria-label="Main"
            onMouseLeave={() => setHovered(null)}
            className="grid py-4 md:grid-cols-2 md:gap-x-12 md:gap-y-10"
          >
            {groups.map(({ label, items }, i) => {
              const isOpen = open === label;
              const single = items.length === 1;
              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.08, duration: 0.6, ease }}
                >
                  {single ? (
                    <Link href="/treks" onClick={onClose} className="block py-4 font-display text-2xl md:hidden">
                      {label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : label)}
                      aria-expanded={isOpen}
                      className="flex w-full justify-between py-4 font-display text-2xl md:hidden"
                    >
                      {label}
                      <span aria-hidden className="text-brass">
                        {isOpen ? "-" : "+"}
                      </span>
                    </button>
                  )}
                  <h2 className="mb-3 hidden font-display text-2xl md:block">{label}</h2>

                  <div
                    className={`grid transition-[grid-template-rows,visibility] duration-500 md:visible md:grid-rows-[1fr] ${
                      isOpen && !single ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                    }`}
                  >
                    <ul className="-mx-3 overflow-hidden">
                      {items.map((item) => {
                        const on = hovered === item.href;
                        return (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={onClose}
                              onMouseEnter={() => setHovered(item.href)}
                              onFocus={() => setHovered(item.href)}
                              className="relative block px-3 py-2 text-base font-semibold"
                            >
                              {on && (
                                <motion.span
                                  layoutId="menu-highlight"
                                  transition={{ type: "spring", stiffness: 350, damping: 32 }}
                                  className="absolute inset-0 rounded-lg bg-snow/10"
                                />
                              )}
                              <span
                                className={`relative block transition duration-300 ${
                                  on ? "translate-x-1 text-brass" : hovered ? "opacity-50" : ""
                                }`}
                              >
                                {item.label}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </nav>
        </motion.div>

        <div className="shrink-0 px-7 pb-6 pt-5 md:px-12">
          <button
            type="button"
            onClick={(e) => {
              const el = e.currentTarget;
              onClose();
              openContact(el);
            }}
            className="block w-full cursor-pointer rounded-full bg-snow py-3.5 text-center font-bold text-ink transition-colors duration-300 hover:bg-brass"
          >
            Get in Touch
          </button>
        </div>
      </motion.aside>
    </div>
  );
}