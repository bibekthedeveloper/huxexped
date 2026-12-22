"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import CurrencySelect from "@/components/ui/CurrencySelect";
import type { Departure } from "@/data/departures";
import { formatAmount } from "@/lib/currency";

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts }).format(new Date(iso));

function dateRange(startIso: string, endIso: string) {
  const start = new Date(startIso);
  const end = new Date(endIso);
  const sameMonth =
    start.getUTCMonth() === end.getUTCMonth() && start.getUTCFullYear() === end.getUTCFullYear();
  const endText = fmt(endIso, { day: "numeric", month: "short", year: "numeric" });
  return sameMonth
    ? `${fmt(startIso, { day: "numeric" })} to ${endText}`
    : `${fmt(startIso, { day: "numeric", month: "short" })} to ${endText}`;
}

const label = "text-[0.7rem] font-semibold tracking-[0.18em] text-ink/55 uppercase";

export default function DepartureCard({ departure: d }: { departure: Departure }) {
  const { currency } = useCurrency();
  const [imageFailed, setImageFailed] = useState(false);
  const taken = d.groupSize - d.spotsLeft;

  const facts = [
    { name: "Dates", value: dateRange(d.startDate, d.endDate) },
    { name: "Duration", value: `${d.days} days` },
    { name: "Max altitude", value: `${d.maxAltitude.toLocaleString("en-US")} m` },
    { name: "Difficulty", value: d.difficulty },
  ];

  return (
    <article
      data-reveal
      className="group relative grid overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgb(15_30_46/0.06),0_10px_28px_-14px_rgb(15_30_46/0.2)] ring-1 ring-ink/5 transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_2px_4px_rgb(15_30_46/0.06),0_32px_56px_-18px_rgb(15_30_46/0.4)] hover:ring-2 hover:ring-bronze/40 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brass lg:grid-cols-[5fr_7fr]"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-ink lg:aspect-auto lg:min-h-80">
        {imageFailed ? (
          <div aria-hidden className="absolute inset-0 bg-linear-to-br from-ink via-ink to-bronze/60" />
        ) : (
          <Image
            src={d.image}
            alt={`${d.name} in ${d.region}, Nepal`}
            fill
            draggable={false}
            onError={() => setImageFailed(true)}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
          />
        )}
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/40 via-transparent to-ink/10" />

        <div className="absolute top-4 left-4 rounded-2xl bg-snow px-3.5 py-2 text-center">
          <p className="text-[0.65rem] font-bold tracking-[0.2em] text-bronze uppercase">
            {fmt(d.startDate, { month: "short" })}
          </p>
          <p className="font-display text-2xl leading-none font-bold text-ink">{fmt(d.startDate, { day: "numeric" })}</p>
        </div>

        <span
          className={`absolute top-4 right-4 rounded-full px-3.5 py-1.5 text-xs font-bold ${
            d.kind === "Expedition" ? "bg-bronze text-snow" : "bg-ink/60 text-snow backdrop-blur-md"
          }`}
        >
          {d.kind}
        </span>
      </div>

      <div className="flex flex-col p-5 md:p-7">
        <p className={label}>{d.region}</p>
        <h3 className="mt-1 font-display text-2xl leading-8 font-bold text-bronze transition-colors duration-500 group-hover:text-ink md:text-3xl">
          {d.name}
        </h3>
        <p className="mt-2 max-w-xl text-sm leading-5 text-ink/65 md:text-base md:leading-6">{d.summary}</p>

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-ink/10 py-4 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {facts.map(({ name, value }) => (
            <div key={name}>
              <dt className={label}>{name}</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-col gap-5 pt-5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div className="lg:w-44">
            <p className="flex items-center justify-between text-xs font-semibold">
              <span className={label}>Availability</span>
              <span className="text-bronze">
                {d.spotsLeft} of {d.groupSize} left
              </span>
            </p>
            <div role="img" aria-label={`${d.spotsLeft} of ${d.groupSize} spots left`} className="mt-2 flex gap-1">
              {Array.from({ length: d.groupSize }, (_, i) => (
                <span key={i} className={`h-1.5 flex-1 rounded-full ${i < taken ? "bg-bronze" : "bg-ink/15"}`} />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <p className="flex items-baseline gap-2">
              <motion.span
                key={currency}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="font-display text-3xl leading-none font-bold text-ink"
              >
                <span className="sr-only">Trip cost {currency} </span>
                {formatAmount(d.price[currency])}
              </motion.span>
              <span className="text-xs text-ink/50">/ person</span>
            </p>
            <CurrencySelect />
          </div>

          <Link
            href={d.href}
            draggable={false}
            className="flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-xs font-bold tracking-[0.15em] whitespace-nowrap text-snow uppercase outline-none transition-colors duration-300 group-hover:bg-brass group-hover:text-ink after:absolute after:inset-0 after:content-['']"
          >
            View departure
            <span className="sr-only">&nbsp;for {d.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}