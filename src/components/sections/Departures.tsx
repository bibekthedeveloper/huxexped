"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Departure } from "@/data/departures";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import DepartureCard from "./DepartureCard";

export default function Departures({ departures }: { departures: Departure[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // Header and cards all reveal the same way: set before first paint, then rise in on scroll
        gsap.set("[data-reveal]", { y: 40, autoAlpha: 0 });
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.12, overwrite: true }),
        });

        // Exit toward Featured Mountaineering: content eases back as the next section lifts over it
        gsap.to("[data-departures-inner]", {
          scale: 0.97,
          opacity: 0.4,
          transformOrigin: "50% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "bottom 75%",
            end: "bottom 10%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: root },
  );

  if (departures.length === 0) return null;

  return (
    <section
      ref={root}
      id="departures"
      aria-labelledby="departures-title"
      className="relative isolate overflow-hidden bg-snow pt-10 pb-24 text-ink md:pt-16 md:pb-32"
    >
      {/* Background mountain: static, fading into Snow at both ends */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]"
      >
        <Image src="/images/about-bg.jpg" alt="" fill sizes="100vw" quality={75} className="object-cover opacity-12" />
      </div>

      <div data-departures-inner className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p data-reveal className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase">
          Upcoming <span className="text-bronze">Departures</span>
        </p>
        <h2
          id="departures-title"
          data-reveal
          className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] font-bold md:text-6xl"
        >
          Your next journey <span className="text-bronze">departs soon</span>
        </h2>
        <p data-reveal className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg">
          Choose from our next scheduled treks and expeditions. Spaces are limited, so reserve early.
        </p>

        <div className="mt-12 grid gap-6 md:mt-16 lg:gap-8">
          {departures.map((departure) => (
            <DepartureCard key={departure.slug} departure={departure} />
          ))}
        </div>
      </div>
    </section>
  );
}