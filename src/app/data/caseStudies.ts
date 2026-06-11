export type CaseStudy = {
  slug: string;
  title: string;
  clientIndustry: string;
  problem: string;
  solution: string;
  featuresImplemented: string[];
  businessBenefits: string[];
  screenshots: string[];
  accent: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "travel-agency-lead-generation",
    title: "Turning Travel Enquiries Into Qualified Leads",
    clientIndustry: "Travel Agency",
    problem:
      "The business relied on social posts and manual chats, but potential customers had no central place to review services, packages, and credibility.",
    solution:
      "We designed a package-led travel website with strong trust signals, enquiry forms, and WhatsApp routes for quick follow-up.",
    featuresImplemented: [
      "Destination package sections",
      "Quote request form",
      "WhatsApp lead capture",
      "SEO page structure",
    ],
    businessBenefits: [
      "More organized customer enquiries",
      "Improved trust before first contact",
      "A reusable platform for campaigns",
    ],
    screenshots: ["Homepage hero", "Package listing", "Enquiry form"],
    accent: "from-violet-950 via-violet-700 to-fuchsia-500",
  },
  {
    slug: "hospital-appointment-website",
    title: "Making Healthcare Services Easier to Find",
    clientIndustry: "Hospital and Clinic",
    problem:
      "Patients struggled to understand services, appointment options, and contact routes from scattered communication channels.",
    solution:
      "We created a calm, professional hospital website with service pages, appointment request forms, and clear contact information.",
    featuresImplemented: [
      "Service department sections",
      "Appointment request form",
      "Mobile-first contact actions",
      "Local SEO setup",
    ],
    businessBenefits: [
      "Clearer patient communication",
      "Faster appointment enquiries",
      "Stronger professional credibility",
    ],
    screenshots: ["Services page", "Appointment form", "Contact block"],
    accent: "from-[#071225] via-cyan-800 to-violet-600",
  },
  {
    slug: "school-admissions-platform",
    title: "Improving School Admissions Communication",
    clientIndustry: "School",
    problem:
      "Parents needed clear admission details, program information, gallery proof, and simple enquiry options.",
    solution:
      "We designed a school website structure that guides parents from discovery to enquiry with admissions-focused content.",
    featuresImplemented: [
      "Admissions information",
      "Program highlights",
      "Gallery section",
      "Parent enquiry form",
    ],
    businessBenefits: [
      "Better parent confidence",
      "Clearer admissions process",
      "A stronger online brand for the school",
    ],
    screenshots: ["Admissions page", "Gallery section", "Parent enquiry form"],
    accent: "from-indigo-950 via-violet-700 to-sky-500",
  },
];
