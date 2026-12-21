"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    menuBtn.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActive("");
      return;
    }
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a[href]");
        const all = [menuBtn.current, ...Array.from(f)].filter(Boolean) as HTMLElement[];
        const first = all[0];
        const last = all[all.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  useEffect(() => setOpen(false), [pathname]);

  const links = nav.filter((n) => n.id !== "contact");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
          scrolled || open ? "border-line bg-ink/95" : "border-transparent bg-transparent"
        }`}
      >
        <div className="px-5 md:px-8"><div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between">
          <Link href="/" className="text-[0.95rem] font-semibold tracking-tight" aria-label={`${site.brand} home`}>
            {site.brand}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {links.map((n) => (
              <Link
                key={n.id}
                href={`/#${n.id}`}
                aria-current={active === n.id ? "location" : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors ${
                  active === n.id ? "text-bone" : "text-mute hover:text-bone"
                }`}
              >
                {n.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="ml-3 rounded-md bg-bone px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-violet-soft"
            >
              Contact
            </Link>
          </nav>

          <button
            ref={menuBtn}
            type="button"
            className="relative z-[60] grid h-10 w-10 place-items-center rounded-md border border-line text-bone lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div></div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-5 pb-8 pt-24 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul>
              {nav.map((n) => (
                <li key={n.id} className="border-b border-line">
                  <Link
                    href={`/#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 text-2xl font-medium"
                  >
                    {n.label}
                    <span aria-hidden="true" className="text-mute">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-10 text-sm text-mute">
              {site.name}
              <br />
              Software Engineer · KOVA Technologies
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
