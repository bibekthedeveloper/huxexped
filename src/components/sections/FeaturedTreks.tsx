"use client";

import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useRef } from "react";
import type { Trek } from "@/data/treks";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/useMediaQuery";
import TrekCard from "./TrekCard";

export default function FeaturedTreks({ treks }: { treks: Trek[] }) {
  const root = useRef<HTMLElement>(null);
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");

  const plugins = useMemo(
    () =>
      reduce
        ? []
        : [AutoScroll({ speed: 0.45, startDelay: 600, stopOnInteraction: false, stopOnMouseEnter: true })],
    [reduce],
  );

  const [viewport, embla] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: true,
      watchDrag: (_, evt) => !(evt.target as HTMLElement | null)?.closest("[data-no-drag]"),
    },
    plugins,
  );

  const pause = useCallback(
    (open: boolean) => {
      const auto = embla?.plugins()?.autoScroll;
      if (!auto) return;
      if (open) auto.stop();
      else auto.play();
    },
    [embla],
  );

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-track]", { autoAlpha: 1 });
        gsap.set("[data-trek-card]", { y: 80, autoAlpha: 0 });

        gsap.fromTo(
          "[data-featured-bg]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        SplitText.create("[data-treks-title]", {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set("[data-treks-title]", { autoAlpha: 1 });
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.2,
              ease: "power4.out",
              stagger: 0.12,
              scrollTrigger: { trigger: "[data-treks-title]", start: "top 88%", once: true },
            });
          },
        });

        gsap.from("[data-treks-fade]", {
          y: 24,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: "[data-treks-title]", start: "top 88%", once: true },
        });

        gsap.to("[data-trek-card]", {
          y: 0,
          autoAlpha: 1,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-track]", start: "top 88%", once: true },
        });

        gsap.from("[data-treks-cta]", {
          y: 24,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-treks-cta]", start: "top 95%", once: true },
        });

        // Layered Elevation exit: inner content glides up slightly and softens
        // into the snow mist while About overlaps cleanly from below.
        gsap.to("[data-featured-inner]", {
          y: -56,
          opacity: 0.25,
          filter: "blur(8px)",
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "bottom 85%",
            end: "bottom 20%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Soft mist veil that thickens right at the seam
        gsap.fromTo(
          "[data-featured-veil]",
          { opacity: 0 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "bottom 85%",
              end: "bottom 20%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <div id="featured-treks" className="relative z-10 mt-[40svh]">
      {/* Mist: soft frosted edge rising over the hero video */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-full h-[40svh] bg-linear-to-b from-snow/0 via-snow/50 to-snow backdrop-blur-xl [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_45%)] [mask-image:linear-gradient(to_bottom,transparent,black_45%)]"
      />

      <section
        ref={root}
        aria-labelledby="featured-treks-title"
        className="relative isolate overflow-hidden bg-snow pt-12 pb-32 text-ink md:pt-20 md:pb-44"
      >
        {/* Background mountain */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)] [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)]"
        >
          <div data-featured-bg className="absolute inset-x-0 -top-[10%] -bottom-[10%]">
            <Image
              src="/images/featured-bg.jpeg"
              alt=""
              fill
              sizes="100vw"
              quality={75}
              className="object-cover opacity-25"
            />
          </div>
        </div>

        {/* Seam veil: extra snow gradient that deepens at the bottom edge */}
        <div
          data-featured-veil
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-48 bg-linear-to-t from-snow via-snow/80 to-transparent opacity-0"
        />

        <div data-featured-inner className="relative z-10">
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <p
              data-treks-fade
              className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase motion-safe:invisible"
            >
              Signature <span className="text-bronze">Treks</span>
            </p>
            <h2
              id="featured-treks-title"
              data-treks-title
              className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] motion-safe:invisible md:text-6xl"
            >
              Trails the crowds <span className="text-bronze">never find</span>
            </h2>
            <p data-treks-fade className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 motion-safe:invisible md:text-lg">
              Eight handpicked routes through Nepal&rsquo;s quieter valleys and high passes, led by guides who know every village on the way.
            </p>
          </div>

          <div
            ref={viewport}
            data-track
            className="relative mt-10 overflow-hidden py-8 [-webkit-mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] motion-safe:invisible md:mt-12"
          >
            <div className="-ml-4 flex touch-pan-y touch-pinch-zoom md:-ml-6">
              {treks.map((trek) => (
                <div
                  key={trek.slug}
                  className="min-w-0 shrink-0 grow-0 basis-[82%] pl-4 sm:basis-[46%] md:pl-6 lg:basis-[32%] xl:basis-[26%]"
                >
                  <TrekCard trek={trek} onCurrencyOpenChange={pause} />
                </div>
              ))}
            </div>
          </div>

          <div data-treks-cta className="relative mt-6 flex justify-center px-5 motion-safe:invisible md:mt-8">
            <Link
              href="/treks"
              className="rounded-full bg-ink px-10 py-4 text-xs font-bold tracking-[0.15em] text-snow uppercase transition-colors duration-300 hover:bg-brass hover:text-ink"
            >
              View all treks
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}