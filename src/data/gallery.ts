export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  title: string;
  place: string;
};

const items: GalleryItem[] = [
  { id: "01", src: "/images/treks/trek1.jpeg", alt: "Manaslu Circuit trail, Gorkha, Nepal", title: "Manaslu Circuit", place: "Gorkha" },
  { id: "02", src: "/images/treks/trek2.jpeg", alt: "Upper Mustang landscape, Nepal", title: "Upper Mustang", place: "Mustang" },
  { id: "03", src: "/images/treks/trek3.jpeg", alt: "Tsum Valley, Gorkha, Nepal", title: "Tsum Valley", place: "Gorkha" },
  { id: "04", src: "/images/treks/trek4.jpeg", alt: "Kanchenjunga Base Camp trail, Nepal", title: "Kanchenjunga", place: "Taplejung" },
  { id: "05", src: "/images/treks/trek5.jpeg", alt: "Upper Dolpo high pass, Nepal", title: "Upper Dolpo", place: "Dolpo" },
  { id: "06", src: "/images/treks/trek6.jpeg", alt: "Gokyo lakes and Cho La Pass, Nepal", title: "Gokyo and Cho La", place: "Solukhumbu" },
  { id: "07", src: "/images/treks/trek7.png", alt: "Nar Phu Valley, Manang, Nepal", title: "Nar Phu Valley", place: "Manang" },
  { id: "08", src: "/images/treks/trek8.jpeg", alt: "Langtang valley, Rasuwa, Nepal", title: "Langtang", place: "Rasuwa" },
];

// Later: replace with a database query (published photos, ordered by position).
export async function getGalleryItems(): Promise<GalleryItem[]> {
  return items;
}