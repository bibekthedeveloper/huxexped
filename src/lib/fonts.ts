import { Archivo } from "next/font/google";
import localFont from "next/font/local";

export const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const gotham = localFont({
  src: [
    { path: "../fonts/Gotham-Book.otf", weight: "400", style: "normal" },
    { path: "../fonts/Gotham-Medium.otf", weight: "500", style: "normal" },
    { path: "../fonts/Gotham-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-gotham",
  display: "swap",
});

export const roba = localFont({
  src: "../fonts/Roba-Regular.ttf",
  variable: "--font-roba",
  display: "swap",
});