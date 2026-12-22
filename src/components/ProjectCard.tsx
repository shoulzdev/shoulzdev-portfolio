import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";
import type { ResolvedShot } from "@/lib/screenshots";

/** Reusable project presentation. Only published projects render; placeholders are listed by the section. */
export function ProjectCard({
  project,
  shots = [],
  featured = false,
}: {
  project: Project;
  shots?: ResolvedShot[];
  index?: number;
  featured?: boolean;
}) {
  return (
    <article
      className={`group relative grid overflow-hidden rounded-2xl border border-line bg-graphite transition-colors hover:border-mute/60 ${
        featured ? "lg:grid-cols-12" : ""
      }`}
    >
      <div className={`relative aspect-[8/5] overflow-hidden ${featured ? "lg:col-span-7 lg:aspect-auto lg:min-h-[26rem]" : ""}`}>
        <ProjectVisual project={project} shot={shots[0]} priority={featured} />
      </div>
      <div className={`flex flex-col justify-between gap-10 p-6 md:p-10 ${featured ? "lg:col-span-5" : ""}`}>
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className="text-violet-soft">{project.category}</span>
            <span className="flex items-center gap-2 text-mute">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" /> {project.statusLabel ?? "In development"}
            </span>
          </div>
          <h3 className="display mt-4 text-[clamp(2.2rem,4.4vw,3.5rem)]">{project.title}</h3>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-bone/80">{project.summary}</p>
        </div>

        <div>
          <dl className="mb-7 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
            {project.organisation && (
              <div>
                <dt className="text-mute">Organisation</dt>
                <dd className="mt-0.5">{project.organisation}</dd>
              </div>
            )}
            {project.role && (
              <div>
                <dt className="text-mute">Role</dt>
                <dd className="mt-0.5">{project.role}</dd>
              </div>
            )}
            <div className="col-span-2">
              <dt className="text-mute">Stack</dt>
              <dd className="mt-0.5">{project.stack.length ? project.stack.join(", ") : "To be confirmed"}</dd>
            </div>
          </dl>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 rounded-md bg-bone px-5 py-3 text-sm font-medium text-ink transition-colors after:absolute after:inset-0 hover:bg-violet-soft"
          >
            Read case study <span className="sr-only">for {project.title}</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
