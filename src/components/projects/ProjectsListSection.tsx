import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import {
  projectsData,
  projectStatusOrder,
  type ProjectDetail,
  type ProjectStatus,
} from "@/data/projects";

const statusMeta: Record<
  ProjectStatus,
  { id: string; heading: string; blurb: string; badge: string; dot: string }
> = {
  Ongoing: {
    id: "ongoing",
    heading: "Ongoing Projects",
    blurb:
      "Happening now: projects we are delivering or actively preparing with communities and partners.",
    badge: "bg-[#1B5E20] text-white",
    dot: "bg-[#4CAF50]",
  },
  Upcoming: {
    id: "upcoming",
    heading: "Upcoming Projects",
    blurb:
      "In the pipeline: projects being designed, resourced and scheduled for launch.",
    badge: "bg-[#F9A825] text-[#252A34]",
    dot: "bg-[#F9A825]",
  },
  Completed: {
    id: "completed",
    heading: "Completed Projects",
    blurb:
      "Delivered: performances and programmes we have already staged with communities.",
    badge: "bg-[#252A34] text-white",
    dot: "bg-zinc-400",
  },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const meta = statusMeta[status];
  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-bold px-3 py-1.5 uppercase tracking-widest ${meta.badge}`}
    >
      <span className="relative flex h-2 w-2">
        {status === "Ongoing" && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            status === "Ongoing" ? "bg-white" : "bg-current"
          }`}
        />
      </span>
      {status}
    </span>
  );
}

function ProjectRow({
  project,
  reverse,
}: {
  project: ProjectDetail;
  reverse: boolean;
}) {
  const image = project.cardImage ?? project.heroImage;
  const contain = project.cardImageFit === "contain";

  return (
    <div
      className={`flex flex-col lg:flex-row gap-10 items-stretch ${
        reverse ? "lg:flex-row-reverse" : ""
      }`}
    >
      <div
        className={`w-full lg:w-1/2 relative flex items-center justify-center group overflow-hidden ${
          project.cardAspect === "wide" ? "aspect-16/10" : "aspect-square"
        } ${contain ? "bg-[#120609]" : "bg-[#f8fafa]"}`}
      >
        <Image
          src={image}
          alt={project.title}
          fill
          className={`transition-transform duration-500 ${
            contain
              ? "object-contain p-6 lg:p-10 group-hover:scale-[1.02]"
              : "object-cover object-top group-hover:scale-105"
          }`}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute top-5 left-5 z-10">
          <StatusBadge status={project.status} />
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <span className="text-[#1B5E20] text-[12px] font-bold uppercase tracking-widest mb-3">
          {project.category}
        </span>
        <h3
          className="text-[28px] md:text-[32px] font-medium text-[#252A34] leading-tight mb-2"
          style={{ fontFamily: "var(--font-playfair-display), serif" }}
        >
          {project.title}
        </h3>
        <p className="text-zinc-400 text-[14px] font-medium italic mb-5">
          {project.subtitle}
        </p>
        <div className="flex flex-wrap items-center gap-5 mb-6 text-[13px] text-zinc-500">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-[#1B5E20] shrink-0" />
            {project.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-[#1B5E20] shrink-0" />
            {project.duration}
          </span>
        </div>
        <p className="text-zinc-500 leading-relaxed text-[14px] mb-8">
          {project.description}
        </p>
        <div className="mb-8">
          <p className="text-[#252A34] text-[13px] font-bold uppercase tracking-wider mb-4">
            Key Highlights
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="flex items-center gap-2 text-zinc-600 text-[14px]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#1B5E20] shrink-0"></span>
                {h}
              </li>
            ))}
          </ul>
        </div>
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-[#252A34] hover:text-[#1B5E20] font-bold text-[13px] uppercase tracking-wider transition-colors group/link"
        >
          {project.status === "Completed"
            ? "Read Full Case Study"
            : "Explore the Project"}
          <ArrowRight
            size={16}
            strokeWidth={2.5}
            className="group-hover/link:translate-x-1 transition-transform"
          />
        </Link>
      </div>
    </div>
  );
}

export function ProjectsListSection() {
  const groups = projectStatusOrder
    .map((status) => ({
      status,
      projects: projectsData.filter((p) => p.status === status),
    }))
    .filter((group) => group.projects.length > 0);

  return (
    <section className="py-24 px-6 bg-white w-full">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex items-center gap-4 mb-5">
            <div className="h-[2px] w-[30px] bg-zinc-300"></div>
            <span className="text-[#1B5E20] text-[13px] font-bold uppercase tracking-wider">
              Our Work
            </span>
            <div className="h-[2px] w-[30px] bg-zinc-300"></div>
          </div>
          <h2
            className="text-[38px] md:text-[44px] leading-[1.2] text-[#252A34] font-medium"
            style={{ fontFamily: "var(--font-playfair-display), serif" }}
          >
            Projects Making Real Impact
          </h2>
          <p className="text-zinc-500 text-[15px] mt-4 max-w-2xl leading-relaxed">
            Each project is rooted in participatory theatre methodology,
            designed to spark genuine dialogue and drive measurable community
            action. See what we are working on now, what is coming next, and
            what we have delivered.
          </p>
        </div>

        <nav
          aria-label="Project categories"
          className="mb-20 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {groups.map(({ status, projects }) => {
            const meta = statusMeta[status];
            return (
              <a
                key={status}
                href={`#${meta.id}`}
                className="group flex items-center justify-between gap-4 border border-zinc-200 px-6 py-5 hover:border-[#1B5E20] hover:shadow-md transition-all"
              >
                <span className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
                  <span className="text-[#252A34] font-bold text-[14px] uppercase tracking-wider">
                    {status}
                  </span>
                </span>
                <span className="flex items-center gap-2 text-zinc-400 text-[13px] group-hover:text-[#1B5E20]">
                  {projects.length}{" "}
                  {projects.length === 1 ? "project" : "projects"}
                  <ArrowRight
                    size={14}
                    className="rotate-90 group-hover:translate-y-0.5 transition-transform"
                  />
                </span>
              </a>
            );
          })}
        </nav>

        <div className="flex flex-col gap-28">
          {groups.map(({ status, projects }) => {
            const meta = statusMeta[status];
            return (
              <div key={status} id={meta.id} className="scroll-mt-28">
                <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-zinc-100 pb-6">
                  <div>
                    <div className="mb-3">
                      <StatusBadge status={status} />
                    </div>
                    <h3
                      className="text-[30px] md:text-[34px] text-[#252A34] font-medium"
                      style={{
                        fontFamily: "var(--font-playfair-display), serif",
                      }}
                    >
                      {meta.heading}
                    </h3>
                  </div>
                  <p className="text-zinc-500 text-[14px] max-w-md leading-relaxed">
                    {meta.blurb}
                  </p>
                </div>
                <div className="flex flex-col gap-16">
                  {projects.map((project, index) => (
                    <ProjectRow
                      key={project.slug}
                      project={project}
                      reverse={index % 2 !== 0}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
