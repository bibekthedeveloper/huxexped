"use client";

import { useLenis } from "lenis/react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Point } from "@/components/providers/ContactProvider";
import EnquiryForm from "./EnquiryForm";

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]):not([tabindex="-1"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export default function ContactOverlay({ origin, onClose }: { origin: Point | null; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const reduce = useReducedMotion();

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const { x, y } = origin ?? { x: vw / 2, y: vh };
  const radius = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)) * 1.05;

  // Lock the page behind the overlay
  useEffect(() => {
    lenis?.stop();
    document.documentElement.classList.add("overflow-hidden");
    return () => {
      lenis?.start();
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, [lenis]);

  // Escape closes; Tab stays inside the dialog
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const root = dialog.current;
      if (!root) return;
      const items = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === root)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    dialog.current?.focus();
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Plan your journey"
      tabIndex={-1}
      initial={{ clipPath: `circle(0px at ${x}px ${y}px)` }}
      animate={{ clipPath: `circle(${radius}px at ${x}px ${y}px)` }}
      exit={{ clipPath: `circle(0px at ${x}px ${y}px)` }}
      transition={{ duration: reduce ? 0 : 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[80] overflow-hidden bg-snow text-ink outline-none"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.35 }}
        className="h-full"
      >
        <EnquiryForm onClose={onClose} />
      </motion.div>
    </motion.div>
  );
}