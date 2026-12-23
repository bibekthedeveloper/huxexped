import type { Currency } from "@/lib/currency";

export type Expedition = {
  slug: string;
  name: string;
  category: "6000m Peak" | "7000m Peak";
  region: string;
  summary: string;
  image: string;
  href: string;
  altitude: number;
  days: number;
  difficulty: "Challenging" | "Strenuous" | "Extreme";
  price: Record<Currency, number>;
  featured: boolean;
};

const expeditions: Expedition[] = [
  { slug: "island-peak", name: "Island Peak", category: "6000m Peak", region: "Solukhumbu", summary: "A classic first Himalayan summit above 6,000 metres, with a full acclimatisation schedule.", image: "/images/mountaineering/climb1.jpg", href: "/expeditions/island-peak", altitude: 6189, days: 18, difficulty: "Challenging", price: { USD: 3290, AUD: 5040, NZD: 5590 }, featured: true },
  { slug: "mera-peak", name: "Mera Peak", category: "6000m Peak", region: "Hinku Valley", summary: "Nepal's highest trekking peak, with wide views of five of the world's 8,000-metre mountains.", image: "/images/mountaineering/climb2.jpg", href: "/expeditions/mera-peak", altitude: 6476, days: 18, difficulty: "Challenging", price: { USD: 3190, AUD: 4890, NZD: 5420 }, featured: true },
  { slug: "lobuche-east", name: "Lobuche East", category: "6000m Peak", region: "Solukhumbu", summary: "A steep climb above the Khumbu, with a summit ridge facing Ama Dablam and Nuptse.", image: "/images/mountaineering/climb3.jpg", href: "/expeditions/lobuche-east", altitude: 6119, days: 19, difficulty: "Strenuous", price: { USD: 3490, AUD: 5350, NZD: 5930 }, featured: true },
  { slug: "himlung-himal", name: "Himlung Himal", category: "7000m Peak", region: "Manang", summary: "A quiet 7,000-metre peak on the Nepal and Tibet border, far from the busy Everest region.", image: "/images/mountaineering/climb4.jpg", href: "/expeditions/himlung-himal", altitude: 7126, days: 26, difficulty: "Strenuous", price: { USD: 5900, AUD: 9040, NZD: 10030 }, featured: true },
  { slug: "baruntse", name: "Baruntse", category: "7000m Peak", region: "Sankhuwasabha", summary: "A demanding 7,000-metre climb in a remote valley, with a wide-open summit ridge.", image: "/images/mountaineering/climb5.jpg", href: "/expeditions/baruntse", altitude: 7129, days: 28, difficulty: "Extreme", price: { USD: 6400, AUD: 9810, NZD: 10880 }, featured: true },
];

// Later: replace with a database query (featured = true, limit 5).
export async function getFeaturedExpeditions(): Promise<Expedition[]> {
  return expeditions.filter((e) => e.featured).slice(0, 5);
}