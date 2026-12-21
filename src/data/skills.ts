export type SkillState = "using" | "learning" | "exploring";

export interface Skill {
  name: string;
  state: SkillState;
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: Skill[];
}

export const skillStates: Record<SkillState, { label: string; blurb: string }> = {
  using: { label: "Currently using", blurb: "Technologies I work with in my projects." },
  learning: { label: "Learning", blurb: "Actively studying; not yet something I claim to be strong in." },
  exploring: { label: "Exploring", blurb: "Areas of interest I'm reading about and experimenting with." },
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    skills: [
      { name: "Python", state: "using" },
      { name: "JavaScript", state: "using" },
      { name: "TypeScript", state: "using" },
      { name: "C", state: "learning" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "Node.js", state: "using" },
      { name: "Express.js", state: "using" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    skills: [
      { name: "MongoDB", state: "using" },
      { name: "MongoDB Atlas", state: "using" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    skills: [
      { name: "Git", state: "using" },
      { name: "GitHub", state: "using" },
      { name: "Visual Studio Code", state: "using" },
      { name: "Vercel", state: "using" },
      { name: "Railway", state: "using" },
    ],
  },
  {
    id: "interests",
    label: "Other interests",
    skills: [
      { name: "Software Architecture", state: "exploring" },
      { name: "API Development", state: "exploring" },
      { name: "Artificial Intelligence", state: "exploring" },
      { name: "Operating Systems", state: "exploring" },
    ],
  },
];
