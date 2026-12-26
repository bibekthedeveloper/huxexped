"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { hero } from "@/data/hero";
import { art } from "@/lib/data";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

const clouds = Array.from({ length: 68 });

export default function HeroMountain() {
  const root = useRef<HTMLElement>(null);

  // Dark navbar text on the pale background
  useEffect(() => {
    document.documentElement.dataset.nav = "light";
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from("[data-back]", { autoAlpha: 0, yPercent: 10, duration: 1.5 }, 0.2)
          .from("[data-peak]", { autoAlpha: 0, yPercent: 14, duration: 1.4, ease: "power3.out" }, 0.55)
          .from("[data-clouds]", { autoAlpha: 0, duration: 1.4 }, 0.9);

        const rise = (target: string, delay: number) =>
          SplitText.create(target, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              gsap.set(target, { autoAlpha: 1 });
              return gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.2,
                ease: "power4.out",
                stagger: 0.12,
                delay,
              });
            },
          });

        rise("[data-hero-title]", 0.45);
        rise("[data-hero-text]", 0.75);

        const scroll = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        scroll
          .to("[data-back]", { yPercent: -10, immediateRender: false }, 0)
          .to("[data-peak]", { yPercent: -10, immediateRender: false }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate h-svh overflow-hidden bg-snow text-ink">
      <div
        data-back
        className="absolute bottom-[18svh] -left-1/2 z-0 w-[200%] opacity-[0.22] blur-[2px] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_9%,#000_91%,transparent),linear-gradient(to_top,transparent_0,#000_55%,#000_100%)] md:bottom-[13vh] md:left-0 md:w-full"
      >
        <Image src={art.peaks[2]} alt="" width={2400} height={1600} sizes="(max-width: 767px) 200vw, 100vw" priority className="h-auto w-full grayscale" />
      </div>

      <div className="relative z-30 mx-auto flex max-w-7xl flex-col items-start px-5 pt-[22vh] text-left md:px-8">
        <h1
          data-hero-title
          className="max-w-xl font-display text-5xl leading-[1.05] motion-safe:invisible md:text-6xl"
        >
          <span>{hero.lead}</span> <span className="text-bronze">{hero.accent}</span>
        </h1>
        <p
          data-hero-text
          className="mt-5 max-w-xs text-sm leading-relaxed text-ink/80 motion-safe:invisible md:max-w-sm"
        >
          Expeditions to the world&apos;s most extraordinary Himalayan landscapes, from remote valleys and quiet
          high passes to serious mountaineering peaks.
        </p>
      </div>

      <div
        data-peak
        className="pointer-events-none absolute bottom-0 -left-[55%] z-20 w-[210%] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent_0,#000_5%,#000_95%,transparent_100%),linear-gradient(to_top,transparent_0,#000_18%,#000_100%)] md:left-0 md:w-full"
      >
        <Image src={art.peaks[0]} alt="Himalayan peaks" width={2400} height={1350} sizes="(max-width: 767px) 210vw, 100vw" priority className="h-auto w-full grayscale contrast-[1.04]" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[21] h-[12svh] bg-linear-to-t from-snow via-snow/75 to-transparent md:h-[22vh]" />

      <div data-clouds className="pointer-events-none absolute inset-x-0 bottom-0 z-[22] h-[20svh] md:h-[38vh]">
        <div className="fog-drift absolute -bottom-4 flex w-max items-end">
          {clouds.map((_, i) => (
            <div key={i} className="relative -mr-[10rem] h-[140px] w-[380px] shrink-0 md:-mr-[22rem] md:h-[300px] md:w-[820px]">
              <Image src={art.fog} alt="" fill sizes="(max-width: 767px) 380px, 820px" className="object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}