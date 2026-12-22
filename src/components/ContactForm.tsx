"use client";

import { ArrowUpRight, CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { LIMITS, validateContact, type FieldErrors } from "@/lib/contact";
import { site } from "@/data/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const fieldBase =
  "mt-2 w-full rounded-md border bg-graphite px-4 py-3 text-base text-bone placeholder:text-mute/50 transition-colors focus:border-violet focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  // null = still checking. false = server has no mail provider configured.
  const [configured, setConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/contact", { cache: "no-store" })
      .then((r) => r.json())
      .then((j: { configured?: boolean }) => alive && setConfigured(j.configured !== false))
      .catch(() => alive && setConfigured(true)); // unknown: let the submit path report any problem
    return () => {
      alive = false;
    };
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());

    const { errors: ve } = validateContact(payload);
    setErrors(ve ?? {});
    if (ve) {
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus({ kind: "sent" });
        form.reset();
        return;
      }
      const j = (await res.json().catch(() => ({}))) as { error?: string; fields?: FieldErrors };
      if (j.error === "validation" && j.fields) {
        setErrors(j.fields);
        setStatus({ kind: "idle" });
      } else if (j.error === "not_configured") {
        setStatus({
          kind: "error",
          message: "This form isn't connected to an inbox yet. Please reach out through LinkedIn or GitHub instead.",
        });
      } else if (j.error === "rate_limited") {
        setStatus({ kind: "error", message: "Too many messages in a short time. Please try again in a few minutes." });
      } else {
        setStatus({ kind: "error", message: "Something went wrong sending your message. Please try again shortly." });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="rounded-xl border border-teal/50 bg-teal/[0.05] p-8">
        <CheckCircle2 className="text-teal" />
        <h3 className="mt-4 text-2xl font-semibold">Message sent.</h3>
        <p className="mt-2 text-mute">Thank you. I&apos;ll get back to you as soon as I can.</p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-6 text-sm text-mute underline underline-offset-4 hover:text-bone"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field = (
    name: "name" | "email" | "subject",
    label: string,
    type = "text",
    autoComplete?: string,
  ) => (
    <div>
      <label htmlFor={`c-${name}`} className="text-sm font-medium text-bone">
        {label}
      </label>
      <input
        id={`c-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={LIMITS[name]}
        required
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `c-${name}-err` : undefined}
        className={`${fieldBase} ${errors[name] ? "border-amber" : "border-line"}`}
      />
      {errors[name] && (
        <p id={`c-${name}-err`} className="mt-1 text-sm text-amber">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Contact form">
      <div className="grid gap-7 md:grid-cols-2">
        {field("name", "Name", "text", "name")}
        {field("email", "Email", "email", "email")}
      </div>
      {field("subject", "Subject")}
      <div>
        <label htmlFor="c-message" className="text-sm font-medium text-bone">
          Message
        </label>
        <textarea
          id="c-message"
          name="message"
          rows={5}
          maxLength={LIMITS.message}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "c-message-err" : undefined}
          className={`${fieldBase} resize-y ${errors.message ? "border-amber" : "border-line"}`}
        />
        {errors.message && (
          <p id="c-message-err" className="mt-1 text-sm text-amber">
            {errors.message}
          </p>
        )}
      </div>

      {/* honeypot: hidden from people and assistive tech */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status.kind === "error" && (
        <div role="alert" className="flex gap-3 rounded-md border border-amber/50 bg-amber/[0.06] p-4 text-sm text-bone">
          <TriangleAlert size={18} className="mt-0.5 shrink-0 text-amber" />
          <div>
            <p>{status.message}</p>
            <p className="mt-2 text-mute">
              {site.email && (
                <>
                  <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
                    Email directly
                  </a>{" "}
                  ·{" "}
                </>
              )}
              <a className="underline underline-offset-4" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </p>
          </div>
        </div>
      )}

      {configured === false && (
        <div role="status" className="flex gap-3 rounded-md border border-amber/50 bg-amber/[0.06] p-4 text-sm text-bone">
          <TriangleAlert size={18} className="mt-0.5 shrink-0 text-amber" />
          <div>
            <p>This form isn&apos;t connected to an inbox yet, so messages can&apos;t be delivered right now.</p>
            <p className="mt-2 text-mute">
              Please reach me on{" "}
              <a className="underline underline-offset-4" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>{" "}
              or{" "}
              <a className="underline underline-offset-4" href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending" || configured === false}
        className="group inline-flex items-center gap-2 rounded-md bg-violet px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-violet-soft hover:text-ink disabled:opacity-60"
      >
        {status.kind === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending
          </>
        ) : (
          <>
            Send message <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
