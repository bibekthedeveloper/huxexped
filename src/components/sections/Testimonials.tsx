"use client";

import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef } from "react";
import type { Testimonial } from "@/data/testimonials";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/useMediaQuery";
import TestimonialCard from "./TestimonialCard";

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const root = useRef<HTMLElement>(null);
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");

  const plugins = useMemo(
    () =>
      reduce
        ? []
        : [AutoScroll({ speed: 0.5, startDelay: 600, stopOnInteraction: false, stopOnMouseEnter: true })],
    [reduce],
  );
  const [viewport] = useEmblaCarousel({ loop: true, align: "start", dragFree: true }, plugins);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Soft lift: the section glides into place over the end of the previous one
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

        // 3. Everything with data-reveal is set before first paint, then rises in on scroll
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

  if (testimonials.length === 0) return null;

  return (
    <section
      ref={root}
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative isolate z-10 -mt-24 overflow-hidden pt-28 pb-24 text-ink md:-mt-32 md:pt-40 md:pb-32"
    >
      {/* Snow base: its top edge dissolves so there is never a hard line over the previous section */}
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

      {/* Soft bronze glow to anchor the section */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-bronze/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase">
              Traveller <span className="text-bronze">Stories</span>
            </p>
            <h2
              id="testimonials-title"
              data-reveal
              data-words
              className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] font-bold md:text-6xl"
            >
              Don&rsquo;t take <span className="text-bronze">our word</span> for it
            </h2>
            <p data-reveal data-words className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg">
              Honest words from the travellers and climbers who have walked these trails with us.
            </p>
          </div>

          {/* Desktop CTA: sliding bronze fill + lift */}
          <Link
            href="/testimonials"
            data-reveal
            aria-label="View all traveller testimonials"
            className="group relative isolate inline-flex shrink-0 items-center justify-center overflow-hidden self-start rounded-full border border-ink/15 bg-white/70 px-6 py-3 text-sm font-semibold text-ink shadow-[0_2px_10px_-4px_rgb(15_30_46/0.15)] backdrop-blur transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-bronze hover:text-snow hover:shadow-[0_12px_28px_-10px_rgb(168_122_62/0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze md:self-auto"
          >
            {/* Sliding fill layer */}
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-gradient-to-r from-bronze to-[#8a5a2b] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none"
            />
            View all stories
          </Link>
        </div>
      </div>

      <div
        ref={viewport}
        data-reveal
        className="relative mt-12 overflow-hidden py-6 [-webkit-mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] md:mt-16"
      >
        <div className="-ml-4 flex touch-pan-y touch-pinch-zoom md:-ml-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.slug}
              className="min-w-0 shrink-0 grow-0 basis-[86%] pl-4 sm:basis-[52%] md:pl-6 lg:basis-[36%] xl:basis-[30%]"
            >
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile-only secondary CTA under the carousel */}
      <div className="relative mx-auto mt-6 max-w-7xl px-5 md:hidden">
        <Link
          href="/testimonials"
          data-reveal
          className="group relative isolate inline-flex w-full items-center justify-center overflow-hidden rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-snow shadow-[0_8px_24px_-12px_rgb(15_30_46/0.6)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] hover:shadow-[0_16px_36px_-14px_rgb(15_30_46/0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
        >
          {/* Shine sweep */}
          <span
            aria-hidden
            className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100 motion-reduce:hidden"
          />
          Read all traveller stories
        </Link>
      </div>
    </section>
  );
}