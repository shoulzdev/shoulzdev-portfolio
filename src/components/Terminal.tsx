"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
import { skillGroups, skillStates } from "@/data/skills";
import { publishedProjects } from "@/data/projects";

type Line = { id: number; cmd: string; out: ReactNode };

const dot = { using: "bg-violet", learning: "bg-amber", exploring: "bg-teal" } as const;

const A = ({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) =>
  external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-violet-soft underline underline-offset-4 hover:text-white">
      {children}
    </a>
  ) : (
    <Link href={href} className="text-violet-soft underline underline-offset-4 hover:text-white">
      {children}
    </Link>
  );

const commands: Record<string, () => ReactNode> = {
  help: () => (
    <ul className="space-y-0.5">
      {[
        ["whoami", "who I am"],
        ["stack", "technologies, by status"],
        ["projects", "what I'm building"],
        ["kova", "about KOVA Technologies"],
        ["links", "GitHub and LinkedIn"],
        ["contact", "start a conversation"],
        ["clear", "clear the screen"],
      ].map(([c, d]) => (
        <li key={c}>
          <span className="inline-block w-24 text-violet-soft">{c}</span>
          <span className="text-mute">{d}</span>
        </li>
      ))}
    </ul>
  ),
  whoami: () => (
    <div className="space-y-1">
      <p>
        <span className="text-mute">name </span>
        {site.name}
      </p>
      <p>
        <span className="text-mute">alias </span>
        {site.brand}
      </p>
      <p>
        <span className="text-mute">role </span>
        Software engineering student · developer
      </p>
      <p>
        <span className="text-mute">school </span>
        Caleb University
      </p>
      <p>
        <span className="text-mute">founder </span>
        KOVA Technologies
      </p>
      <p>
        <span className="text-mute">focus </span>
        backend, databases, architecture, AI
      </p>
    </div>
  ),
  stack: () => (
    <div className="space-y-2">
      {skillGroups.map((g) => (
        <div key={g.id}>
          <p className="text-mute">{g.label.toLowerCase()}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-0.5">
            {g.skills.map((s) => (
              <span key={s.name} className="inline-flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${dot[s.state]}`} aria-hidden="true" />
                {s.name}
                <span className="sr-only"> ({skillStates[s.state].label})</span>
              </span>
            ))}
          </p>
        </div>
      ))}
      <p className="text-mute">
        <span className="text-violet">●</span> using <span className="text-amber">●</span> learning{" "}
        <span className="text-teal">●</span> exploring
      </p>
    </div>
  ),
  projects: () => (
    <ul className="space-y-1">
      {publishedProjects.map((p) => (
        <li key={p.slug}>
          <A href={`/projects/${p.slug}`}>{p.title}</A> <span className="text-mute">: {p.summary}</span>
        </li>
      ))}
      <li className="text-mute">More case studies will be added as they are ready.</li>
    </ul>
  ),
  kova: () => (
    <p>
      KOVA Technologies is the company I founded. Its first product in development is{" "}
      <A href="/projects/kovalent">Kovalent</A>, an AI-powered academic workspace for university students.
    </p>
  ),
  links: () => (
    <ul className="space-y-0.5">
      <li>
        <span className="inline-block w-20 text-mute">github</span>
        <A href={site.github} external>
          github.com/shoulzdev
        </A>
      </li>
      <li>
        <span className="inline-block w-20 text-mute">linkedin</span>
        <A href={site.linkedin} external>
          linkedin.com/in/michael-aderiye
        </A>
      </li>
    </ul>
  ),
  contact: () => (
    <p>
      Open to software development opportunities, freelance projects and collaborations.{" "}
      <a href="/#contact" className="text-violet-soft underline underline-offset-4 hover:text-white">
        Go to the contact section →
      </a>
    </p>
  ),
};

const quick = ["help", "whoami", "stack", "projects", "kova", "links"];

export function Terminal({ start }: { start: boolean }) {
  const reduce = useReducedMotion();
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const history = useRef<string[]>([]);
  const hIndex = useRef(-1);
  const scroller = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const booted = useRef(false);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    history.current.unshift(raw.trim());
    hIndex.current = -1;
    if (cmd === "clear") return setLines([]);
    const fn = commands[cmd];
    const out = fn ? (
      fn()
    ) : (
      <span className="text-amber">
        command not found: {cmd}. Type <span className="text-violet-soft">help</span>.
      </span>
    );
    setLines((l) => [...l, { id: nextId.current++, cmd: raw.trim(), out }]);
  };

  // Auto-run `whoami` once the intro is done
  useEffect(() => {
    if (!start || booted.current) return;
    booted.current = true;
    const word = "whoami";
    if (reduce) {
      run(word);
      return;
    }
    setBusy(true);
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyping(word.slice(0, i));
      if (i === word.length) {
        clearInterval(t);
        setTimeout(() => {
          setTyping("");
          run(word);
          setBusy(false);
        }, 250);
      }
    }, 90);
    return () => {
      clearInterval(t);
      // Allow a clean re-run (React Strict Mode mounts effects twice in development).
      booted.current = false;
      setTyping("");
      setBusy(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, reduce]);

  // Scroll inside the terminal only; never the page.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typing]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      hIndex.current = Math.min(hIndex.current + 1, history.current.length - 1);
      setValue(history.current[hIndex.current] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      hIndex.current = Math.max(hIndex.current - 1, -1);
      setValue(history.current[hIndex.current] ?? "");
    }
  };

  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-line bg-graphite shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="ml-3 font-mono text-xs text-mute">shoulzdev ~ try a command</span>
        </div>

        <div
          ref={scroller}
          role="log"
          aria-live="polite"
          aria-label="Terminal output"
          className="scroll-thin h-[19rem] overflow-y-auto px-4 py-4 font-mono text-[0.8rem] leading-relaxed sm:h-[22rem]"
        >
          <p className="mb-3 text-mute">
            {site.brand} shell v1.0. Type <span className="text-violet-soft">help</span> or tap a command below.
          </p>
          {lines.map((l) => (
            <div key={l.id} className="mb-3">
              <p>
                <span className="text-violet">❯</span> {l.cmd}
              </p>
              <div className="mt-1 pl-4 text-bone/90">{l.out}</div>
            </div>
          ))}
          {typing && (
            <p>
              <span className="text-violet">❯</span> {typing}
              <span className="caret" />
            </p>
          )}
        </div>

        <form
          className="flex items-center gap-2 border-t border-line px-4 py-3 font-mono text-[0.8rem]"
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
            setValue("");
          }}
        >
          <label htmlFor="terminal-input" className="text-violet" aria-label="Command">
            ❯
          </label>
          <input
            id="terminal-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={busy}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="help"
            className="min-w-0 flex-1 bg-transparent text-bone placeholder:text-mute/60 focus:outline-none"
            style={{ fontSize: "16px" }}
          />
        </form>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {quick.map((c) => (
          <button
            key={c}
            type="button"
            disabled={busy}
            onClick={() => run(c)}
            className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-mute transition-colors hover:border-mute hover:text-bone disabled:opacity-40"
          >
            {c}
          </button>
        ))}
        <button
          type="button"
          onClick={() => run("clear")}
          className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-mute transition-colors hover:border-mute hover:text-bone"
        >
          clear
        </button>
      </div>
    </div>
  );
}
