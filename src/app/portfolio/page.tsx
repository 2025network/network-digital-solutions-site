import { portfolioCategories, projects, requestSimilarWebsiteUrl } from "../data/projects";
import { ProjectMockup, SectionHeader, StickyActions } from "../marketing-components";
import { PageHero, SiteFooter, SiteHeader } from "../site-shell";

export const metadata = {
  title: "Portfolio",
  description:
    "Explore travel, hospital, school, church, real estate, corporate, and e-commerce website portfolio examples by Network Digital Solutions.",
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <SiteHeader />
      <PageHero
        label="Portfolio"
        title="Client websites and project examples built for growth."
        copy="See website projects and placeholders for the kinds of professional platforms we build for businesses, churches, schools, hospitals, travel agencies, and online stores."
      />

      <section className="bg-slate-50 px-5 py-12 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3">
          {portfolioCategories.map((category) => (
            <a
              key={category}
              href={`#${category.toLowerCase().replaceAll(" ", "-")}`}
              className="rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-violet-800 transition hover:bg-violet-700 hover:text-white"
            >
              {category}
            </a>
          ))}
        </div>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Client Website Showcase"
            title="Browse completed works and project examples."
            copy="Every card comes from the reusable project data file, so new client websites can be posted quickly with screenshots and live links."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.slug}
                id={project.category.toLowerCase().replaceAll(" ", "-")}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
              >
                <ProjectMockup project={project} />
                <div className="p-6">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-md bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
                      {project.industry}
                    </span>
                    <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                      {project.category}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-[#071225]">{project.projectTitle}</h2>
                  <p className="mt-1 text-sm font-semibold text-violet-700">{project.clientName}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    {project.liveWebsiteUrl ? (
                      <a
                        href={project.liveWebsiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-md bg-[#071225] px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-violet-700"
                      >
                        View Website
                      </a>
                    ) : (
                      <span className="rounded-md bg-slate-200 px-4 py-2 text-center text-sm font-semibold text-slate-500">
                        View Website
                      </span>
                    )}
                    <a
                      href={requestSimilarWebsiteUrl}
                      className="rounded-md bg-violet-700 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#071225]"
                    >
                      Request Similar Website
                    </a>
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
