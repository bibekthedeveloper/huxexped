export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // YYYY-MM-DD
  readMinutes: number;
  image: string;
  href: string;
};

const posts: Post[] = [
  { slug: "altitude-acclimatisation-first-timers", title: "Altitude and acclimatisation: what first-timers get wrong", excerpt: "Why the pace of your first week matters more than your fitness, and how to read the signs your body gives you.", category: "Guide", date: "2026-11-18", readMinutes: 6, image: "/images/mountaineering/climb1.jpg", href: "/blog/altitude-acclimatisation-first-timers" },
  { slug: "the-quiet-side-of-nepal", title: "The quiet side of Nepal", excerpt: "Offbeat valleys, smaller villages and fewer footsteps: what you gain by leaving the busiest trails behind.", category: "Story", date: "2026-10-30", readMinutes: 5, image: "/images/mountaineering/climb2.jpg", href: "/blog/the-quiet-side-of-nepal" },
  { slug: "packing-for-the-himalaya", title: "Packing for the Himalaya, lighter", excerpt: "A calm, practical look at what really earns a place in your bag, and what can stay at home.", category: "Gear", date: "2026-10-12", readMinutes: 7, image: "/images/mountaineering/climb3.jpg", href: "/blog/packing-for-the-himalaya" },
  { slug: "when-to-go-choosing-your-season", title: "When to go: choosing your season", excerpt: "Spring, autumn and the lesser-known windows in between, and what each one feels like on the trail.", category: "Planning", date: "2026-09-24", readMinutes: 4, image: "/images/mountaineering/climb4.jpg", href: "/blog/when-to-go-choosing-your-season" },
  { slug: "how-every-trek-gives-back", title: "How every trek gives back", excerpt: "Five percent of every trek goes to building villages and health posts in rural Nepal. Here is what that looks like.", category: "Community", date: "2026-09-05", readMinutes: 4, image: "/images/mountaineering/climb5.jpg", href: "/blog/how-every-trek-gives-back" },
];

// Later: replace with a database query (published posts, newest first, limit 5).
export async function getLatestPosts(): Promise<Post[]> {
  return posts.slice(0, 5);
}