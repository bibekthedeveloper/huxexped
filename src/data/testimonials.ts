export type Testimonial = {
  slug: string;
  name: string;
  country: string;
  trip: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
  photo: string;
};

const testimonials: Testimonial[] = [
  { slug: "emma-carter", name: "Emma Carter", country: "Australia", trip: "Manaslu Circuit", rating: 5, photo: "/images/testimonials/emma-carter.jpg", quote: "Quiet trails, brilliant guides and not another group in sight for days. This is the Nepal I hoped to find." },
  { slug: "liam-walker", name: "Liam Walker", country: "New Zealand", trip: "Island Peak", rating: 5, photo: "/images/testimonials/liam-walker.jpg", quote: "Every detail was handled before we even thought to ask. Summit morning felt calm, safe and completely unforgettable." },
  { slug: "sophie-muller", name: "Sophie Müller", country: "Germany", trip: "Upper Mustang", rating: 5, photo: "/images/testimonials/sophie-muller.jpg", quote: "Our guide knew every village and every family on the way. It felt like a journey, not a tour." },
  { slug: "james-hartley", name: "James Hartley", country: "United Kingdom", trip: "Tsum Valley", rating: 5, photo: "/images/testimonials/james-hartley.jpg", quote: "Well organised from the first message to the last day. I would walk with this team anywhere." },
  { slug: "priya-nair", name: "Priya Nair", country: "Singapore", trip: "Gokyo and Cho La Pass", rating: 5, photo: "/images/testimonials/priya-nair.jpg", quote: "The pace, the acclimatisation, the food, the care. Everything was thoughtful, and the views were beyond words." },
  { slug: "daniel-brooks", name: "Daniel Brooks", country: "United States", trip: "Mera Peak", rating: 5, photo: "/images/testimonials/daniel-brooks.jpg", quote: "I came for the mountain and left with friends. A proper expedition, run by people who love what they do." },
];

// Later: replace with a database query (published testimonials, newest first).
export async function getTestimonials(): Promise<Testimonial[]> {
  return testimonials;
}