"use client";

import { QuotesIcon, StarIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { useState } from "react";
import type { Testimonial } from "@/data/testimonials";

function initials(name: string) {
  return name
    .split(" ")
    .filter((part) => !part.endsWith("."))
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function TestimonialCard({ testimonial: t }: { testimonial: Testimonial }) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <figure className="group flex h-full flex-col rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgb(15_30_46/0.06),0_10px_28px_-14px_rgb(15_30_46/0.2)] ring-1 ring-ink/5 transition-[translate,box-shadow] duration-500 ease-out motion-safe:hover:-translate-y-1.5 hover:shadow-[0_2px_4px_rgb(15_30_46/0.06),0_28px_48px_-18px_rgb(15_30_46/0.3)] hover:ring-bronze/30 md:p-8">
      <div className="flex items-center justify-between">
        <QuotesIcon size={36} weight="fill" className="text-bronze" aria-hidden />
        <div role="img" aria-label={`Rated ${t.rating} out of 5`} className="flex gap-0.5">
          {Array.from({ length: 5 }, (_, i) => (
            <StarIcon
              key={i}
              size={16}
              weight="fill"
              className={i < t.rating ? "text-bronze" : "text-ink/15"}
              aria-hidden
            />
          ))}
        </div>
      </div>

      <blockquote className="mt-6 font-display text-xl leading-snug text-ink md:text-[1.4rem]">
        {t.quote}
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-4 border-t border-ink/10 pt-6">
        <div className="relative size-12 shrink-0 overflow-hidden rounded-full bg-ink ring-2 ring-bronze/30">
          {photoFailed ? (
            <span
              aria-hidden
              className="absolute inset-0 grid place-items-center text-sm font-semibold tracking-wider text-snow"
            >
              {initials(t.name)}
            </span>
          ) : (
            <Image
              src={t.photo}
              alt={`${t.name}`}
              fill
              sizes="48px"
              draggable={false}
              onError={() => setPhotoFailed(true)}
              className="object-cover"
            />
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-lg leading-6 font-bold text-ink">{t.name}</p>
          <p className="truncate text-sm text-ink/55">
            {t.country} · {t.trip}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}