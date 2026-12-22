import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { placeholderProjects, publishedProjects } from "@/data/projects";
import { resolveScreenshots } from "@/lib/screenshots";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title="Selected work, presented as case studies."
        />

        <div className="space-y-6">
          {publishedProjects.map((p, i) => (
            <Reveal key={p.slug}>
              <ProjectCard project={p} shots={resolveScreenshots(p)} index={i + 1} featured />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 rounded-xl border border-dashed border-line p-6 md:p-8">
            <h3 className="font-medium">More projects on the way</h3>
            <p className="mt-1 max-w-xl text-sm text-mute">
              Placeholder: these are areas I&apos;m building towards, not finished work. Each becomes a full case study
              once a real project is ready.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {placeholderProjects.map((p) => (
                <li key={p.slug} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-mute">
                  {p.title}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
