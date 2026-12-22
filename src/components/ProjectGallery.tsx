"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { ResolvedShot } from "@/lib/screenshots";

/** Tabbed product-screen viewer shown on a case study when real screenshots exist. */
export function ProjectGallery({ shots, title }: { shots: ResolvedShot[]; title: string }) {
  const [i, setI] = useState(0);
  const uid = useId();
  const shot = shots[i];

  const onKey = (e: React.KeyboardEvent, idx: number) => {
    const n = shots.length;
    let to = -1;
    if (e.key === "ArrowRight") to = (idx + 1) % n;
    if (e.key === "ArrowLeft") to = (idx - 1 + n) % n;
    if (to >= 0) {
      e.preventDefault();
      setI(to);
      document.getElementById(`${uid}-tab-${to}`)?.focus();
    }
  };

  return (
    <figure aria-label={`${title} product screens`}>
      {shots.length > 1 && (
        <div role="tablist" aria-label="Product screens" className="mb-4 flex flex-wrap gap-2">
          {shots.map((s, idx) => (
            <button
              key={s.src}
              id={`${uid}-tab-${idx}`}
              role="tab"
              type="button"
              aria-selected={idx === i}
              aria-controls={`${uid}-panel`}
              tabIndex={idx === i ? 0 : -1}
              onClick={() => setI(idx)}
              onKeyDown={(e) => onKey(e, idx)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                idx === i ? "border-bone bg-bone text-ink" : "border-line text-mute hover:border-mute hover:text-bone"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      <div
        id={`${uid}-panel`}
        role="tabpanel"
        aria-labelledby={shots.length > 1 ? `${uid}-tab-${i}` : undefined}
        className="overflow-hidden rounded-2xl border border-line bg-graphite"
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <div className="relative aspect-[16/10] w-full">
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            fill
            priority={i === 0}
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-mute">{shot.caption}</figcaption>
    </figure>
  );
}