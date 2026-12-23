import type { Metadata } from "next";
import About from "@/components/sections/About";
import Departures from "@/components/sections/Departures";
import FeaturedMountaineering from "@/components/sections/FeaturedMountaineering";
import FeaturedTreks from "@/components/sections/FeaturedTreks";
import Hero from "@/components/sections/Hero";
import Testimonials from "@/components/sections/Testimonials";
import { getUpcomingDepartures } from "@/data/departures";
import { getFeaturedExpeditions } from "@/data/mountaineering";
import { getTestimonials } from "@/data/testimonials";
import { getFeaturedTreks } from "@/data/treks";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [treks, departures, expeditions, testimonials] = await Promise.all([
    getFeaturedTreks(),
    getUpcomingDepartures(),
    getFeaturedExpeditions(),
    getTestimonials(),
  ]);

  return (
    <main>
      <Hero />
      <FeaturedTreks treks={treks} />
      <About />
      <Departures departures={departures} />
      <FeaturedMountaineering expeditions={expeditions} />
      <Testimonials testimonials={testimonials} />
    </main>
  );
}