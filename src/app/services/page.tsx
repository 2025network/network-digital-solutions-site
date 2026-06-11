import { services } from "../site-content";
import { LeadForm } from "../components/LeadForm";
import { StickyActions } from "../marketing-components";
import { PageHero, SiteFooter, SiteHeader } from "../site-shell";

export const metadata = {
  title: "Services",
  description:
    "Website design, domain registration, managed website setup, business email, SEO setup, WhatsApp integration, maintenance, and support.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <SiteHeader />
      <PageHero
        label="Services"
        title="Complete website services from planning to ongoing support."
        copy="Choose the services you need now, then expand as your business grows."
      />
      <section className="bg-slate-50 px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article key={service} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <span className="mb-5 grid size-11 place-items-center rounded-md bg-violet-100 font-bold text-violet-700">
                {service.charAt(0)}
              </span>
              <h2 className="text-lg font-bold text-[#071225]">{service}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Practical setup and support handled with a professional, business-focused process.
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700">
              Service enquiry
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#071225]">
              Need help choosing the right website service?
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Send your request and we will recommend the right design, setup, email, SEO, or
              maintenance support for your business.
            </p>
          </div>
          <LeadForm title="Contact Form" buttonLabel="Send Service Enquiry" formType="Contact Form" />
        </div>
      </section>
      <SiteFooter />
      <StickyActions />
    </main>
  );
}
