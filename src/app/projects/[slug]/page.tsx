import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectVisual } from "@/components/ProjectVisual";
import { resolveScreenshots } from "@/lib/screenshots";
import { getProject, publishedProjects } from "@/data/projects";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title}: case study`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title}: case study`, description: p.summary, type: "article" },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const shots = resolveScreenshots(project);
  const idx = publishedProjects.findIndex((p) => p.slug === slug);
  const next = publishedProjects[idx + 1];

  return (
    <article className="px-5 pb-24 pt-28 md:px-8 md:pt-32">
      <div className="mx-auto max-w-[1280px]">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-bone">
          <ArrowLeft size={14} /> All projects
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-medium text-violet-soft">Case study · {project.category}</p>
          <h1 className="display mt-3 text-[clamp(2.8rem,7vw,5.5rem)]">{project.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-bone/80 md:text-xl">{project.summary}</p>
        </header>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line text-sm md:grid-cols-4">
          {[
            ["Organisation", project.organisation ?? "n/a"],
            ["Role", project.role ?? "n/a"],
            ["Status", project.statusLabel ?? "In development"],
            ["Stack", project.stack.length ? project.stack.join(", ") : "To be confirmed"],
          ].map(([k, v]) => (
            <div key={k} className="bg-ink p-5">
              <dt className="text-mute">{k}</dt>
              <dd className="mt-1 font-medium text-bone">{v}</dd>
            </div>
          ))}
        </dl>

        {shots.length ? (
          <div className="mt-10">
            <ProjectGallery shots={shots} title={project.title} />
          </div>
        ) : (
          <div className="mt-6 aspect-[8/5] max-h-[34rem] w-full overflow-hidden rounded-2xl border border-line md:aspect-[2/1]">
            <ProjectVisual project={project} priority />
          </div>
        )}

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <nav aria-label="Case study sections" className="hidden lg:col-span-3 lg:block">
            <ul className="sticky top-28 space-y-3 border-l border-line pl-5 text-sm">
              {project.sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#s-${i}`} className="text-mute transition-colors hover:text-bone">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-12 lg:col-span-8 lg:col-start-5">
            {project.sections.map((s, i) => (
              <section key={s.title} id={`s-${i}`} className="scroll-mt-28">
                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h2>
                {s.body.length || s.items?.length ? (
                  <div className="mt-4 space-y-4 text-lg leading-relaxed text-bone/80">
                    {s.body.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                    {s.items?.length ? (
                      <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                        {s.items.map((it) => (
                          <li key={it} className="flex items-start gap-3 text-base">
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" aria-hidden="true" />
                            {it}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : (
                  <p className="mt-4 rounded-lg border border-dashed border-line p-5 text-sm text-mute">
                    Details coming soon. This section will be written once the information is verified and cleared for
                    public sharing; no confidential implementation details are published here.
                  </p>
                )}
              </section>
            ))}

            {project.links?.length ? (
              <div className="flex flex-wrap gap-3">
                {project.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-sm font-medium hover:border-mute"
                  >
                    {l.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          {next ? (
            <Link href={`/projects/${next.slug}`} className="text-2xl font-semibold hover:text-violet-soft">
              Next: {next.title} →
            </Link>
          ) : (
            <p className="text-sm text-mute">More case studies will be added as projects are completed.</p>
          )}
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-md bg-violet px-5 py-3 text-sm font-medium text-white hover:bg-violet-soft hover:text-ink"
          >
            Discuss a project <ArrowUpRight size={16} />
          </Link>
        </footer>
      </div>
    </article>
  );
}
