"use client";

import { AnimatePresence } from "motion/react";
import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

const ContactOverlay = dynamic(() => import("@/components/contact/ContactOverlay"), { ssr: false });

export type Point = { x: number; y: number };
type ContactContextValue = { openContact: (from?: HTMLElement | null) => void; closeContact: () => void };

const ContactContext = createContext<ContactContextValue>({ openContact: () => {}, closeContact: () => {} });
export const useContact = () => useContext(ContactContext);

export default function ContactProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState<Point | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openContact = useCallback((from?: HTMLElement | null) => {
    returnFocus.current = from ?? (document.activeElement as HTMLElement | null);
    if (from) {
      const r = from.getBoundingClientRect();
      setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    } else {
      setOrigin(null);
    }
    setOpen(true);
  }, []);

  const closeContact = useCallback(() => setOpen(false), []);

  return (
    <ContactContext value={{ openContact, closeContact }}>
      {children}
      <AnimatePresence onExitComplete={() => returnFocus.current?.focus()}>
        {open && <ContactOverlay key="contact" origin={origin} onClose={closeContact} />}
      </AnimatePresence>
    </ContactContext>
  );
}