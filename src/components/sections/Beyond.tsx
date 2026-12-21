import { KnightBoard } from "@/components/KnightBoard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const cards = [
  {
    title: "Technology and innovation",
    text: "I keep an eye on new technology and like asking what it makes possible, and who it could help.",
  },
  {
    title: "Entrepreneurship",
    text: "Starting KOVA Technologies showed me that building a product is more than writing code. You also decide what to build, and for whom.",
  },
  {
    title: "Continuous learning",
    text: "I'm still early in my career, so I try to keep learning. Right now that means C and how operating systems work.",
  },
  {
    title: "Personal development",
    text: "I want to improve as a person as well as an engineer: discipline, leadership and how I work with other people.",
  },
];

export function Beyond() {
  return (
    <section id="beyond" aria-labelledby="beyond-title" className="border-y border-line bg-graphite px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          id="beyond-title"
          eyebrow="Beyond the code"
          title="Outside of software."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="grid h-full gap-8 rounded-2xl border border-line bg-ink p-6 md:grid-cols-2 md:p-8">
              <div className="flex flex-col justify-between gap-6">
                <div>
                  <p className="text-sm text-violet-soft">Chess</p>
                  <h3 className="display mt-2 text-3xl md:text-4xl">I play chess.</h3>
                  <p className="mt-4 text-mute">
                    It&apos;s good practice for engineering: look at the options, think about what each move leads to, and don&apos;t rush.
                  </p>
                </div>
                <p className="text-sm text-mute">Try it: click a highlighted square to move the knight.</p>
              </div>
              <KnightBoard />
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.04}>
                <div className="h-full rounded-2xl border border-line bg-ink p-6">
                  <h3 className="font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
