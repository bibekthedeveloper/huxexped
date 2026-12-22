import Image from "next/image";
import type { ReactNode } from "react";

export default function StoryBackdrop({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate z-20 overflow-clip rounded-t-[2.5rem] bg-snow shadow-[0_-24px_60px_-12px_rgb(15_30_46/0.35)] md:rounded-t-[4rem]">
      {/* One faint mountain stays fixed while the sections scroll across it */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="sticky top-0 h-svh">
          <Image src="/images/about-bg.jpeg" alt="" fill sizes="100vw" quality={70} className="object-cover opacity-12" />
        </div>
      </div>
      {children}
    </div>
  );
}