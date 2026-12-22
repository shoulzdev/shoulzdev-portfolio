/**
 * Central site configuration. Edit this file to change personal details,
 * links and availability. Nothing here is invented: anything not yet supplied
 * is left empty or marked as a placeholder.
 */
export const site = {
  brand: "SHOULZDEV",
  name: "Aderiye Oluwasola Michael",
  role: "Software Engineer",
  tagline: "Engineering ideas into reality.",
  description:
    "Portfolio of Aderiye Oluwasola Michael (ShoulzDev): software engineering student, developer and founder of KOVA Technologies, building practical software with Python, JavaScript, TypeScript and Node.js.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),

  /**
   * Downloadable CV in /public. It is public and includes the phone number and email shown on the CV.
   * Set to "" to hide the CV buttons.
   */
  cv: "/Aderiye-Oluwasola-Michael-CV.pdf",

  github: "https://github.com/shoulzdev",
  linkedin: "https://www.linkedin.com/in/michael-aderiye-b518b73b3/",

  /** Public email. Set NEXT_PUBLIC_CONTACT_EMAIL to show it; empty hides it. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "",

  /**
   * Availability indicator. Set `show: false` to hide it entirely, or change
   * `status` / `label` to keep it accurate.
   */
  availability: {
    show: true,
    status: "open" as "open" | "limited" | "closed",
    label: "Open to software engineering opportunities, freelance projects and meaningful collaborations.",
  },
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "beyond", label: "Beyond" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
