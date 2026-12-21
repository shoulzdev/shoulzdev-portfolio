/**
 * Experience & learning.
 *
 * To add an entry, copy an object below and change `kind` to one of:
 * "experience" | "education" | "training" | "certifications".
 * Add `period` (e.g. "2025") only once it is verified; it is simply left out until then.
 * Entries with `placeholder: true` render as clearly marked empty slots: replace them
 * with real entries (or delete them). Nothing here is invented.
 */
export type ExperienceKind = "experience" | "education" | "training" | "certifications";

export interface ExperienceEntry {
  kind: ExperienceKind;
  title: string;
  org?: string;
  period?: string;
  text?: string;
  placeholder?: boolean;
}

export const experienceKinds: { id: ExperienceKind; label: string }[] = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "training", label: "Training" },
  { id: "certifications", label: "Certifications" },
];

export const experience: ExperienceEntry[] = [
  {
    kind: "experience",
    title: "Founder",
    org: "KOVA Technologies",
    text: "Founded KOVA Technologies and develop Kovalent, an AI-powered academic workspace for university students.",
  },
  {
    kind: "experience",
    title: "Client website projects",
    text: "Small website projects that gave me practical experience turning requirements into usable web experiences.",
  },
  {
    kind: "experience",
    title: "Internship",
    text: "Add an internship here once confirmed.",
    placeholder: true,
  },
  {
    kind: "education",
    title: "Software Engineering",
    org: "Caleb University",
    text: "Undergraduate student.",
  },
  {
    kind: "training",
    title: "Software development learning and practical projects",
    org: "New Horizons Ikeja",
    text: "Practised object-oriented programming with Python and JavaScript, with exposure to TypeScript. Learned development practices and problem-solving while working alongside senior developers, and completed small practical projects that built my coding, debugging and application-building skills.",
  },
  {
    kind: "training",
    title: "Further courses or training",
    text: "Add other courses, bootcamps or workshops here.",
    placeholder: true,
  },
  {
    kind: "certifications",
    title: "Certification",
    text: "Add certifications here once earned. None are claimed at the moment.",
    placeholder: true,
  },
];