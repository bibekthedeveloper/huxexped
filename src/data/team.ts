export type TeamMember = {
  slug: string;
  name: string;
  group: string;
  role: string;
  detail: string;
  photo: string;
};

export const team: TeamMember[] = [
  { slug: "dominic-huxley", name: "Dominic Huxley", group: "Co-founder", role: "Founder & mountain guide", detail: "High altitude mountain guide", photo: "/images/team/hux.jpg" },
  { slug: "deepak-thapa", name: "Deepak Thapa", group: "Co-founder", role: "Founder & senior guide", detail: "500+ treks led", photo: "/images/team/deepak.jpg" },
  { slug: "sylvia-huxley", name: "Dr. Sylvia Huxley", group: "Medical", role: "Expedition Doctor", detail: "MB ChB, MS, BMedSci (Hons)", photo: "/images/team/sylvia.jpeg" },
  { slug: "bibek-basnet", name: "Bibek Basnet", group: "The engine", role: "IT & Operations", detail: "Keeps it all running", photo: "/images/team/bibek.jpeg" },
];