/**
 * Engineering journey. Deliberately undated: edit `phase` to add real dates
 * (e.g. "2024") once you want them shown. `state` controls the visual.
 */
export interface Milestone {
  title: string;
  text: string;
  state: "done" | "current" | "next";
  phase?: string;
}

export const journey: Milestone[] = [
  {
    title: "Learning programming",
    text: "Starting with the fundamentals and learning to think in logic, data and flow.",
    state: "done",
  },
  {
    title: "Building software projects",
    text: "Turning what I learn into working software with Python, JavaScript and Node.js.",
    state: "done",
  },
  {
    title: "Developing Kovalent",
    text: "Building an AI-powered academic workspace for university students under KOVA Technologies.",
    state: "current",
  },
  {
    title: "Establishing my public engineering portfolio",
    text: "Putting my work, process and direction in one place: this site.",
    state: "current",
  },
  {
    title: "Exploring deeper software engineering concepts",
    text: "Architecture, databases, operating systems and C: understanding systems from the inside.",
    state: "current",
  },
  {
    title: "Future engineering goals",
    text: "Becoming a stronger software engineer and building technology that is genuinely useful.",
    state: "next",
  },
];
