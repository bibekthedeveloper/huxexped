"use client";

import { CheckCircleIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { useRef } from "react";
import { team } from "@/data/team";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import TeamCard from "./TeamCard";

const gives = ["Building villages", "Building health posts", "In the rural villages of Nepal"];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // Layered Elevation entrance:
        // About is flat, full-bleed (no rounded corners), and glides gently
        // over FeaturedTreks while its inner wrapper rises with extra parallax
        // so the two sections feel like one continuous flowing surface.
        gsap.fromTo(
          root.current,
          { y: 80 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "top 45%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );

        // Inner content rises slightly slower than the section itself,
        // creating a soft depth layer without any 3D tilt or clipping.
        gsap.fromTo(
          "[data-about-inner]",
          { y: 60 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "top 35%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );

        // Exit toward Departures: content eases back and fades while the
        // next section glides up through it (scale + opacity only, so it
        // never fights the entrance tween above).
        gsap.to("[data-about-inner]", {
          scale: 0.95,
          opacity: 0.25,
          transformOrigin: "50% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "bottom 70%",
            end: "bottom 5%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        // Background mountain drifts slower than the page
        gsap.fromTo(
          "[data-about-bg]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        SplitText.create("[data-about-title]", {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set("[data-about-title]", { autoAlpha: 1 });
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.2,
              ease: "power4.out",
              stagger: 0.12,
              scrollTrigger: { trigger: "[data-about-title]", start: "top 88%", once: true },
            });
          },
        });

        gsap.from("[data-about-fade]", {
          y: 24,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: "[data-about-title]", start: "top 88%", once: true },
        });

        // 5% panel
        const counter = { value: 0 };
        const countEl = root.current?.querySelector("[data-count]");
        gsap
          .timeline({ scrollTrigger: { trigger: "[data-impact]", start: "top 85%", once: true } })
          .fromTo(
            "[data-impact]",
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut" },
          )
          .fromTo(
            counter,
            { value: 0 },
            {
              value: 5,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                if (countEl) countEl.textContent = String(Math.round(counter.value));
              },
            },
            0.5,
          )
          .from(
            "[data-impact-line]",
            { y: 24, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 },
            0.9,
          );

        // Team
        gsap.set("[data-team-card]", { y: 60, autoAlpha: 0 });
        ScrollTrigger.batch("[data-team-card]", {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.1 }),
        });

        gsap.utils.toArray<HTMLElement>("[data-team-card]").forEach((card) => {
          gsap.fromTo(
            card.querySelector("[data-team-photo]"),
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="about"
      aria-labelledby="about-title"
      className="relative isolate z-20 -mt-24 overflow-hidden bg-snow pt-24 pb-24 text-ink md:-mt-32 md:pt-32 md:pb-32"
    >
      {/* Background mountain: fades in at the top only, so it meets Departures at the divider line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
      >
        <div data-about-bg className="absolute inset-x-0 -top-[10%] -bottom-[10%]">
          <Image src="/images/about-bg.jpeg" alt="" fill sizes="100vw" quality={75} className="object-cover opacity-12" />
        </div>
      </div>

      <div data-about-inner className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <p
              data-about-fade
              className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase motion-safe:invisible"
            >
              About <span className="text-bronze">Us</span>
            </p>
            <h2
              id="about-title"
              data-about-title
              className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] font-bold motion-safe:invisible md:text-6xl"
            >
              Guided by people who <span className="text-bronze">know the way</span>
            </h2>
            <div
              data-about-fade
              className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-ink/70 motion-safe:invisible md:text-lg"
            >
              <p>
                HUX-EXPED is a Nepal-based trekking and mountaineering company, specialising in offbeat routes and high-altitude expeditions.
              </p>
              <p>
                Our small teams are led by experienced guides who know these valleys and passes first-hand, and who look after every detail from permits to acclimatisation.
              </p>
            </div>
          </div>

          <aside
            data-impact
            aria-label="Our giving commitment"
            className="rounded-3xl bg-ink p-8 text-snow motion-safe:[clip-path:inset(0_0_100%_0)] md:p-10 lg:col-span-5"
          >
            <p data-impact-line className="text-xs font-semibold tracking-[0.3em] text-brass uppercase">
              Giving back
            </p>
            <p className="mt-4 flex items-end gap-4" data-impact-line>
              <span className="font-display text-8xl leading-none font-bold text-brass md:text-9xl">
                <span data-count>5</span>%
              </span>
              <span className="pb-2 text-lg font-semibold text-snow md:pb-3 md:text-xl">of every trek</span>
            </p>
            <ul className="mt-8 space-y-4 border-t border-snow/15 pt-6">
              {gives.map((item) => (
                <li key={item} data-impact-line className="flex items-center gap-3 text-base font-semibold md:text-lg">
                  <CheckCircleIcon size={24} weight="fill" className="shrink-0 text-brass" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="mt-24 md:mt-32">
          <p
            data-about-fade
            className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase motion-safe:invisible"
          >
            The <span className="text-bronze">Team</span>
          </p>
          <h3
            data-about-fade
            className="mt-5 max-w-2xl font-display text-3xl leading-[1.1] font-bold motion-safe:invisible md:text-5xl"
          >
            The people behind every trek
          </h3>

          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-16 lg:grid-cols-4 lg:gap-x-6">
            {team.map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}