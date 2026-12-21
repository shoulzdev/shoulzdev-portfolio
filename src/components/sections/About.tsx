import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const interests = [
  "Software engineering",
  "Backend development",
  "Database engineering",
  "Software architecture",
  "Artificial intelligence",
  "Entrepreneurship",
];

const learning = ["C and low-level programming", "Operating systems", "Software architecture", "Applied AI"];

const facts = [
  ["Name", site.name],
  ["Alias", site.brand],
  ["Education", "Software Engineering, Caleb University"],
  ["Founder of", "KOVA Technologies"],
  ["Main stack", "Python, JavaScript, TypeScript, Node.js"],
];

const timeline = [
  { label: "Builder", text: "Building software with Python, JavaScript, TypeScript and Node.js." },
  { label: "Student", text: "Studying software engineering at Caleb University." },
  { label: "Founder", text: "Founder of KOVA Technologies; developing Kovalent." },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading id="about-title" eyebrow="About" title="Building practical technology, and understanding how it works." />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal className="space-y-5 text-lg leading-relaxed text-bone/80">
              <p>
                I&apos;m {site.name}, a software engineering student and developer interested in building practical
                technology solutions.
              </p>
              <p>
                I enjoy understanding how systems work, solving engineering problems, and turning ideas into functional
                software.
              </p>
              <p>
                Beyond software development, I&apos;m interested in entrepreneurship, technology business, leadership and
                continuous personal development.
              </p>
              <p>
                I&apos;m constantly learning, experimenting and working towards becoming a stronger software engineer.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <Reveal>
                <h3 className="text-sm font-semibold text-bone">Engineering interests</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {interests.map((x) => (
                    <li key={x} className="py-3 text-bone/85">
                      {x}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.05}>
                <h3 className="text-sm font-semibold text-bone">Currently learning</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {learning.map((x) => (
                    <li key={x} className="flex items-center gap-3 py-3 text-bone/85">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
                      {x}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>

          <Reveal className="lg:col-span-5">
            <dl className="divide-y divide-line rounded-xl border border-line bg-graphite px-6">
              {facts.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-sm text-mute">{k}</dt>
                  <dd className="text-sm text-bone sm:text-right">{v}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-10 text-sm font-semibold text-bone">Professional timeline</h3>
            <ol className="mt-5 space-y-6 border-l border-line pl-6">
              {timeline.map((t) => (
                <li key={t.label} className="relative">
                  <span className="absolute -left-[1.78rem] top-2 h-2 w-2 rounded-full bg-violet" aria-hidden="true" />
                  <p className="font-medium">{t.label}</p>
                  <p className="text-sm text-mute">{t.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
