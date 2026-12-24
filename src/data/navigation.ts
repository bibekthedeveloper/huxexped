export const navGroups = [
  {
    label: "Mountaineering",
    items: [
      { label: "7000m Peaks", href: "/expeditions/7000m" },
      { label: "6000m Peaks", href: "/expeditions/6000m" },
      { label: "Mountaineering Guide", href: "/expeditions/guide" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Why Choose Us", href: "/about/why-choose-us" },
      { label: "Our Team", href: "/about/team" },
      { label: "Certificates & Associations", href: "/about/certifications" },
      { label: "Testimonials", href: "/about/testimonials" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    label: "Guidance",
    items: [
      { label: "Gear List", href: "/guidance/gear-list" },
      { label: "Altitude & Acclimatisation", href: "/guidance/altitude-acclimatisation" },
      { label: "Nepal Visa & Arrival", href: "/guidance/nepal-visa" },
      { label: "TIMS & Trekking Permits", href: "/guidance/permits" },
      { label: "Best Seasons", href: "/guidance/best-seasons" },
      { label: "Travel Insurance", href: "/guidance/travel-insurance" },
    ],
  },
];

export const footerGroups = [
  { label: "Treks", items: [{ label: "All Treks", href: "/treks" }] },
  ...navGroups,
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Refund and Cancellation", href: "/refund-and-cancellation" },
];