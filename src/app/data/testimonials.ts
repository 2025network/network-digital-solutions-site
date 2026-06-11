export type Testimonial = {
  clientName: string;
  role: string;
  industry: string;
  quote: string;
  rating: number;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    clientName: "Amaka Johnson",
    role: "Director",
    industry: "Travel",
    quote:
      "Network Digital Solutions helped us look more professional online and made it easier for customers to request travel packages.",
    rating: 5,
    initials: "AJ",
  },
  {
    clientName: "Dr. Samuel Ade",
    role: "Clinic Manager",
    industry: "Healthcare",
    quote:
      "The website structure is clear, mobile-friendly, and gives patients the confidence to contact our team.",
    rating: 5,
    initials: "SA",
  },
  {
    clientName: "Pastor Miriam Cole",
    role: "Administrator",
    industry: "Church",
    quote:
      "Our visitors can now find service times, ministry information, and contact details without confusion.",
    rating: 5,
    initials: "MC",
  },
];
