import Link from "next/link";
import { caseStudies } from "../data/caseStudies";
import { SectionHeader, StickyActions } from "../marketing-components";
import { PageHero, SiteFooter, SiteHeader } from "../site-shell";

export const metadata = {
  title: "Case Studies",
  description:
    "Read website design case studies for travel agency, hospital, school, church, business, and professional website development projects.",
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <SiteHeader />
      <PageHero
        label="Case studies"
        title="See how business problems become working website solutions."
        copy="Each case study explains the client industry, challenge, solution, implemented features, benefits, and screenshot placeholders."
      />

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Project outcomes"
            title="Practical website transformations for real business needs."
          />
          <div className="mt-10 space-y-10">
            {caseStudies.map((study) => (
              <article key={study.slug} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className={`rounded-lg bg-gradient-to-br ${study.accent} p-5 text-white`}>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/75">
                      {study.clientIndustry}
                    </p>
                    <h2 className="mt-4 text-3xl font-bold">{study.title}</h2>
                    <div className="mt-8 grid gap-3">
                      {study.screenshots.map((screenshot) => (
                        <div key={screenshot} className="rounded-md bg-white/15 p-4">
                          <p className="text-sm font-semibold">{screenshot}</p>
                          <span className="mt-3 block h-16 rounded bg-white/20" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-lg bg-rose-50 p-5">
                        <h3 className="font-bold text-rose-800">Problem</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-700">{study.problem}</p>
                      </div>
                      <div className="rounded-lg bg-emerald-50 p-5">
                        <h3 className="font-bold text-emerald-800">Solution</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-700">{study.solution}</p>
                      </div>
                    </div>
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div>
                        <h3 className="font-bold text-[#071225]">Features implemented</h3>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {study.featuresImplemented.map((feature) => (
                            <li key={feature} className="flex gap-2">
                              <span className="mt-1.5 size-2 rounded-full bg-violet-600" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#071225]">Business benefits</h3>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {study.businessBenefits.map((benefit) => (
                            <li key={benefit} className="flex gap-2">
                              <span className="mt-1.5 size-2 rounded-full bg-violet-600" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <Link
                      href="/contact"
                      className="mt-7 inline-flex rounded-md bg-violet-700 px-5 py-3 font-semibold text-white transition hover:bg-[#071225]"
                    >
                      Discuss My Website
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
      <StickyActions />
    </main>
  );
}
