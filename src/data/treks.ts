import type { Currency } from "@/lib/currency";

export type Trek = {
  slug: string;
  name: string;
  region: string;
  summary: string;
  image: string;
  days: number;
  maxAltitude: number;
  difficulty: "Easy" | "Moderate" | "Challenging" | "Strenuous";
  season: string;
  groupSize: number;
  price: Record<Currency, number>;
  featured: boolean;
};

const treks: Trek[] = [
  { slug: "manaslu-circuit", name: "Manaslu Circuit", region: "Gorkha", summary: "A remote circuit around the world's eighth-highest peak, crossing the Larkya La pass.", image: "/images/treks/trek1.jpeg", days: 14, maxAltitude: 5106, difficulty: "Challenging", season: "Mar-May, Sep-Nov", groupSize: 12, price: { USD: 1790, AUD: 2740, NZD: 3040 }, featured: true },
  { slug: "upper-mustang", name: "Upper Mustang", region: "Mustang", summary: "Walk through the ancient walled kingdom of Lo, past desert canyons and Tibetan-style villages.", image: "/images/treks/trek2.jpeg", days: 12, maxAltitude: 3840, difficulty: "Moderate", season: "Mar-Oct", groupSize: 12, price: { USD: 1650, AUD: 2530, NZD: 2810 }, featured: true },
  { slug: "tsum-valley", name: "Tsum Valley", region: "Gorkha", summary: "A sacred hidden valley of monasteries and mani walls, far from the busy trails.", image: "/images/treks/trek3.jpeg", days: 16, maxAltitude: 3700, difficulty: "Moderate", season: "Mar-May, Sep-Nov", groupSize: 10, price: { USD: 1550, AUD: 2370, NZD: 2640 }, featured: true },
  { slug: "kanchenjunga-base-camp", name: "Kanchenjunga Base Camp", region: "Taplejung", summary: "Quiet trails to the foot of the world's third-highest mountain, through deep Himalayan forest.", image: "/images/treks/trek4.jpeg", days: 22, maxAltitude: 5143, difficulty: "Strenuous", season: "Mar-May, Sep-Nov", groupSize: 8, price: { USD: 2490, AUD: 3810, NZD: 4230 }, featured: true },
  { slug: "upper-dolpo", name: "Upper Dolpo", region: "Dolpo", summary: "High passes and ancient Bon villages on the edge of the Tibetan plateau.", image: "/images/treks/trek5.jpeg", days: 21, maxAltitude: 5360, difficulty: "Strenuous", season: "May-Sep", groupSize: 8, price: { USD: 2890, AUD: 4430, NZD: 4910 }, featured: true },
  { slug: "gokyo-cho-la", name: "Gokyo and Cho La Pass", region: "Solukhumbu", summary: "Turquoise lakes, a high glacier pass and wide views of Everest from Gokyo Ri.", image: "/images/treks/trek6.jpeg", days: 15, maxAltitude: 5420, difficulty: "Challenging", season: "Mar-May, Sep-Nov", groupSize: 12, price: { USD: 1590, AUD: 2430, NZD: 2700 }, featured: true },
  { slug: "nar-phu-valley", name: "Nar Phu Valley", region: "Manang", summary: "A hidden, Tibetan-influenced valley beyond Manang, with the high Kang La pass to cross.", image: "/images/treks/trek7.png", days: 11, maxAltitude: 5320, difficulty: "Challenging", season: "Mar-May, Sep-Nov", groupSize: 10, price: { USD: 1490, AUD: 2280, NZD: 2530 }, featured: true },
  { slug: "langtang-gosainkunda", name: "Langtang and Gosainkunda", region: "Rasuwa", summary: "Close to Kathmandu yet peaceful, with alpine lakes, yak pastures and big mountain views.", image: "/images/treks/trek8.jpeg", days: 10, maxAltitude: 4610, difficulty: "Moderate", season: "Mar-May, Sep-Nov", groupSize: 12, price: { USD: 1190, AUD: 1820, NZD: 2020 }, featured: true },
];

// Later: replace the body with a database query (featured = true, limit 8).
export async function getFeaturedTreks(): Promise<Trek[]> {
  return treks.filter((t) => t.featured).slice(0, 8);
}