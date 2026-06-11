import Image from "next/image";
import Link from "next/link";
import { requestSimilarWebsiteUrl, type Project } from "./data/projects";

export function SectionHeader({
  label,
  title,
  copy,
}: {
  label: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700">{label}</p>
      <h2 className="mt-3 text-3xl font-bold text-[#071225] sm:text-4xl">{title}</h2>
      {copy ? <p className="mt-4 text-lg leading-8 text-slate-600">{copy}</p> : null}
    </div>
  );
}

export function ProjectMockup({ project, large = false }: { project: Project; large?: boolean }) {
  if (project.screenshot) {
    return (
      <div
        className={`relative overflow-hidden rounded-lg bg-slate-200 shadow-xl shadow-slate-950/20 ${
          large ? "min-h-72" : "min-h-52"
        }`}
      >
        <Image
          src={project.screenshot}
          alt={`${project.clientName} website screenshot`}
          fill
          sizes={large ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-lg bg-gradient-to-br ${project.accent} p-4 text-white shadow-xl shadow-slate-950/20 ${
        large ? "min-h-72" : "min-h-52"
      }`}
      aria-label={`${project.clientName} website screenshot placeholder`}
    >
      <div className="rounded-md bg-white/95 p-3 text-[#071225]">
        <div className="mb-3 flex gap-1.5">
          <span className="size-2 rounded-full bg-rose-400" />
          <span className="size-2 rounded-full bg-amber-400" />
          <span className="size-2 rounded-full bg-emerald-400" />
        </div>
        <div className="rounded-md bg-slate-100 p-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
            {project.industry}
          </p>
          <p className="mt-2 text-xl font-black">{project.projectTitle}</p>
          <div className="mt-4 grid gap-2">
            <span className="h-3 rounded-full bg-violet-200" />
            <span className="h-3 w-3/4 rounded-full bg-slate-300" />
            <span className="h-3 w-1/2 rounded-full bg-slate-300" />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            <span className="h-16 rounded bg-white" />
            <span className="h-16 rounded bg-white" />
            <span className="h-16 rounded bg-white" />
          </div>
        </div>
      </div>
      {project.screenshot ? (
        <p className="mt-3 text-xs text-white/80">Screenshot source: {project.screenshot}</p>
      ) : null}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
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
        <h3 className="mt-4 text-xl font-bold text-[#071225]">{project.projectTitle}</h3>
        <p className="mt-1 text-sm font-semibold text-violet-700">{project.clientName}</p>
        <p className="mt-3 text-sm leading-6 text-slate-600">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/portfolio"
            className="inline-flex rounded-md bg-[#071225] px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            View Project
          </Link>
          <a
            href={requestSimilarWebsiteUrl}
            className="inline-flex rounded-md border border-violet-200 px-4 py-2 text-sm font-semibold text-violet-800 transition hover:bg-violet-700 hover:text-white"
          >
            Request Similar Website
          </a>
        </div>
      </div>
    </article>
  );
}

export function FreeConsultationBanner() {
  return (
    <section className="bg-violet-700 px-5 py-5 text-white lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold">Free Consultation: Get expert guidance before you start your website.</p>
        <Link href="/contact" className="rounded-md bg-white px-5 py-2 text-sm font-bold text-violet-800">
          Book Now
        </Link>
      </div>
    </section>
  );
}

export function StickyActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <Link
        href="/contact"
        className="rounded-full bg-violet-700 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-violet-950/30 transition hover:bg-violet-600"
      >
        Get a Quote
      </Link>
      <a
        href="https://wa.me/2348130095159"
        aria-label="Chat with Network Digital Solutions on WhatsApp"
        className="grid size-14 place-items-center self-end rounded-full bg-emerald-500 text-lg font-bold text-white shadow-xl shadow-emerald-950/30 transition hover:scale-105 hover:bg-emerald-600"
      >
        WA
      </a>
    </div>
  );
}
