import localFont from "next/font/local";

export const gotham = localFont({
  src: [
    { path: "../fonts/Gotham-Book.otf", weight: "400", style: "normal" },
    { path: "../fonts/Gotham-Medium.otf", weight: "500", style: "normal" },
    { path: "../fonts/Gotham-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-gotham",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const seasons = localFont({
  src: [
    { path: "../fonts/The Seasons Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/The Seasons Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-seasons",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const roba = localFont({
  src: "../fonts/Roba-Regular.ttf",
  variable: "--font-roba",
  display: "swap",
});