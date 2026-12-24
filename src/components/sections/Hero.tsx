"use client";

import { useRef } from "react";
import { hero } from "@/data/hero";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const next = document.getElementById("featured-treks");
      const endAt = () => (next ? next.getBoundingClientRect().top + window.scrollY : 0);

      // Navbar text turns Ink once the Snow section has covered the hero
      if (next) {
        ScrollTrigger.create({
          start: 0,
          end: endAt,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            document.documentElement.dataset.nav = self.progress > 0.85 ? "light" : "dark";
          },
        });
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        video.current?.pause();
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Entry: video opens like a curtain, text rises out of masks
        gsap
          .timeline({ delay: 0.3 })
          .fromTo(
            "[data-hero-reveal]",
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut" },
          )
          .from("[data-hero-video]", { scale: 1.3, duration: 2.2, ease: "power3.out" }, 0);

        const rise = (target: string, delay: number, duration: number) =>
          SplitText.create(target, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              gsap.set(target, { autoAlpha: 1 });
              return gsap.from(self.lines, {
                yPercent: 110,
                duration,
                ease: "power4.out",
                stagger: 0.12,
                delay,
              });
            },
          });

        rise("[data-hero-title]", 1.1, 1.3);
        rise("[data-hero-text]", 1.7, 1.1);

        if (!next) return;

        // Scroll: slow push-in while the next section and its mist rise over the video
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              start: 0,
              end: endAt,
              scrub: 1.2,
              invalidateOnRefresh: true,
              onLeave: () => video.current?.pause(),
              onEnterBack: () => {
                video.current?.play().catch(() => {});
              },
            },
          })
          .to("[data-hero-frame]", { scale: 1.2, duration: 1 }, 0)
          .to("[data-hero-copy]", { yPercent: -18, autoAlpha: 0, filter: "blur(10px)", duration: 0.5 }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="sticky top-0 z-0 h-svh overflow-hidden bg-ink text-snow">
      <div data-hero-reveal className="absolute inset-0 motion-safe:[clip-path:inset(100%_0_0_0)]">
        <div data-hero-frame className="absolute inset-0 origin-[50%_65%] overflow-hidden">
          <video
            ref={video}
            data-hero-video
            src={hero.video}
            poster={hero.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-ink/50 via-ink/10 to-ink/80" />
        </div>
      </div>

      <div data-hero-copy className="absolute inset-0 z-10">
        <div className="mx-auto flex h-full max-w-7xl flex-col items-end justify-end px-5 pb-12 md:px-8 md:pb-16">
          <h1
            data-hero-title
            className="max-w-2xl text-right font-display text-5xl leading-[1.05] motion-safe:invisible md:max-w-3xl md:text-8xl"
          >
            <span>{hero.lead}</span> <span className="text-brass">{hero.accent}</span>
          </h1>
          <p
            data-hero-text
            className="mt-6 max-w-xs text-right text-sm leading-relaxed text-snow/85 motion-safe:invisible md:mt-8 md:max-w-lg md:text-base"
          >
            {(hero as typeof hero & { text?: string }).text ?? ""}
          </p>
        </div>
      </div>
    </section>
  );
}