export type Accent = 'cobalt' | 'tangerine' | 'lime';

export type Visual =
  | { kind: 'photo'; src: string; width: number; height: number; alt: string }
  | { kind: 'flow'; steps: (string | string[])[]; highlight?: number }
  | { kind: 'bars'; unit: string; items: { label: string; value: number; display: string; accent?: boolean }[] }
  | { kind: 'chat'; lines: { from: 'user' | 'agent'; text: string }[] }
  | { kind: 'scale'; from: string; to: string; stats: string[] }
  | { kind: 'models'; models: string[]; metrics: string[]; result: string }
  | { kind: 'rank'; rank: string; caption: string; tasks: { name: string; score?: string; highlight?: boolean }[] };

export type Project = {
  slug: string;
  title: string;
  titleAccent: string;
  category: string;
  context: string;
  accent: Accent;
  status?: string;
  summary: string;
  problem: string;
  part: string;
  outcome: string;
  tags: string[];
  links: { label: string; href: string }[];
  cardVisual: { label: string; visual: Visual };
  meta?: { label: string; value: string; highlight?: boolean }[];
  caseStudy?: {
    problemTitle: string;
    problem: string[];
    roleTitle: string;
    role: string[];
    decisions: { label: string; title: string; body: string; note?: string }[];
    figures: { visual: Visual; caption: string }[];
    resultsTitle: string;
    results: string[];
  };
};

export type SkillGroup = { title: string; star: Accent | 'ink'; items: string[]; shownIn: { text: string; slug?: string }[] };

export type ExperienceItem = { dates: string; title: string; slug?: string; points: string[] };

export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  kaggle: string;
  languages: string;
  interests: string;
  offScreen: string;
};

export type Education = { school: string; dates: string; degree: string; coursework: string[] };

export type Content = {
  profile: Profile;
  projects: Project[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  education: Education;
  ui: UI;
};

export type UI = {
  meta: { title: string; description: string; ogDescription: string };
  nav: {
    projects: string;
    about: string;
    skills: string;
    experience: string;
    experienceMobile: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    language: string;
  };
  hero: {
    badge: string;
    lines: [string, string, string];
    intro: [string, string, string, string];
    explore: string;
    email: string;
    photoAlt: string;
    stickerSchool: string;
    stickerDegree: string;
    currentlyLabel: string;
    currently: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    lede: string;
    leadLabel: string;
    leadStats: string[];
    problem: string;
    part: string;
    outcome: string;
    result: string;
    status: string;
    viewCaseStudy: string;
    viewProject: string;
    caseStudySoon: string;
    moreTitle: string;
    moreText: string;
    moreAsk: string;
    askAgent: string;
  };
  about: {
    eyebrow: string;
    title: [string, string, string];
    paragraphs: string[];
    focusLabel: string;
    focus: string;
    offScreenLabel: string;
    driveLabel: string;
    drive: string;
    languagesLabel: string;
    sunsetAlt: string;
    sunsetCaption: string;
    mountainsAlt: string;
    mountainsCaption: string;
  };
  skills: { eyebrow: string; title: string; shownIn: string; note: string };
  experience: { eyebrow: string; title: string; educationEyebrow: string; educationTitle: string; coursework: string };
  contact: {
    title: string;
    lede: string;
    emailMe: string;
    copy: string;
    copied: string;
    copiedStatus: string;
    askAgent: string;
  };
  footer: { backToTop: string };
  caseStudy: {
    allProjects: string;
    label: string;
    githubProfile: string;
    problem: string;
    role: string;
    decisions: string;
    decisionsTitle: string;
    visuals: string;
    visualsTitle: string;
    results: string;
    next: string;
    nextButton: string;
    back: string;
  };
  chat: {
    launcher: string;
    title: string;
    subtitle: string;
    intro: string;
    suggestions: string[];
    placeholder: string;
    inputLabel: string;
    send: string;
    typing: string;
    close: string;
    error: string;
    retry: string;
  };
};
