"use client";

import { useId, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { experience, experienceKinds, type ExperienceKind } from "@/data/experience";

export function Experience() {
  const [kind, setKind] = useState<ExperienceKind>("experience");
  const uid = useId();
  const items = experience.filter((e) => e.kind === kind);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = experienceKinds.length;
    let to = -1;
    if (e.key === "ArrowRight") to = (i + 1) % n;
    if (e.key === "ArrowLeft") to = (i - 1 + n) % n;
    if (to >= 0) {
      e.preventDefault();
      setKind(experienceKinds[to].id);
      document.getElementById(`${uid}-tab-${experienceKinds[to].id}`)?.focus();
    }
  };

  return (
    <section id="experience" aria-labelledby="experience-title" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title="Experience and learning."
          intro="Add internships, training, certifications and education here as they happen. Nothing is claimed until it's real."
        />

        <Reveal>
          <div role="tablist" aria-label="Experience categories" className="-mx-5 flex gap-1 overflow-x-auto border-b border-line px-5 md:mx-0 md:px-0">
            {experienceKinds.map((k, i) => {
              const active = k.id === kind;
              return (
                <button
                  key={k.id}
                  id={`${uid}-tab-${k.id}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls={`${uid}-panel`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setKind(k.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                    active ? "border-violet text-bone" : "border-transparent text-mute hover:text-bone"
                  }`}
                >
                  {k.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${kind}`} className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((e) => (
            <div
              key={e.title}
              className={`rounded-xl p-6 ${e.placeholder ? "border border-dashed border-line" : "border border-line bg-graphite"}`}
            >
              <div className="flex items-center justify-between gap-3 text-sm text-mute">
                <span>{e.org ?? (e.placeholder ? "Your details here" : "")}</span>
                {e.placeholder ? (
                  <span className="rounded-full border border-line px-2.5 py-0.5 text-xs">Placeholder</span>
                ) : (
                  e.period && <span>{e.period}</span>
                )}
              </div>
              <h3 className={`mt-2 text-xl font-semibold tracking-tight ${e.placeholder ? "text-bone/70" : ""}`}>{e.title}</h3>
              {e.text && <p className="mt-2 text-mute">{e.text}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
