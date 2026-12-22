"use client";

import { CalendarBlankIcon, GaugeIcon, MountainsIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import CurrencySelect from "@/components/ui/CurrencySelect";
import type { Trek } from "@/data/treks";
import { formatAmount } from "@/lib/currency";

type Props = { trek: Trek; onCurrencyOpenChange?: (open: boolean) => void };

export default function TrekCard({ trek, onCurrencyOpenChange }: Props) {
  const { currency } = useCurrency();

  const facts = [
    { Icon: CalendarBlankIcon, text: `${trek.days} days` },
    { Icon: GaugeIcon, text: trek.difficulty },
    { Icon: MountainsIcon, text: `${trek.maxAltitude.toLocaleString("en-US")} m` },
  ];

  return (
    <article
      data-trek-card
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgb(15_30_46/0.06),0_10px_28px_-14px_rgb(15_30_46/0.2)] ring-1 ring-ink/5 transition-[translate,box-shadow,--tw-ring-color] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_2px_4px_rgb(15_30_46/0.06),0_32px_56px_-18px_rgb(15_30_46/0.4)] hover:ring-2 hover:ring-bronze/40 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brass"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <Image
          src={trek.image}
          alt={`${trek.name} trek in ${trek.region}, Nepal`}
          fill
          draggable={false}
          sizes="(min-width: 1280px) 26vw, (min-width: 1024px) 32vw, (min-width: 640px) 46vw, 82vw"
          className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-ink/55 uppercase">{trek.region}</p>
        <h3 className="mt-1 font-display text-2xl leading-7 font-bold text-bronze transition-colors duration-500 group-hover:text-ink">
          {trek.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-5 text-ink/65">{trek.summary}</p>

        <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.8125rem] text-ink/75">
          {facts.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-1.5">
              <Icon size={16} className="text-bronze" />
              {text}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4">
          <div className="border-t border-ink/10 pt-3">
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-baseline gap-2">
                <motion.span
                  key={currency}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                 className="font-display text-3xl leading-none font-bold text-ink"
                >
                  <span className="sr-only">Trip cost {currency} </span>
                  {formatAmount(trek.price[currency])}
                </motion.span>
                <span className="text-xs text-ink/50">/ person</span>
              </p>
              <CurrencySelect onOpenChange={onCurrencyOpenChange} />
            </div>

            <Link
              href={`/treks/${trek.slug}`}
              draggable={false}
              className="mt-3 flex w-full items-center justify-center rounded-full bg-ink py-3 text-xs font-bold tracking-[0.15em] text-snow uppercase outline-none transition-colors duration-300 group-hover:bg-brass group-hover:text-ink after:absolute after:inset-0 after:content-['']"
            >
              View more
              <span className="sr-only">&nbsp;about {trek.name}</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}