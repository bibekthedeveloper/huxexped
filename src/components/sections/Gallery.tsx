"use client";

import { useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/data/gallery";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/useMediaQuery";

type Point = { x: number; y: number };
const pad = (n: number) => String(n).padStart(2, "0");

export default function Gallery({ items }: { items: GalleryItem[] }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const currentRef = useRef(0);
  const zTop = useRef(1);
  const busy = useRef(false);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const swipeStart = useRef<number | null>(null);
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const inView = useInView(stage, { amount: 0.4 });
  const [paused, setPaused] = useState(false);
  const [current, setCurrent] = useState(0);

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

  // Keep the active thumbnail centred in the strip
  useEffect(() => {
    const bar = strip.current;
    const thumb = bar?.children[current] as HTMLElement | undefined;
    if (!bar || !thumb) return;
    bar.scrollTo({ left: thumb.offsetLeft - bar.clientWidth / 2 + thumb.clientWidth / 2, behavior: "smooth" });
  }, [current]);

  const pointFrom = (el: HTMLElement): Point | undefined => {
    const box = stage.current;
    if (!box) return undefined;
    const a = el.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
  };

  // Make photo `index` the big one: it opens as a circular mask from `point`
  const go = (index: number, point?: Point, forward = index > currentRef.current) => {
    if (index === currentRef.current || index < 0 || index >= items.length) return;
    const box = stage.current;
    const el = slides.current[index];
    if (!box || !el) return;

    // A click mid-animation finishes the running one instantly, so clicks are never ignored
    if (busy.current) timeline.current?.progress(1);

    const prev = slides.current[currentRef.current];
    currentRef.current = index;
    setCurrent(index);

    zTop.current += 1;
    gsap.set(el, { zIndex: zTop.current });
    if (reduce) return;

    const w = box.clientWidth;
    const h = box.clientHeight;
    const { x, y } = point ?? { x: forward ? w : 0, y: h / 2 };
    const radius = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    const nextImg = el.querySelector("[data-slide-img]");
    const prevImg = prev?.querySelector("[data-slide-img]");

    busy.current = true;
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(el, { clearProps: "clipPath" });
        busy.current = false;
      },
    });
    tl.fromTo(
      el,
      { clipPath: `circle(0px at ${x}px ${y}px)` },
      { clipPath: `circle(${radius}px at ${x}px ${y}px)`, duration: 1.2, ease: "power3.inOut" },
      0,
    ).fromTo(nextImg, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "power3.out" }, 0);
    if (prevImg) tl.to(prevImg, { scale: 1.08, duration: 1.2, ease: "power2.inOut" }, 0);
    timeline.current = tl;
  };

  const step = (dir: 1 | -1) => go((currentRef.current + dir + items.length) % items.length, undefined, dir === 1);

  // Gentle auto-play: only while on screen, never while the visitor is interacting
  useEffect(() => {
    if (reduce || paused || !inView || items.length < 2) return;
    const id = window.setTimeout(() => {
      const next = (current + 1) % items.length;
      const thumb = strip.current?.children[next] as HTMLElement | undefined;
      go(next, thumb ? pointFrom(thumb) : undefined, true);
    }, 6000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, paused, inView, reduce, items.length]);

  if (items.length === 0) return null;

  return (
    <section
      ref={root}
      id="gallery"
      aria-labelledby="gallery-title"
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
        <Image src="/images/about-bg.jpeg" alt="" fill sizes="100vw" quality={75} className="object-cover opacity-12" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p data-reveal className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase">
          The <span className="text-bronze">Gallery</span>
        </p>
        <h2
          id="gallery-title"
          data-reveal
          data-words
          className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] font-bold md:text-6xl"
        >
          Moments from <span className="text-bronze">the mountains</span>
        </h2>

        <div data-reveal className="mt-10 md:mt-14">
          <div
            ref={stage}
            role="group"
            aria-roledescription="gallery"
            aria-label="Photo gallery. Use the left and right arrow keys to change photo."
            tabIndex={0}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                step(1);
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                step(-1);
              }
            }}
            onPointerDown={(e) => {
              swipeStart.current = (e.target as HTMLElement).closest("[data-strip]") ? null : e.clientX;
            }}
            onPointerUp={(e) => {
              if (swipeStart.current === null) return;
              const dx = e.clientX - swipeStart.current;
              swipeStart.current = null;
              if (dx < -60) step(1);
              if (dx > 60) step(-1);
            }}
            className="relative h-[26rem] touch-pan-y overflow-hidden rounded-[2rem] bg-ink outline-none focus-visible:ring-2 focus-visible:ring-brass md:h-[34rem] lg:h-[38rem]"
          >
            {/* Every photo is stacked here; the active one sits on top and opens through a circular mask */}
            {items.map((item, i) => (
              <div
                key={item.id}
                ref={(node) => {
                  slides.current[i] = node;
                }}
                aria-hidden={i !== current}
                className={`absolute inset-0 overflow-hidden bg-ink ${i === 0 ? "z-1" : "z-0"}`}
              >
                <div data-slide-img className="absolute inset-0">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    priority={i === 0}
                    draggable={false}
                    sizes="(min-width: 1280px) 1216px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-[9998] bg-linear-to-t from-ink/55 via-transparent to-ink/10"
            />

            <p className="pointer-events-none absolute top-4 left-4 z-[9999] rounded-full bg-ink/35 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-snow backdrop-blur-md md:top-6 md:left-6">
              {pad(current + 1)} / {pad(items.length)}
            </p>

            <p className="sr-only" aria-live="polite">
              Photo {current + 1} of {items.length}: {items[current].title}
            </p>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[9999] flex justify-center p-4 md:p-6">
              <div
                ref={strip}
                data-strip
                className="pointer-events-auto relative flex max-w-full min-w-0 gap-2 overflow-x-auto rounded-2xl bg-ink/35 p-2 backdrop-blur-md [scrollbar-width:none] md:max-w-[70%] [&::-webkit-scrollbar]:hidden"
              >
                {items.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={(e) => go(i, pointFrom(e.currentTarget))}
                    aria-label={`Show photo ${i + 1}: ${item.title}`}
                    aria-current={i === current}
                    className={`relative size-14 shrink-0 cursor-pointer overflow-hidden rounded-xl outline-none transition-[opacity,scale] duration-500 focus-visible:ring-2 focus-visible:ring-brass md:size-16 ${
                      i === current ? "scale-105 opacity-100 ring-2 ring-brass" : "opacity-70 hover:scale-105 hover:opacity-100"
                    }`}
                  >
                    <Image src={item.src} alt="" fill sizes="64px" draggable={false} className="object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div data-reveal className="mt-8 flex justify-center md:mt-10">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-4 rounded-full bg-ink py-2 pr-8 pl-2 text-xs font-bold tracking-[0.15em] text-snow uppercase outline-none transition-colors duration-500 hover:bg-brass hover:text-ink focus-visible:bg-brass focus-visible:text-ink"
          >
            <span aria-hidden className="flex">
              {items.slice(0, 3).map((item, i) => (
                <span
                  key={item.id}
                  className={`relative size-10 overflow-hidden rounded-full ring-2 ring-ink transition-[margin,box-shadow] duration-500 group-hover:ring-brass group-focus-visible:ring-brass ${
                    i === 0 ? "" : "-ml-3 group-hover:-ml-1"
                  }`}
                >
                  <Image src={item.src} alt="" fill sizes="40px" className="object-cover" />
                </span>
              ))}
            </span>
            View full gallery
          </Link>
        </div>
      </div>
    </section>
  );
}