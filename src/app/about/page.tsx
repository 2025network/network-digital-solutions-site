import { StickyActions } from "../marketing-components";
import { PageHero, SiteFooter, SiteHeader } from "../site-shell";

export const metadata = {
  title: "About",
  description:
    "Learn about Network Digital Solutions and our approach to professional website design, managed setup, and support.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <SiteHeader />
      <PageHero
        label="About"
        title="Digital solutions built for businesses and organizations that want to grow."
        copy="Network Digital Solutions creates modern websites with practical strategy, responsive design, secure setup, and reliable ongoing support."
      />
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-[#071225]">Our approach</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              We help clients move from idea to launch with a clear process: understand the
              business, plan the pages, design the experience, set up the website, and support it
              after launch.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-8">
            <h3 className="text-2xl font-bold text-violet-700">What we deliver</h3>
            <p className="mt-4 leading-7 text-slate-600">
              Professional websites that are mobile-friendly, fast loading, easy to contact from,
              and prepared with the foundations needed for search visibility and customer trust.
            </p>
          </div>
        </div>
      </section>
      <SiteFooter />
      <StickyActions />
    </main>
  );
}
