import { LeadForm } from "../components/LeadForm";
import { FreeConsultationBanner, StickyActions } from "../marketing-components";
import { PageHero, SiteFooter, SiteHeader } from "../site-shell";

export const metadata = {
  title: "Contact",
  description:
    "Request a website quote, book a consultation, or contact Network Digital Solutions for professional website development in Nigeria.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <SiteHeader />
      <FreeConsultationBanner />
      <PageHero
        label="Contact"
        title="Get a website quote or book your free consultation."
        copy="Tell us what you need and we will guide you toward the right website package, features, and launch plan."
      />
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-bold text-[#071225]">Network Digital Solutions</h2>
            <div className="mt-6 space-y-4 text-slate-700">
              <p><strong className="text-[#071225]">Phone:</strong> 08130095159</p>
              <p><strong className="text-[#071225]">Email:</strong> networkdigitalsolution2026@gmail.com</p>
              <p><strong className="text-[#071225]">Website:</strong> www.networkdigitalsolutions.com</p>
              <p><strong className="text-[#071225]">Business name:</strong> Network Digital Solutions</p>
            </div>
            <div className="mt-8 rounded-lg bg-slate-50 p-6">
              <h3 className="font-bold text-violet-700">What happens next?</h3>
              <p className="mt-3 leading-7 text-slate-600">
                We review your request, recommend the right website package, and explain the best
                path for launching a professional website that can attract and convert customers.
              </p>
            </div>
          </div>
          <div className="grid gap-6">
            <LeadForm title="Website Quote Request" buttonLabel="Request Website Quote" formType="Website Quote Request" />
            <LeadForm
              title="Consultation Booking"
              buttonLabel="Book Consultation"
              formType="Consultation Booking"
              showSchedule
            />
            <LeadForm title="Contact Us" buttonLabel="Send Message" formType="Contact Form" />
          </div>
        </div>
      </section>
      <SiteFooter />
      <StickyActions />
    </main>
  );
}
