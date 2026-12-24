"use client";

import Image from "next/image";
import { useRef } from "react";
import { useContact } from "@/components/providers/ContactProvider";
import { contact } from "@/data/contact";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const { openContact } = useContact();

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // Soft lift: the section glides into place over the end of the previous one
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

        // Everything with data-reveal is set before first paint, then rises in on scroll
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

  return (
    <section
      ref={root}
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate z-10 -mt-24 overflow-hidden pt-28 pb-24 text-ink md:-mt-32 md:pt-36 md:pb-28"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-snow [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_7rem)] [mask-image:linear-gradient(to_bottom,transparent,black_7rem)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-snow md:p-12">
          <Image src="/images/about-bg.jpeg" alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover opacity-15" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-r from-ink via-ink/80 to-ink/40" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.3em] text-brass uppercase">Plan your trip</p>
              <h2
                id="contact-title"
                className="mt-4 font-display text-3xl leading-[1.05] font-bold md:text-5xl"
              >
                Tell us where you <span className="text-brass">want to go</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-snow/70">
                Answer a few quick questions and we will shape a plan around you. It takes about two minutes.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(e) => openContact(e.currentTarget)}
                className="cursor-pointer rounded-full bg-snow px-10 py-4 text-xs font-bold tracking-[0.15em] whitespace-nowrap text-ink uppercase transition-colors duration-300 hover:bg-brass"
              >
                Start your enquiry
              </button>
              <p className="text-xs text-snow/55">No obligation · We reply {contact.replyTime}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}