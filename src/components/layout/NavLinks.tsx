"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { useContact } from "@/components/providers/ContactProvider";
import { navGroups } from "@/data/navigation";

const ease = [0.22, 1, 0.36, 1] as const;

type Entry = { label: string; href?: string; items?: { label: string; href: string }[] };
const links: Entry[] = [{ label: "Treks", href: "/treks" }, ...navGroups];

const list = {
  hidden: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const child = {
  hidden: { opacity: 0, x: 28, filter: "blur(6px)" },
  show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.6, ease } },
};

const label =
  "relative block py-2 text-sm font-semibold tracking-wide after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-expanded:after:scale-x-100";

export default function NavLinks({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const { openContact } = useContact();

  return (
    <motion.nav
      id="site-menu"
      aria-label="Main"
      variants={list}
      initial="hidden"
      animate="show"
      exit="hidden"
      onMouseLeave={() => setOpen(null)}
      className="mr-2 flex items-center lg:mr-4"
    >
      {links.map((entry, i) => {
        const isOpen = open === entry.label;
        return (
          <motion.div
            key={entry.label}
            variants={child}
            className="relative px-3"
            onMouseEnter={() => setOpen(entry.items ? entry.label : null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
            }}
          >
            {entry.items ? (
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : entry.label)}
                aria-expanded={isOpen}
                aria-haspopup="true"
                className={`cursor-pointer ${label}`}
              >
                {entry.label}
              </button>
            ) : (
              <Link href={entry.href!} onClick={onNavigate} className={label}>
                {entry.label}
              </Link>
            )}

            <AnimatePresence>
              {isOpen && entry.items && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.3, ease }}
                  className={`absolute top-full pt-3 ${i === links.length - 1 ? "right-0" : "left-0"}`}
                >
                  <ul className="min-w-64 rounded-xl border border-snow/15 bg-ink/85 p-2 text-snow shadow-2xl backdrop-blur-xl">
                    {entry.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onNavigate}
                          className="block rounded-lg px-3 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 hover:bg-snow/10 hover:text-brass focus-visible:bg-snow/10 focus-visible:text-brass"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      <motion.div variants={child} className="pl-3">
        <button
          type="button"
          onClick={(e) => {
            onNavigate();
            openContact(e.currentTarget);
          }}
          className="block cursor-pointer rounded-full bg-snow px-5 py-2.5 text-sm font-bold whitespace-nowrap text-ink transition-colors duration-300 hover:bg-brass [[data-nav=light]_&]:bg-ink [[data-nav=light]_&]:text-snow [[data-nav=light]_&]:hover:bg-brass [[data-nav=light]_&]:hover:text-ink"
        >
          Get in Touch
        </button>
      </motion.div>
    </motion.nav>
  );
}