"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Expedition } from "@/data/mountaineering";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import PeakCard from "./PeakCard";

export default function FeaturedMountaineering({ expeditions }: { expeditions: Expedition[] }) {
  const root = useRef<HTMLElement>(null);
  const locked = useRef(false);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Soft lift: the section glides into place over the end of Departures
        gsap.fromTo(
          root.current,
          { y: 80 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "top 50%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );

        // 2. Words light up one by one as you scroll (text is always visible, just dim to start)
        gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.18 },
            {
              opacity: 1,
              stagger: 0.12,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 88%", end: "bottom 55%", scrub: true },
            },
          );
        });

        // 3. Rack focus: the cards sharpen as they rise into view
        gsap.fromTo(
          "[data-focus]",
          { filter: "blur(8px)" },
          {
            filter: "blur(0px)",
            ease: "none",
            scrollTrigger: { trigger: "[data-focus]", start: "top 100%", end: "top 65%", scrub: true },
          },
        );

        // 4. Everything with data-reveal is set before first paint, then rises in on scroll
        gsap.set("[data-reveal]", { y: 40, autoAlpha: 0 });
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.12, overwrite: true }),
        });
      });
    },
    { scope: root },
  );

  if (expeditions.length === 0) return null;

  return (
    <section
      ref={root}
      id="mountaineering"
      aria-labelledby="mountaineering-title"
      className="relative isolate z-10 -mt-24 overflow-hidden pt-28 pb-24 text-ink md:-mt-32 md:pt-40 md:pb-32"
    >
      {/* Snow base: its top edge dissolves so there is never a hard line over Departures */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-snow [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_7rem)] [mask-image:linear-gradient(to_bottom,transparent,black_7rem)]"
      />

      {/* Background mountain: static, fading into Snow at both ends */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]"
      >
        <Image src="/images/about-bg.jpg" alt="" fill sizes="100vw" quality={75} className="object-cover opacity-12" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p data-reveal className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase">
          Signature <span className="text-bronze">Mountaineering</span>
        </p>
        <h2
          id="mountaineering-title"
          data-reveal
          data-words
          className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] font-bold md:text-6xl"
        >
          Where the trail ends, <span className="text-bronze">the climb begins</span>
        </h2>
        <p
          data-reveal
          data-words
          className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg"
        >
          From first 6,000-metre summits to remote 7,000-metre peaks, led by experienced mountain guides.
        </p>

        <div data-focus className="mt-12 md:mt-16">
          <div className="flex h-[46rem] flex-col gap-3 lg:h-[38rem] lg:flex-row lg:gap-4">
            {expeditions.map((expedition, i) => (
              <PeakCard
                key={expedition.slug}
                expedition={expedition}
                active={active === i}
                onActivate={() => {
                  if (!locked.current) setActive(i);
                }}
                onSelectOpenChange={(open) => {
                  locked.current = open;
                }}
              />
            ))}
          </div>
        </div>

        <div data-reveal className="mt-10 flex justify-center md:mt-12">
          <Link
            href="/expeditions"
            className="rounded-full bg-ink px-10 py-4 text-xs font-bold tracking-[0.15em] text-snow uppercase transition-colors duration-300 hover:bg-brass hover:text-ink"
          >
            View all expeditions
          </Link>
        </div>
      </div>
    </section>
  );
}