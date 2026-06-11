import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "./components/LeadForm";
import { featuredProjects } from "./data/projects";
import { testimonials } from "./data/testimonials";
import {
  FreeConsultationBanner,
  ProjectCard,
  SectionHeader,
  StickyActions,
} from "./marketing-components";
import { industries, packages, services } from "./site-content";
import { SiteFooter, SiteHeader } from "./site-shell";

const results = [
  ["45+", "Websites Designed"],
  ["38+", "Happy Clients"],
  ["12+", "Industries Served"],
  ["4+", "Years of Experience"],
];

const transformations = [
  {
    before: "No clear website, scattered social media messages, and customers asking the same questions repeatedly.",
    after:
      "A structured business website with service pages, lead forms, WhatsApp actions, and credibility-building content.",
  },
  {
    before: "Visitors could not quickly understand packages, pricing direction, contact options, or proof of work.",
    after:
      "A marketing-focused platform with portfolio cards, testimonials, project results, and direct quote requests.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <SiteHeader />
      <FreeConsultationBanner />

      <section className="relative isolate overflow-hidden bg-[#071225] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.35),transparent_30%),linear-gradient(135deg,#071225_0%,#111827_50%,#4c1d95_100%)]" />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div className="flex flex-col justify-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-violet-200">
              Network Digital Solutions
            </p>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Build a Website That Works While You Sleep
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
              Professional websites designed to attract customers, build trust, and grow your
              business online.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/portfolio"
                className="rounded-md bg-violet-500 px-6 py-3 text-center font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:bg-violet-400"
              >
                View Our Work
              </Link>
              <Link
                href="/contact"
                className="rounded-md border border-white/30 px-6 py-3 text-center font-semibold text-white transition hover:bg-white hover:text-[#071225]"
              >
                Get Free Consultation
              </Link>
            </div>
          </div>
          <div className="grid content-center">
            <LeadForm title="Website Quote Request" buttonLabel="Request My Quote" formType="Website Quote Request" />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["View Portfolio", "/portfolio"],
            ["View Packages", "/packages"],
            ["Read Case Studies", "/case-studies"],
            ["Contact Us", "/contact"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg border border-slate-200 bg-white p-5 text-center font-bold text-[#071225] shadow-sm transition hover:border-violet-300 hover:text-violet-700"
            >
              {label}
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-sm">
            <Image
              src="/network-digital-solutions-advert.svg"
              alt="Network Digital Solutions professional website advert"
              width={1200}
              height={1500}
              className="h-auto w-full rounded-md"
              priority
            />
          </div>
          <div>
            <SectionHeader
              label="Our advert"
              title="Launch a professional website with the right setup and support."
              copy="We help businesses launch professional websites with domain, email, hosting setup, SEO, WhatsApp integration, and ongoing support."
            />
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="rounded-md bg-violet-700 px-6 py-3 text-center font-semibold text-white transition hover:bg-[#071225]"
              >
                Get a Website
              </Link>
              <Link
                href="/packages"
                className="rounded-md border border-violet-200 px-6 py-3 text-center font-semibold text-violet-800 transition hover:bg-violet-700 hover:text-white"
              >
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {results.map(([value, label]) => (
            <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center">
              <p className="text-4xl font-black text-violet-700">{value}</p>
              <p className="mt-2 font-semibold text-[#071225]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Our work"
            title="See What We Can Build For Your Business"
            copy="From travel agencies to hospitals, schools, churches, hotels, restaurants, and online stores, we create websites that help businesses look professional and attract customers."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Before and after"
            title="We turn unclear online presence into customer-ready websites."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {transformations.map((item) => (
              <article key={item.before} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-lg bg-rose-50 p-5">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-rose-700">Before</p>
                    <p className="mt-3 text-sm leading-6 text-slate-700">{item.before}</p>
                  </div>
                  <div className="rounded-lg bg-emerald-50 p-5">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">After</p>
                    <p className="mt-3 text-sm leading-6 text-slate-700">{item.after}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071225] px-5 py-20 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-200">
              Industries we serve
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Websites for organizations that need credibility and conversion.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <div key={industry} className="rounded-lg border border-white/15 bg-white/10 p-5">
                <span className="mb-4 grid size-11 place-items-center rounded-md bg-violet-500 font-black">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-bold">{industry}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Testimonials"
            title="Professional feedback from clients who value clarity and support."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.clientName} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <span className="grid size-14 place-items-center rounded-full bg-violet-100 font-bold text-violet-700">
                    {testimonial.initials}
                  </span>
                  <div>
                    <h3 className="font-bold text-[#071225]">{testimonial.clientName}</h3>
                    <p className="text-sm text-slate-500">{testimonial.role} - {testimonial.industry}</p>
                  </div>
                </div>
                <p className="mt-5 text-amber-500">{"★".repeat(testimonial.rating)}</p>
                <p className="mt-4 leading-7 text-slate-600">&quot;{testimonial.quote}&quot;</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader
              label="Services and packages"
              title="Everything needed to launch and manage your business website."
              copy="From domain setup and business email to SEO, WhatsApp integration, and ongoing support."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <div key={service} className="rounded-md bg-white p-4 font-semibold text-[#071225] shadow-sm">
                  {service}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            {packages.map((pkg) => (
              <article key={pkg.name} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-xl font-bold text-[#071225]">{pkg.name}</h3>
                  <p className="font-black text-violet-700">{pkg.price}</p>
                </div>
                <p className="mt-3 text-sm text-slate-600">{pkg.features.join(" • ")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <LeadForm title="Request a Callback" buttonLabel="Request Callback" formType="Request Callback" />
          <LeadForm
            title="Book a Consultation"
            buttonLabel="Book Consultation"
            formType="Consultation Booking"
            showSchedule
          />
        </div>
      </section>

      <section className="bg-violet-700 px-5 py-14 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-3xl font-bold">Ready to convert visitors into customers?</h2>
            <p className="mt-2 text-violet-100">Let us plan the right website for your business.</p>
          </div>
          <Link
            href="/contact"
            className="rounded-md bg-white px-6 py-3 font-semibold text-violet-800 transition hover:bg-slate-100"
          >
            Get Free Consultation
          </Link>
        </div>
      </section>

      <SiteFooter />
      <StickyActions />
    </main>
  );
}
