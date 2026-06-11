import { LeadForm } from "../components/LeadForm";
import { StickyActions } from "../marketing-components";
import { packages } from "../site-content";
import { PageHero, SiteFooter, SiteHeader } from "../site-shell";

export const metadata = {
  title: "Packages",
  description:
    "Compare professional website packages from Network Digital Solutions and request a website quote.",
};

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <SiteHeader />
      <PageHero
        label="Packages"
        title="Choose the right website package for your business."
        copy="Start with a professional website package, then add features like booking, e-commerce, admin dashboards, and ongoing support as your business grows."
      />
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-4">
          {packages.map((pkg) => (
            <article key={pkg.name} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#071225]">{pkg.name}</h2>
              <p className="mt-2 text-2xl font-extrabold text-violet-700">{pkg.price}</p>
              <ul className="mt-6 space-y-3">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-slate-700">
                    <span className="mt-1 size-2 rounded-full bg-violet-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-slate-50 px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700">
              Request a package quote
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#071225]">
              Tell us what you need and we will recommend the best package.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Use the form and we will save your enquiry, review your business needs, and respond
              with the right website plan.
            </p>
          </div>
          <LeadForm title="Website Quote Request" buttonLabel="Request Website Quote" formType="Website Quote Request" />
        </div>
      </section>
      <SiteFooter />
      <StickyActions />
    </main>
  );
}
