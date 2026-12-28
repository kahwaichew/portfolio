export interface SkillCategory {
  id: string;
  title: string;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  tag: string;
  description: string;
  users: string;
  tech: string[];
  role: string;
  highlight: string;
  bannerColor: string; // Tailwind background class, e.g. 'bg-[#e5ecfb]'
  icon: string; // App icon, a 256px rounded square
  accent: string; // hex used for highlights on the detail page
  detail: ProjectDetail;
}

/** The engineering write-up shown on /apps/:id. */
export interface ProjectDetail {
  overview: string[];
  appStoreUrl?: string;
  playStoreUrl?: string;
  responsibilities: string[];
  flowTitle: string;
  flow: { title: string; detail?: string }[];
  features: { title: string; detail: string }[];
  challenges: { title: string; problem: string; solution: string }[];
  /** Architecture layers, top (client) to bottom (data). `mine` marks the parts I was involved in. */
  stack: { layer: string; parts: { name: string; note?: string; mine?: boolean }[] }[];
  /** Optional code-drawn illustration shown in the challenges section. */
  illustration?: 'dual-screen';
}

export interface ResearchItem {
  id: string;
  title: string;
  publishedIn: string;
  tags: string[];
  url: string;
}

export interface CaseImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Persona {
  name: string;
  age: number;
  occupation: string;
  quote: string;
  goals: string[];
  frustrations: string[];
}

/** The UX process phase each section belongs to, shown in the case-study stepper. */
export type ProcessPhase = 'discover' | 'define' | 'ideate' | 'design' | 'build' | 'test';

interface BaseSection {
  id: string;
  title: string;
  phase: ProcessPhase;
  body?: string[];
  images?: CaseImage[];
  /** Sources a reader can check, such as a decision record in the repository. */
  links?: { label: string; url: string }[];
}

export type CaseSection =
  | (BaseSection & { kind: 'text' })
  | (BaseSection & { kind: 'insights'; items: { label: string; value: string }[] })
  | (BaseSection & { kind: 'personas'; personas: Persona[] })
  | (BaseSection & { kind: 'steps'; steps: { title: string; detail: string }[] })
  | (BaseSection & { kind: 'palette'; colors: { name: string; hex: string }[]; fonts: string[] })
  | (BaseSection & { kind: 'versions'; versions: { when: string; title: string; detail: string; outcome: string }[] })
  | (BaseSection & {
      kind: 'agent';
      tools: { name: string; detail: string }[];
      blocks: string[];
      hints: string[];
      limits: { label: string; value: string }[];
    })
  | (BaseSection & { kind: 'findings'; findings: { title: string; problem: string; cause: string; fix: string }[] })
  | (BaseSection & { kind: 'stack'; layers: { layer: string; parts: { name: string; note?: string }[] }[] })
  | (BaseSection & {
      kind: 'gallery';
      layout: 'mobile' | 'web';
      /** Width / height of the phone screens in a mobile gallery. Defaults to 390 / 844. */
      screenRatio?: number;
    });

export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  platform: 'Mobile' | 'Web' | 'Web & Mobile';
  role: string;
  timeline: string;
  tools: string[];
  tags: string[];
  cover: CaseImage;
  accent: string; // hex used for the cover background and highlights
  figmaUrl?: string;
  prototypeUrl?: string;
  repoUrl?: string;
  /** The running product. */
  appUrl?: string;
  sections: CaseSection[];
}
