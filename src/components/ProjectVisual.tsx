import Image from "next/image";
import type { Project } from "@/data/projects";
import type { ResolvedShot } from "@/lib/screenshots";

/**
 * Shows the project's real screenshot when one is supplied; otherwise an abstract
 * workspace schematic, labelled as such so it is never mistaken for the product UI.
 */
export function ProjectVisual({
  project,
  shot,
  priority = false,
}: {
  project: Project;
  shot?: ResolvedShot;
  priority?: boolean;
}) {
  if (shot) {
    return (
      <div className="relative h-full w-full">
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className="group/visual relative h-full w-full overflow-hidden bg-ink">
      
      <svg
        viewBox="0 0 640 400"
        className="relative h-full w-full"
        role="img"
        aria-label={`Abstract interface schematic for ${project.title} (not a screenshot)`}
        preserveAspectRatio="xMidYMid meet"
      >
        <g fill="none" stroke="#2b2b33" strokeWidth="1">
          <rect x="40" y="40" width="560" height="320" />
          <line x1="40" y1="72" x2="600" y2="72" />
          <line x1="150" y1="72" x2="150" y2="360" />
          <line x1="430" y1="72" x2="430" y2="360" />
        </g>
        <g fill="#2b2b33">
          <circle cx="58" cy="56" r="4" />
          <circle cx="74" cy="56" r="4" />
          <circle cx="90" cy="56" r="4" fill="#8b5cff" />
        </g>
        {/* sidebar */}
        <g fill="#2b2b33">
          {[96, 124, 152, 180, 208].map((y, i) => (
            <rect key={y} x="60" y={y} width={i === 1 ? 70 : 54 + (i % 3) * 8} height="8" />
          ))}
        </g>
        <rect x="60" y="120" width="70" height="16" fill="#8b5cff" opacity="0.25" className="transition-opacity duration-500 group-hover/visual:opacity-70" />
        {/* document */}
        <g fill="#3a3a44">
          <rect x="176" y="100" width="150" height="12" fill="#ecebe6" opacity="0.7" />
          {[132, 152, 172, 192, 212, 232].map((y, i) => (
            <rect key={y} x="176" y={y} width={230 - ((i * 37) % 70)} height="7" />
          ))}
          <rect x="176" y="262" width="110" height="7" />
        </g>
        {/* AI panel */}
        <g>
          <rect x="450" y="96" width="130" height="46" fill="none" stroke="#8b5cff" strokeDasharray="4 3" className="transition-all duration-500 group-hover/visual:stroke-[#b9a0ff]" />
          <rect x="462" y="108" width="80" height="6" fill="#8b5cff" opacity="0.8" />
          <rect x="462" y="122" width="56" height="6" fill="#8b5cff" opacity="0.4" />
          <rect x="450" y="160" width="130" height="62" fill="none" stroke="#2b2b33" />
          <rect x="462" y="172" width="100" height="6" fill="#3a3a44" />
          <rect x="462" y="186" width="84" height="6" fill="#3a3a44" />
          <rect x="462" y="200" width="92" height="6" fill="#3a3a44" />
          <rect x="450" y="318" width="130" height="28" fill="none" stroke="#2b2b33" />
          <rect x="460" y="329" width="64" height="6" fill="#3a3a44" />
          <rect x="556" y="324" width="16" height="16" fill="#8b5cff" />
        </g>
        {/* annotations */}
        <g fontFamily="monospace" fontSize="9" fill="#8f8f9b">
          <text x="60" y="84">NAV</text>
          <text x="176" y="84">WORKSPACE</text>
          <text x="450" y="84">ASSISTANT</text>
        </g>
      </svg>
      <span className="absolute bottom-3 left-3 rounded bg-ink/80 px-2 py-1 text-xs text-mute">
        Illustration, not a screenshot
      </span>
    </div>
  );
}
