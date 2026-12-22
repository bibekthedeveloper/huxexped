"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { currencies, type Currency } from "@/lib/currency";

const KEY = "hux-currency";
const listeners = new Set<() => void>();
let memory: Currency | null = null;

function read(): Currency {
  if (memory) return memory;
  try {
    const saved = localStorage.getItem(KEY) as Currency | null;
    if (saved && currencies.includes(saved)) return saved;
  } catch {}
  return "USD";
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

function write(next: Currency) {
  memory = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  listeners.forEach((cb) => cb());
}

const Ctx = createContext<{ currency: Currency; setCurrency: (c: Currency) => void }>({
  currency: "USD",
  setCurrency: () => {},
});

export const useCurrency = () => useContext(Ctx);

export default function CurrencyProvider({ children }: { children: ReactNode }) {
  const currency = useSyncExternalStore(subscribe, read, () => "USD" as Currency);
  return <Ctx value={{ currency, setCurrency: write }}>{children}</Ctx>;
}