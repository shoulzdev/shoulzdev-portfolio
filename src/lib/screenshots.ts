import fs from "node:fs";
import path from "node:path";
import type { Project } from "@/data/projects";

export interface ResolvedShot {
  src: string;
  label: string;
  caption: string;
  alt: string;
}

const EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

/**
 * Returns only the screenshots whose image file actually exists in
 * /public/projects/<slug>/. Call from server components (reads the filesystem at build time).
 */
export function resolveScreenshots(project: Project): ResolvedShot[] {
  const dir = path.join(process.cwd(), "public", "projects", project.slug);
  return (project.screenshots ?? []).flatMap((s) => {
    const ext = EXTENSIONS.find((e) => fs.existsSync(path.join(dir, s.file + e)));
    return ext
      ? [{ src: `/projects/${project.slug}/${s.file}${ext}`, label: s.label, caption: s.caption, alt: s.alt }]
      : [];
  });
}