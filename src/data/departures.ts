import type { Currency } from "@/lib/currency";

export type Departure = {
  slug: string;
  name: string;
  kind: "Trek" | "Expedition";
  region: string;
  summary: string;
  image: string;
  href: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;
  days: number;
  maxAltitude: number;
  difficulty: "Easy" | "Moderate" | "Challenging" | "Strenuous";
  groupSize: number;
  spotsLeft: number;
  price: Record<Currency, number>;
  upcoming: boolean;
};

const departures: Departure[] = [
  {
    slug: "manaslu-circuit-mar-2027",
    name: "Manaslu Circuit",
    kind: "Trek",
    region: "Gorkha",
    summary: "A remote circuit around the world's eighth-highest peak, crossing the Larkya La pass.",
    image: "/images/treks/trek1.jpeg",
    href: "/treks/manaslu-circuit",
    startDate: "2027-03-14",
    endDate: "2027-03-27",
    days: 14,
    maxAltitude: 5106,
    difficulty: "Challenging",
    groupSize: 12,
    spotsLeft: 5,
    price: { USD: 1790, AUD: 2740, NZD: 3040 },
    upcoming: true,
  },
  {
    slug: "island-peak-apr-2027",
    name: "Island Peak",
    kind: "Expedition",
    region: "Solukhumbu",
    summary: "A classic first Himalayan summit above 6,000 metres, with a full acclimatisation schedule.",
    image: "/images/departures/trek2.jpeg",
    href: "/expeditions/island-peak",
    startDate: "2027-04-10",
    endDate: "2027-04-27",
    days: 18,
    maxAltitude: 6189,
    difficulty: "Strenuous",
    groupSize: 8,
    spotsLeft: 3,
    price: { USD: 3290, AUD: 5040, NZD: 5590 },
    upcoming: true,
  },
  {
    slug: "gokyo-cho-la-oct-2027",
    name: "Gokyo and Cho La Pass",
    kind: "Trek",
    region: "Solukhumbu",
    summary: "Turquoise lakes, a high glacier pass and wide views of Everest from Gokyo Ri.",
    image: "/images/departures/trek3.jpeg",
    href: "/treks/gokyo-cho-la",
    startDate: "2027-10-05",
    endDate: "2027-10-19",
    days: 15,
    maxAltitude: 5420,
    difficulty: "Challenging",
    groupSize: 12,
    spotsLeft: 7,
    price: { USD: 1590, AUD: 2430, NZD: 2700 },
    upcoming: true,
  },
];

// Later: replace with a database query (upcoming = true, order by startDate, limit 2).
export async function getUpcomingDepartures(): Promise<Departure[]> {
  return departures
    .filter((d) => d.upcoming)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, 2);
}