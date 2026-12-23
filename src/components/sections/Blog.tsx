"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Post } from "@/data/blog";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

const pad = (n: number) => String(n).padStart(2, "0");
const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" }).format(
    new Date(iso),
  );

export default function Blog({ posts }: { posts: Post[] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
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

  if (posts.length === 0) return null;

  const visiblePosts = posts.slice(0, 4);
  const markFailed = (slug: string) => setFailed((f) => ({ ...f, [slug]: true }));

  return (
    <section
      ref={root}
      id="journal"
      aria-labelledby="journal-title"
      className="relative isolate z-10 -mt-24 overflow-hidden pt-28 pb-24 text-ink md:-mt-32 md:pt-40 md:pb-32"
    >
      {/* Snow base */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-snow [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_7rem)] [mask-image:linear-gradient(to_bottom,transparent,black_7rem)]"
      />

      {/* Background mountain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]"
      >
        <Image src="/images/about-bg.jpeg" alt="" fill sizes="100vw" quality={75} className="object-cover opacity-12" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p data-reveal className="text-xs font-semibold tracking-[0.3em] text-ink/70 uppercase">
          From the <span className="text-bronze">Journal</span>
        </p>
        <h2
          id="journal-title"
          data-reveal
          data-words
          className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] font-bold md:text-6xl"
        >
          Stories and guides <span className="text-bronze">from the trail</span>
        </h2>

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Card list */}
          <ul className="flex flex-col gap-5 lg:col-span-7">
            {visiblePosts.map((post, i) => {
              const on = active === i;
              return (
                <li
                  key={post.slug}
                  data-reveal
                  onMouseEnter={() => setActive(i)}
                  className={`group relative overflow-hidden rounded-2xl bg-white/75 shadow-[0_1px_2px_rgb(15_30_46/0.05),0_12px_28px_-18px_rgb(15_30_46/0.18)] ring-1 backdrop-blur transition-all duration-500 ease-out has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-brass ${
                    on
                      ? "ring-bronze/35 shadow-[0_2px_4px_rgb(15_30_46/0.06),0_22px_44px_-20px_rgb(15_30_46/0.28)]"
                      : "ring-ink/8"
                  }`}
                >
                  {/* Bronze left accent */}
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-1 origin-top bg-bronze transition-transform duration-500 ${
                      on ? "scale-y-100" : "scale-y-0"
                    }`}
                  />

                  <div className="grid h-full grid-cols-[auto_1fr_auto] items-stretch gap-x-4 md:gap-x-6 lg:grid-cols-[auto_1fr_minmax(0,12rem)]">
                    {/* Number */}
                    <span className="flex items-start pt-5 pl-5 text-xs font-bold tracking-widest text-bronze md:pt-6 md:pl-6">
                      {pad(i + 1)}
                    </span>

                    {/* Text block */}
                    <div className="flex min-w-0 flex-col justify-center py-5 pr-2 md:py-6">
                      <h3
                        className={`font-display text-xl leading-tight font-bold transition-colors duration-500 md:text-2xl ${
                          on ? "text-bronze" : "text-ink"
                        }`}
                      >
                        <Link
                          href={post.href}
                          onFocus={() => setActive(i)}
                          className="outline-none after:absolute after:inset-0 after:content-['']"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-xs text-ink/55 md:text-sm">
                        {post.category} · {formatDate(post.date)} · {post.readMinutes} min read
                      </p>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                          on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="min-h-0 overflow-hidden">
                          <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-ink/70">{post.excerpt}</p>
                        </div>
                      </div>
                    </div>

                    {/* Image — stretches to match the card height on desktop */}
                    <div className="relative hidden overflow-hidden lg:block">
                      {failed[post.slug] ? (
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-linear-to-br from-ink via-ink to-bronze/60"
                        />
                      ) : (
                        <Image
                          src={post.image}
                          alt=""
                          fill
                          sizes="192px"
                          onError={() => markFailed(post.slug)}
                          className={`object-cover transition-transform duration-700 ease-out ${
                            on ? "scale-100" : "scale-105"
                          }`}
                        />
                      )}
                      {/* Soft left blend so image melts into the card */}
                      <div
                        aria-hidden
                        className="absolute inset-y-0 left-0 w-10 bg-linear-to-r from-white/75 to-transparent"
                      />
                    </div>

                    {/* Small thumbnail for touch/mobile */}
                    <div className="relative my-5 mr-5 size-16 shrink-0 self-center overflow-hidden rounded-xl bg-ink lg:hidden">
                      {failed[post.slug] ? (
                        <div aria-hidden className="absolute inset-0 bg-linear-to-br from-ink via-ink to-bronze/60" />
                      ) : (
                        <Image
                          src={post.image}
                          alt=""
                          fill
                          sizes="64px"
                          onError={() => markFailed(post.slug)}
                          className="object-cover"
                        />
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Sticky hover preview */}
          <div className="hidden lg:col-span-5 lg:block">
            <div
              data-reveal
              aria-hidden
              className="sticky top-28 aspect-[4/5] overflow-hidden rounded-3xl bg-ink shadow-[0_1px_2px_rgb(15_30_46/0.06),0_24px_48px_-20px_rgb(15_30_46/0.3)] ring-1 ring-ink/5"
            >
              {visiblePosts.map((post, i) => (
                <div
                  key={post.slug}
                  className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-out ${
                    active === i ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                >
                  {failed[post.slug] ? (
                    <div className="absolute inset-0 bg-linear-to-br from-ink via-ink to-bronze/60" />
                  ) : (
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 480px, 40vw"
                      onError={() => markFailed(post.slug)}
                      className="object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div data-reveal className="mt-12 flex justify-center md:mt-16">
          <Link
            href="/blog"
            className="group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full border border-ink/15 bg-white/70 px-10 py-4 text-xs font-bold tracking-[0.15em] text-ink uppercase shadow-[0_2px_10px_-4px_rgb(15_30_46/0.15)] backdrop-blur transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-bronze hover:text-snow hover:shadow-[0_12px_28px_-10px_rgb(168_122_62/0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-gradient-to-r from-bronze to-[#8a5a2b] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none"
            />
            View all articles
          </Link>
        </div>
      </div>
    </section>
  );
}