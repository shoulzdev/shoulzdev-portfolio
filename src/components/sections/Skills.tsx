"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { skillGroups, skillStates, type SkillState } from "@/data/skills";

type Filter = "all" | SkillState;

const text: Record<SkillState, string> = {
  using: "text-violet-soft",
  learning: "text-amber",
  exploring: "text-teal",
};

/** Distinct glyph per state so the distinction never relies on colour alone. */
function Glyph({ state }: { state: SkillState }) {
  const c = state === "using" ? "#8b5cff" : state === "learning" ? "#ffb547" : "#4fd1c5";
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      {state === "using" && <circle cx="8" cy="8" r="5.5" fill={c} />}
      {state === "learning" && (
        <>
          <circle cx="8" cy="8" r="5.5" fill="none" stroke={c} strokeWidth="1.5" />
          <path d="M8 2.5a5.5 5.5 0 0 1 0 11Z" fill={c} />
        </>
      )}
      {state === "exploring" && (
        <circle cx="8" cy="8" r="5.5" fill="none" stroke={c} strokeWidth="1.5" strokeDasharray="2.5 2.5" />
      )}
    </svg>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<Filter>("all");
  const count = (s: SkillState) => skillGroups.flatMap((g) => g.skills).filter((x) => x.state === s).length;

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-line bg-graphite px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title="Technologies I use, and what I'm still learning."
          intro="Grouped by how I actually work with each one. No scores, just an honest status."
        />

        <Reveal>
          <div role="group" aria-label="Filter technologies by status" className="mb-10 flex flex-wrap gap-2">
            {(["all", "using", "learning", "exploring"] as Filter[]).map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                    active ? "border-bone bg-bone text-ink" : "border-line text-mute hover:border-mute hover:text-bone"
                  }`}
                >
                  {f !== "all" && <Glyph state={f} />}
                  {f === "all" ? "All" : skillStates[f].label}
                  {f !== "all" && <span className="opacity-60">{count(f)}</span>}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.id} delay={gi * 0.04}>
              <div className="h-full rounded-xl border border-line bg-ink p-6">
                <h3 className="text-sm font-semibold text-mute">{g.label}</h3>
                <ul className="mt-4">
                  {g.skills.map((s) => {
                    const dim = filter !== "all" && filter !== s.state;
                    return (
                      <li
                        key={s.name}
                        className={`flex items-center justify-between gap-4 border-t border-line py-3 transition-opacity duration-200 first:border-t-0 ${
                          dim ? "opacity-25" : ""
                        }`}
                      >
                        <span className="text-lg font-medium">{s.name}</span>
                        <span className={`flex items-center gap-2 text-sm ${text[s.state]}`}>
                          <Glyph state={s.state} />
                          <span>{skillStates[s.state].label}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
