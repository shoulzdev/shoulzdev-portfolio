import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./ui/icons";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="px-5 md:px-8"><div className="mx-auto flex max-w-[1280px] flex-col gap-4 py-8 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex items-center gap-5">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-bone"
            aria-label="GitHub (opens in a new tab)"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-bone"
            aria-label="LinkedIn (opens in a new tab)"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </div>
      </div></div>
    </footer>
  );
}
