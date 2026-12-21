"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { Terminal } from "@/components/Terminal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

const ease = [0.25, 0.1, 0.25, 1] as const;
const dotColor = { open: "bg-teal", limited: "bg-amber", closed: "bg-mute" } as const;

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease },
});

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_60%_100%_at_70%_0%,rgba(139,92,255,0.14),transparent)]"
      />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          {site.availability.show && (
            <motion.p
              {...fade(0)}
              data-hero
              className="inline-flex max-w-xl items-start gap-2.5 rounded-2xl border border-line px-4 py-2 text-sm leading-snug text-bone/90"
            >
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dotColor[site.availability.status]}`} aria-hidden="true" />
              {site.availability.label}
            </motion.p>
          )}

          <motion.h1
            {...fade(0.05)}
            data-hero
            id="hero-title"
            className="display mt-6 text-[clamp(2.5rem,6vw,4.75rem)]"
          >
            Engineering ideas
            <br />
            into <span className="text-violet-soft">reality.</span>
          </motion.h1>

          <motion.p {...fade(0.12)} data-hero className="mt-6 max-w-lg text-lg leading-relaxed text-bone/85 md:text-xl">
            I build software, solve problems and explore the possibilities of technology.
          </motion.p>
          <motion.p {...fade(0.18)} data-hero className="mt-4 max-w-lg leading-relaxed text-mute">
            I&apos;m {site.name}, a software engineering student, developer and founder of KOVA Technologies, focused on
            backend systems, databases and practical AI.
          </motion.p>

          <motion.div {...fade(0.24)} data-hero className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-violet px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-violet-soft hover:text-ink"
            >
              View projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-md border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-mute"
            >
              Let&apos;s work together
            </Link>
            {site.cv && (
              <a
                href={site.cv}
                download
                className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-mute"
              >
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            )}
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="grid h-11 w-11 place-items-center rounded-md border border-line text-mute transition-colors hover:border-mute hover:text-bone"
            >
              <GithubIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="grid h-11 w-11 place-items-center rounded-md border border-line text-mute transition-colors hover:border-mute hover:text-bone"
            >
              <LinkedinIcon className="h-[18px] w-[18px]" />
            </a>
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} data-hero className="min-w-0 lg:col-span-5">
          <Terminal start />
        </motion.div>
      </div>
    </section>
  );
}
