export type Project = {
  slug: string;
  clientName: string;
  industry: string;
  projectTitle: string;
  category: string;
  screenshot?: string;
  liveWebsiteUrl?: string;
  description: string;
  technologies: string[];
  challenge: string;
  solution: string;
  results: string;
  accent: string;
};

export const portfolioCategories = [
  "Travel Websites",
  "Hospital Websites",
  "School Websites",
  "Church Websites",
  "Real Estate Websites",
  "Corporate Websites",
  "E-commerce Websites",
];

export const requestSimilarWebsiteMessage =
  "Hello Network Digital Solutions, I saw your portfolio and I want a similar website for my business.";

export const requestSimilarWebsiteUrl = `https://wa.me/2348130095159?text=${encodeURIComponent(
  requestSimilarWebsiteMessage,
)}`;

export const projects: Project[] = [
  // POST YOUR WORK HERE:
  // Copy one project object below and update:
  // - clientName: client or business name
  // - industry: business industry
  // - projectTitle: public title for the work
  // - screenshot: image path from /public, for example "/portfolio/client-site.png"
  // - description: short project summary
  // - liveWebsiteUrl: full live website link, for example "https://example.com"
  {
    slug: "skyline-travels",
    clientName: "Skyline Travels",
    industry: "Travel Agency",
    projectTitle: "Travel Booking and Lead Generation Website",
    category: "Travel Websites",
    screenshot: "",
    liveWebsiteUrl: "",
    description:
      "A conversion-focused travel website designed to showcase packages, collect enquiries, and route leads to WhatsApp quickly.",
    technologies: ["Next.js", "Tailwind CSS", "WhatsApp CTA", "SEO Setup"],
    challenge:
      "The agency needed a trusted online presence that could explain services clearly and turn social media visitors into serious enquiries.",
    solution:
      "We created a fast package-led website with destination sections, enquiry prompts, trust signals, and mobile-first WhatsApp actions.",
    results: "More organized enquiries and a stronger first impression for new customers.",
    accent: "from-violet-900 via-fuchsia-700 to-violet-500",
  },
  {
    slug: "carebridge-clinic",
    clientName: "CareBridge Clinic",
    industry: "Healthcare",
    projectTitle: "Hospital Services and Appointment Website",
    category: "Hospital Websites",
    screenshot: "",
    liveWebsiteUrl: "",
    description:
      "A professional hospital website for services, departments, appointment requests, and patient communication.",
    technologies: ["Next.js", "Responsive Design", "Appointment Form", "Local SEO"],
    challenge:
      "Patients needed a simple way to understand available services and request contact without calling multiple lines.",
    solution:
      "We structured medical services, doctor information, appointment forms, and contact routes into a calm, credible website.",
    results: "Clearer service discovery and easier appointment enquiries.",
    accent: "from-[#071225] via-cyan-800 to-violet-600",
  },
  {
    slug: "brightpath-college",
    clientName: "BrightPath College",
    industry: "Education",
    projectTitle: "School Admissions and Information Website",
    category: "School Websites",
    screenshot: "",
    liveWebsiteUrl: "",
    description:
      "A school website concept with admissions information, gallery sections, announcements, and parent enquiry forms.",
    technologies: ["Next.js", "Admissions Form", "Gallery", "SEO Setup"],
    challenge:
      "The school needed parents to quickly understand its programs, admission process, and credibility.",
    solution:
      "We delivered a structured admissions journey with program highlights, gallery placeholders, and direct enquiry forms.",
    results: "A clearer digital admissions funnel for prospective parents.",
    accent: "from-indigo-950 via-violet-700 to-sky-500",
  },
  {
    slug: "grace-chapel",
    clientName: "Grace Chapel",
    industry: "Church",
    projectTitle: "Church Ministry and Events Website",
    category: "Church Websites",
    screenshot: "",
    liveWebsiteUrl: "",
    description:
      "A church website for service times, ministries, events, sermons, and visitor follow-up.",
    technologies: ["Next.js", "Events", "Media Sections", "Contact Forms"],
    challenge:
      "Visitors needed service details, ministry information, and a simple way to connect before attending.",
    solution:
      "We organized worship times, ministries, event highlights, and contact paths into a welcoming website.",
    results: "Better visitor information and stronger online church communication.",
    accent: "from-purple-950 via-violet-700 to-rose-500",
  },
  {
    slug: "prime-homes",
    clientName: "Prime Homes Realty",
    industry: "Real Estate",
    projectTitle: "Property Listing and Buyer Enquiry Website",
    category: "Real Estate Websites",
    screenshot: "",
    liveWebsiteUrl: "",
    description:
      "A property listing website concept for featured homes, lead capture, inspections, and agent contact.",
    technologies: ["Next.js", "Listings", "Lead Forms", "Responsive UI"],
    challenge:
      "The business needed to present properties professionally and capture buyer interest from mobile users.",
    solution:
      "We created listing cards, property detail sections, inspection prompts, and clear phone/WhatsApp actions.",
    results: "A more credible listing experience for buyers and investors.",
    accent: "from-[#071225] via-violet-800 to-emerald-500",
  },
  {
    slug: "commerce-hub",
    clientName: "Commerce Hub",
    industry: "Retail",
    projectTitle: "Online Store and Product Management Website",
    category: "E-commerce Websites",
    screenshot: "",
    liveWebsiteUrl: "",
    description:
      "An online store concept with product management, checkout-ready structure, order tracking, and admin dashboard planning.",
    technologies: ["Next.js", "Product Catalog", "Payment Planning", "Admin UX"],
    challenge:
      "The store needed a scalable online sales platform that could support products, payments, and order workflows.",
    solution:
      "We planned a store structure with product categories, conversion-focused product cards, checkout flow, and order visibility.",
    results: "A stronger foundation for selling online and managing customer orders.",
    accent: "from-slate-950 via-violet-800 to-amber-500",
  },
];

export const featuredProjects = projects.slice(0, 6);
