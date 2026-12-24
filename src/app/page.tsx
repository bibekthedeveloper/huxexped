import type { Metadata } from "next";
import About from "@/components/sections/About";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";
import Departures from "@/components/sections/Departures";
import FeaturedMountaineering from "@/components/sections/FeaturedMountaineering";
import FeaturedTreks from "@/components/sections/FeaturedTreks";
import Gallery from "@/components/sections/Gallery";
import HeroMountain from "@/components/sections/HeroMountain";
import Testimonials from "@/components/sections/Testimonials";
import { getLatestPosts } from "@/data/blog";
import { getUpcomingDepartures } from "@/data/departures";
import { getGalleryItems } from "@/data/gallery";
import { getFeaturedExpeditions } from "@/data/mountaineering";
import { getTestimonials } from "@/data/testimonials";
import { getFeaturedTreks } from "@/data/treks";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [treks, departures, expeditions, testimonials, gallery, posts] = await Promise.all([
    getFeaturedTreks(),
    getUpcomingDepartures(),
    getFeaturedExpeditions(),
    getTestimonials(),
    getGalleryItems(),
    getLatestPosts(),
  ]);

  return (
    <main>
      <HeroMountain />
      <div className="relative z-10 -mt-[20vh]">
        <FeaturedTreks treks={treks} />
      </div>
      <About />
      <Departures departures={departures} />
      <FeaturedMountaineering expeditions={expeditions} />
      <Testimonials testimonials={testimonials} />
      <Gallery items={gallery} />
      <Blog posts={posts} />
      <Contact />
    </main>
  );
}