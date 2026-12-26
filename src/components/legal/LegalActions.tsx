"use client";

import { FilePdfIcon, PrinterIcon } from "@phosphor-icons/react";

const button =
  "inline-flex cursor-pointer items-center gap-2 border border-black px-5 py-3 text-sm font-semibold text-black transition-colors duration-200 hover:bg-black hover:text-white";

export default function LegalActions({ slug }: { slug: string }) {
  return (
    <div data-no-print className="flex flex-wrap gap-3">
      <a href={`/api/legal/${slug}/pdf`} download className={button}>
        <FilePdfIcon size={18} aria-hidden />
        Download PDF
      </a>
      <button type="button" onClick={() => window.print()} className={button}>
        <PrinterIcon size={18} aria-hidden />
        Print
      </button>
    </div>
  );
}