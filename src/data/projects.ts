/**
 * PROJECT DATA
 * ------------
 * To add a project: copy an object from `projects`, change `status` to "published"
 * and fill the fields. A case-study page is generated automatically at
 * /projects/<slug>. Any field left empty is shown as "awaiting details" on the
 * page, never as invented content.
 *
 * To add screenshots: save images in /public/projects/<slug>/ using the `file` names listed in
 * `screenshots` (png, jpg or webp, ideally 1600x1000). They appear automatically on the next
 * build, and a screenshot that does not exist yet is simply not shown. No placeholders are rendered.
 */

export type ProjectCategory =
  | "AI product"
  | "Backend application"
  | "Python project"
  | "JavaScript application"
  | "Experimental"
  | "Systems programming";

export interface CaseStudySection {
  title: string;
  /** Paragraphs. Leave both `body` and `items` empty to render a "details coming soon" block. */
  body: string[];
  /** Optional bullet list shown after the paragraphs. */
  items?: string[];
}

export interface Screenshot {
  /** File name without extension, inside /public/projects/<slug>/ (e.g. "dashboard"). */
  file: string;
  /** Short tab label, e.g. "Dashboard". */
  label: string;
  caption: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  /** "published" projects get a case-study page. "placeholder" slots are clearly marked and not linked. */
  status: "published" | "placeholder";
  category: ProjectCategory;
  summary: string;
  /** Short status shown on the card and case study, e.g. "Live" or "In development". */
  statusLabel?: string;
  organisation?: string;
  role?: string;
  /** Verified technologies only. Empty means "to be confirmed". */
  stack: string[];
  screenshots?: Screenshot[];
  links?: { label: string; href: string }[];
  sections: CaseStudySection[];
}

export const projects: Project[] = [
  {
    slug: "kovalent",
    title: "Kovalent",
    status: "published",
    category: "AI product",
    summary:
      "An AI-powered academic workspace for university students, developed under KOVA Technologies.",
    statusLabel: "Live",
    organisation: "KOVA Technologies",
    role: "Founder",
    // Verified against the project configuration (server/package.json; the client has no framework or build step).
    stack: ["JavaScript", "HTML and CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT authentication"],
    links: [{ label: "Visit Kovalent", href: "https://www.kovalent.cloud/" }],
    screenshots: [
      {
        file: "dashboard",
        label: "Dashboard",
        caption: "The Kovalent dashboard.",
        alt: "Screenshot of the Kovalent student dashboard",
      },
      {
        file: "planner",
        label: "Academic planner",
        caption: "The study planner, with AI-generated schedules.",
        alt: "Screenshot of the Kovalent academic study planner",
      },
      {
        file: "ai-workspace",
        label: "AI workspace",
        caption: "Conversational AI with saved conversations and file attachments.",
        alt: "Screenshot of the Kovalent AI workspace",
      },
    ],
    sections: [
      {
        title: "Product purpose",
        body: [
          "Kovalent is an AI-powered academic workspace developed under KOVA Technologies. It is designed to help university students organise and improve their academic workflow.",
        ],
      },
      {
        title: "Problem addressed",
        body: [
          "University students often manage their courses, assignments, study schedules, notes and academic performance across disconnected tools. Kovalent brings these academic activities into one integrated workspace.",
        ],
      },
      {
        title: "My contribution",
        body: [
          "I am the founder of KOVA Technologies and worked on developing Kovalent as a product, including its software development and its academic workflow features.",
        ],
      },
      {
        title: "Product features",
        body: [],
        items: [
          "Course management",
          "Assignment and subtask tracking",
          "Study planner with AI-generated schedules",
          "Grade tracking",
          "Academic analytics",
          "Rich-text notes editor",
          "AI summarisation",
          "AI quiz generation",
          "AI assignment assistance",
          "Past-question solving",
          "Conversational AI with saved conversations",
          "File and image attachments for AI interactions",
        ],
      },
      {
        title: "Engineering decisions",
        body: [
          "One workspace, one data model. Courses, assignments, tasks, grades, notes, study plans and conversations are separate collections in MongoDB that all belong to the same student, so features can work with each other instead of living in separate tools.",
          "Validate and normalise on the server. Each feature has its own input-cleaning layer (for example for notes, courses, grades and the study planner) that enforces formats and limits before anything is saved.",
          "Documents are handled on the server. Uploaded files are stored in external cloud storage, and text is extracted from PDF and Word (.docx) files so the AI features can work with their content. Unsupported file types are rejected with a clear message.",
          "Built to stay reliable. The API applies separate rate limits to sign-in, email-sending and general requests, caps upload sizes before a file is read, sets security headers, and has a health-check endpoint and a central error handler. Registrations and AI features can also be paused from system settings without redeploying.",
          "A simple client. The front end is a multi-page application in plain HTML, CSS and JavaScript that talks to a separate Express REST API.",
        ],
      },
      {
        title: "Challenges and solutions",
        body: [
          "Integrating many academic workflows. Planning, assignments, grades, notes and AI tools each have their own rules but need to feel like one product. Each feature has its own routes, controllers, models and validation, tied together through the student's account.",
          "Handling AI interactions. Conversations, messages and attachments are saved per student so a chat can be resumed, and AI usage is tracked and limited so the feature stays dependable for everyone.",
          "Managing uploaded documents. Files vary in size, type and quality. Size limits are enforced early, text extraction fails gracefully on unreadable files, and removed attachments are also deleted from storage.",
          "Maintaining a reliable application. Authentication includes email verification and password hashing, and abuse protection and kill switches are built in.",
        ],
      },
    ],
  },
  {
    slug: "slot-backend",
    title: "Backend application",
    status: "placeholder",
    category: "Backend application",
    summary: "Reserved for a Node.js / Express API or service.",
    stack: [],
    sections: [],
  },
  {
    slug: "slot-python",
    title: "Python project",
    status: "placeholder",
    category: "Python project",
    summary: "Reserved for a Python tool, script or application.",
    stack: [],
    sections: [],
  },
  {
    slug: "slot-js",
    title: "JavaScript application",
    status: "placeholder",
    category: "JavaScript application",
    summary: "Reserved for a JavaScript or TypeScript application.",
    stack: [],
    sections: [],
  },
  {
    slug: "slot-systems",
    title: "Systems programming",
    status: "placeholder",
    category: "Systems programming",
    summary: "Reserved for a C / operating-systems experiment.",
    stack: [],
    sections: [],
  },
];

export const publishedProjects = projects.filter((p) => p.status === "published");
export const placeholderProjects = projects.filter((p) => p.status === "placeholder");
export const getProject = (slug: string) => publishedProjects.find((p) => p.slug === slug);
