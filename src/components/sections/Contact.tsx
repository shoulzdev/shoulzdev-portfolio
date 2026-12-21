import { FileText, Mail } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { site } from "@/data/site";

const invitations = [
  "Software development opportunities",
  "Freelance projects",
  "Technical collaborations",
  "Professional networking",
];

const linkCls =
  "group flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:text-violet-soft";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-line bg-graphite px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <p className="text-sm font-medium text-violet-soft">Contact</p>
          <h2 id="contact-title" className="display mt-3 max-w-3xl text-[clamp(2.2rem,5.4vw,4.25rem)]">
            Have an idea? Let&apos;s build something meaningful.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-mute">
            I&apos;m open to software development opportunities, freelance projects, technical collaborations and
            professional networking.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold">I&apos;m open to</p>
            <ul className="mt-4 space-y-2.5">
              {invitations.map((x) => (
                <li key={x} className="flex items-center gap-3 text-bone/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>

            <ul className="mt-10 border-t border-line">
              {site.cv && (
                <li>
                  <a href={site.cv} download className={linkCls}>
                    <span className="flex items-center gap-3">
                      <FileText size={18} className="text-mute" /> Download CV (PDF)
                    </span>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              )}
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className={linkCls}>
                    <span className="flex items-center gap-3">
                      <Mail size={18} className="text-mute" />
                      <span className="break-all">{site.email}</span>
                    </span>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              )}
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  <span className="flex items-center gap-3">
                    <LinkedinIcon className="h-[18px] w-[18px] text-mute" /> LinkedIn
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  <span className="flex items-center gap-3">
                    <GithubIcon className="h-[18px] w-[18px] text-mute" /> GitHub
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-ink p-6 md:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
