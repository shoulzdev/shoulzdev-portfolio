import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { journey } from "@/data/journey";

const stateLabel = { done: "Completed", current: "In progress", next: "Ahead" } as const;
const stateStyle = {
  done: "border-violet bg-violet",
  current: "border-amber bg-amber",
  next: "border-mute bg-ink",
} as const;

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="border-t border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          id="journey-title"
          eyebrow="Journey"
          title="How I got here, and where I'm heading."
        />

        <ol className="max-w-3xl border-l border-line">
          {journey.map((m) => (
            <li key={m.title} className="relative pb-10 pl-8 last:pb-0 md:pl-10">
              <span
                aria-hidden="true"
                className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border ${stateStyle[m.state]}`}
              />
              <Reveal>
                <p className="text-sm text-mute">
                  {stateLabel[m.state]}
                  {m.phase ? ` · ${m.phase}` : ""}
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">{m.title}</h3>
                <p className="mt-2 max-w-xl text-mute">{m.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
