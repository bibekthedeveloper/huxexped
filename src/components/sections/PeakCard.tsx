"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import CurrencySelect from "@/components/ui/CurrencySelect";
import type { Expedition } from "@/data/mountaineering";
import { formatAmount } from "@/lib/currency";

type Props = {
  expedition: Expedition;
  active: boolean;
  onActivate: () => void;
  onSelectOpenChange: (open: boolean) => void;
};

export default function PeakCard({ expedition: e, active, onActivate, onSelectOpenChange }: Props) {
  const { currency } = useCurrency();
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      data-reveal
      onMouseEnter={onActivate}
      className={`relative flex min-h-0 min-w-0 basis-0 flex-col overflow-hidden rounded-3xl bg-white p-2 ring-1 ring-ink/5 transition-[flex-grow,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:p-3 ${
        active
          ? "grow-5 shadow-[0_2px_4px_rgb(15_30_46/0.06),0_32px_56px_-20px_rgb(15_30_46/0.35)]"
          : "grow-1 shadow-[0_1px_2px_rgb(15_30_46/0.06),0_10px_28px_-14px_rgb(15_30_46/0.2)]"
      } has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brass`}
    >
      {/* Photo: takes all the height when collapsed, shrinks as the product details open */}
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[1.1rem] bg-ink md:rounded-[1.25rem]">
        {imageFailed ? (
          <div aria-hidden className="absolute inset-0 bg-linear-to-br from-ink via-ink to-bronze/60" />
        ) : (
          <Image
            src={e.image}
            alt={`${e.name}, ${e.altitude.toLocaleString("en-US")} metres, ${e.region}, Nepal`}
            fill
            draggable={false}
            onError={() => setImageFailed(true)}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={`object-cover transition-transform duration-[1400ms] ease-out ${active ? "scale-100" : "scale-110"}`}
          />
        )}
        <div
          aria-hidden
          className={`absolute inset-0 bg-linear-to-t from-ink/70 via-ink/10 to-transparent transition-opacity duration-700 ${
            active ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Collapsed label: also the button that opens the panel by click, tap or keyboard focus */}
        <button
          type="button"
          onClick={onActivate}
          onFocus={onActivate}
          tabIndex={active ? -1 : 0}
          aria-hidden={active || undefined}
          aria-expanded={active}
          aria-label={`Show ${e.name}`}
          className={`absolute inset-0 z-10 flex cursor-pointer items-center px-4 text-left transition-opacity duration-500 lg:items-end lg:p-5 ${
            active ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <span className="font-display text-xl font-bold text-snow lg:rotate-180 lg:text-2xl lg:[writing-mode:vertical-rl]">
            {e.name}
          </span>
        </button>
      </div>

      {/* Product details: height animates from 0 to auto */}
      <div
        inert={!active}
        className={`grid transition-[grid-template-rows,opacity] duration-700 motion-reduce:transition-none ${
          active ? "grid-rows-[1fr] opacity-100 delay-200" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-2 pt-4 pb-2 md:px-3 lg:w-[32rem]">
            <p className="text-sm font-bold text-bronze">{e.category}</p>
            <h3 className="mt-1 font-display text-2xl leading-tight font-bold text-ink md:text-3xl">
              <Link
                href={e.href}
                draggable={false}
                className="outline-none after:absolute after:inset-0 after:z-1 after:content-['']"
              >
                {e.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-ink/55">
              {e.region} · {e.altitude.toLocaleString("en-US")} m
            </p>
            <p className="text-sm text-ink/55">
              {e.days} days · {e.difficulty}
            </p>

            <div className="mt-4 flex items-center justify-between gap-3">
              <motion.p
                key={currency}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="font-display text-2xl leading-none font-bold text-ink"
              >
                <span className="sr-only">{currency} </span>
                {formatAmount(e.price[currency])}
              </motion.p>
              <div className="relative z-10">
                <CurrencySelect onOpenChange={onSelectOpenChange} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}