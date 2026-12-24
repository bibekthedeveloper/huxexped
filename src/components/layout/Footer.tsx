"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { certifications } from "@/data/certifications";
import { footerGroups, legalLinks } from "@/data/navigation";
import { gsap, useGSAP } from "@/lib/gsap";

const link = "block py-1.5 text-[15px] font-medium text-snow/70 transition-colors duration-300 hover:text-brass";

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-reveal]",
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: root.current, start: "top 80%" },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="bg-ink text-snow">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <div data-reveal className="motion-safe:invisible">
              <Link href="/" className="font-logo text-xl md:text-3xl">
                HUX-<span className="text-brass">EXPED</span>
              </Link>
              <p className="mt-5 max-w-sm text-base font-medium leading-relaxed text-snow/70">
                Offbeat treks and mountaineering expeditions in Nepal, led for climbers and trekkers from around the world.
              </p>
            </div>

            <div data-reveal className="mt-10 bg-ink motion-safe:invisible">
              <h2 className="mb-4 font-display text-lg">Certified by</h2>
              <ul className="grid max-w-md grid-cols-3 gap-x-6 gap-y-8">
                {certifications.map(({ name, logo }) => (
                  <li key={name} className="flex h-20 items-center justify-center">
                    <Image
                      src={logo}
                      alt={name}
                      sizes="160px"
                      className="h-auto max-h-full w-auto max-w-full object-contain opacity-80 mix-blend-screen contrast-150 grayscale invert"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-y-12">
            {footerGroups.map(({ label, items }) => (
              <div key={label} data-reveal className="motion-safe:invisible">
                <h2 className="mb-3 font-display text-lg">{label}</h2>
                <ul>
                  {items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={link}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div
          data-reveal
          className="mt-16 flex flex-col gap-4 text-sm text-snow/60 motion-safe:invisible md:mt-24 md:flex-row md:items-center md:justify-between"
        >
          <p>&copy; 2026 HUX-EXPED. All rights reserved.</p>
          <ul className="flex flex-col gap-2 md:flex-row md:gap-8">
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors duration-300 hover:text-brass">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}