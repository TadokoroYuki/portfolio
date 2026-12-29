import type { ProjectId, SourceId } from '@/app/data/evidence';
import type { Skill, TrackId } from '@/app/data/skill-map';

export const locales = ['ja', 'en'] as const;
export type Locale = (typeof locales)[number];

export const sections = ['projects', 'about', 'skills', 'contact'] as const;
export type Section = (typeof sections)[number];

export interface NavDict {
  label: string;
  home: string;
  items: Record<Section, string>;
  open: string;
  close: string;
  language: string;
  theme: { label: string; toLight: string; toDark: string };
}

export interface CaseCopy {
  category: string;
  summary: string;
  heading: string;
  context: string;
  change: string;
  result: string;
  published: string;
}

export interface SkillsDict {
  intro: string;
  updated: string;
  roadmap: string;
  status: Record<Skill['status'], string>;
  tracks: Record<TrackId, string>;
  topics: Record<Skill['id'], { title: string; detail: string }>;
  evidenceOnly: string;
  proofCount: string;
  note: string;
}

export interface DemoDict {
  binary: {
    input: string;
    view: string;
    options: [string, string, string];
    output: string;
    note: string;
  };
  mdn: { input: string; key: string; output: string; note: string };
  mealance: {
    input: string;
    options: [string, string, string, string];
    output: string;
    valid: string;
    invalid: string;
    note: string;
  };
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: NavDict;
  hero: {
    name: string;
    role: string;
    scene: string;
    intro: string;
    work: string;
  };
  headings: Record<Section, string>;
  work: {
    cases: Record<ProjectId, CaseCopy>;
    details: string;
    all: string;
    context: string;
    change: string;
    result: string;
    references: string;
    sources: Record<SourceId, string>;
    merged: string;
    committed: string;
    demoTitle: string;
    demoNote: string;
    staticDemo: string;
    demo: DemoDict;
    next: string;
  };
  about: {
    paragraphs: string[];
    profile: string;
    timeline: string;
    source: string;
  };
  skills: SkillsDict;
  contact: {
    text: string;
    send: string;
    copy: string;
    copied: string;
    copyError: string;
  };
  skip: string;
  back: string;
  notFound: { title: string; text: string };
}
