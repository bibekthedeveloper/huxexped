import type { Metadata } from "next";
import About from "@/components/sections/About";
import Departures from "@/components/sections/Departures";
import FeaturedTreks from "@/components/sections/FeaturedTreks";
import Hero from "@/components/sections/Hero";
import { getUpcomingDepartures } from "@/data/departures";
import { getFeaturedTreks } from "@/data/treks";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [treks, departures] = await Promise.all([getFeaturedTreks(), getUpcomingDepartures()]);

  return (
    <main>
      <Hero />
      <FeaturedTreks treks={treks} />
      
        <About />
        <Departures departures={departures} />
      
    </main>
  );
}