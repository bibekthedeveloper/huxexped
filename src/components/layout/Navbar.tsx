"use client";

import { ListIcon, MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { useLenis } from "lenis/react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/useMediaQuery";
import MenuDrawer from "./MenuDrawer";
import NavLinks from "./NavLinks";
import SearchOverlay from "./SearchOverlay";

export default function Navbar() {
  const [panel, setPanel] = useState<"menu" | "search" | null>(null);
  const header = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const menuOpen = panel === "menu";
  const lockScroll = panel === "search" || (menuOpen && !desktop);
  const close = () => setPanel(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ delay: 0.2, defaults: { ease: "power4.out", duration: 1.1 } })
          .fromTo("[data-logo]", { yPercent: 110, autoAlpha: 1 }, { yPercent: 0 })
          .fromTo("[data-action]", { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.12 }, "-=0.8");
      });
    },
    { scope: header },
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPanel((p) => (p === "search" ? null : "search"));
      }
      if (e.key === "Escape") setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!lockScroll) return;
    lenis?.stop();
    return () => lenis?.start();
  }, [lockScroll, lenis]);

  const action = "cursor-pointer p-2 transition-colors hover:text-brass motion-safe:invisible";

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={header}
        className="fixed inset-x-0 top-0 z-50 text-snow transition-colors duration-500 [[data-nav=light]_&]:text-ink [[data-nav=paper]_&]:text-ink [[data-nav=paper]_&]:bg-snow/90 [[data-nav=paper]_&]:backdrop-blur-md [[data-nav=paper]_&]:border-b [[data-nav=paper]_&]:border-ink/10"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link href="/" onClick={close} className="block overflow-hidden py-1">
            <span data-logo className="block whitespace-nowrap font-logo text-xl motion-safe:invisible md:text-3xl">
              HUX-<span className="text-brass">EXPED</span>
            </span>
          </Link>

          <div className="flex items-center gap-2 md:gap-4">
            <AnimatePresence>{menuOpen && desktop && <NavLinks key="links" onNavigate={close} />}</AnimatePresence>

            <button data-action type="button" onClick={() => setPanel("search")} aria-label="Search (Ctrl or Command + K)" className={action}>
              <MagnifyingGlassIcon size={24} weight="bold" />
            </button>
            <button
              data-action
              type="button"
              onClick={() => setPanel(menuOpen ? null : "menu")}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className={action}
            >
              <motion.span
                key={menuOpen && desktop ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="block"
              >
                {menuOpen && desktop ? <XIcon size={28} weight="bold" /> : <ListIcon size={28} weight="bold" />}
              </motion.span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && !desktop && <MenuDrawer key="menu" onClose={close} />}
        {panel === "search" && <SearchOverlay key="search" onClose={close} />}
      </AnimatePresence>
    </MotionConfig>
  );
}