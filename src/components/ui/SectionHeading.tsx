import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  id?: string;
  className?: string;
}

/** Clean section opener: small eyebrow, headline, optional intro line. */
export function SectionHeading({ eyebrow, title, intro, id, className = "" }: Props) {
  return (
    <header className={`mb-12 md:mb-16 ${className}`}>
      <Reveal>
        <p className="text-sm font-medium text-violet-soft">{eyebrow}</p>
        <h2 id={id} className="display mt-3 max-w-3xl text-[clamp(2rem,4.6vw,3.5rem)] text-bone">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-xl text-lg text-mute">{intro}</p>}
      </Reveal>
    </header>
  );
}
