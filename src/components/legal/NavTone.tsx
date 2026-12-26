"use client";

import { useEffect } from "react";

// Gives the navbar a plain white "paper" bar while a legal page is open
export default function NavTone() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.nav = "paper";
    return () => {
      delete root.dataset.nav;
    };
  }, []);
  return null;
}