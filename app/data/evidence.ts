// Calendar dates in UTC, as recorded by GitHub. Only merged PRs belong here.
export const profile = 'https://github.com/TadokoroYuki';
export const portfolioRepo = `${profile}/portfolio`;
export const teamRepo = `${profile}/konbini-navi`;
export const contactEmail = 'tdkryk@icloud.com';

function merged(repo: string, number: number, date: string) {
  return { kind: 'pr', href: `${repo}/pull/${number}`, label: `PR #${number}`, date } as const;
}

export const sources = {
  binary: merged('https://github.com/Vinzent03/obsidian-git', 1090, '2026-05-28'),
  getAll: merged('https://github.com/mdn/translated-content', 40976, '2026-12-11'),
  contract: merged(teamRepo, 9, '2026-03-19'),
  handlers: merged(teamRepo, 11, '2026-03-19'),
  localDate: merged(teamRepo, 80, '2026-03-20'),
  e2e: merged(teamRepo, 125, '2026-03-20'),
  guide: merged(teamRepo, 135, '2026-03-21'),
  webDialog: merged(teamRepo, 151, '2026-03-21'),
  fonts: merged(teamRepo, 152, '2026-03-21'),
  locales: {
    kind: 'commit',
    href: `${portfolioRepo}/commit/7b1e7a6ad4ec3d15457e7c62af763e83ff2c977a`,
    label: '7b1e7a6',
    date: '2026-07-02',
  },
} as const;

export type SourceId = keyof typeof sources;

export const projects = {
  'obsidian-git': {
    title: 'Obsidian Git',
    art: 'crystal',
    tags: ['TypeScript', 'isomorphic-git'],
    primary: 'binary',
    related: [],
    published: 'https://github.com/Vinzent03/obsidian-git/blob/2.38.4/CHANGELOG.md',
  },
  mdn: {
    title: 'MDN Web Docs',
    art: 'handbook',
    tags: ['Web API', 'JavaScript'],
    primary: 'getAll',
    related: [],
    published: 'https://developer.mozilla.org/ja/docs/Web/API/URLSearchParams/getAll#返値',
  },
  mealance: {
    title: 'Mealance',
    art: 'onigiri',
    tags: ['Go', 'OpenAPI', 'TypeScript'],
    primary: 'contract',
    related: ['handlers', 'localDate', 'e2e', 'guide', 'webDialog', 'fonts'],
    published: teamRepo,
  },
} as const satisfies Record<
  string,
  {
    title: string;
    art: string;
    tags: readonly string[];
    primary: SourceId;
    related: readonly SourceId[];
    published: string;
  }
>;

export type ProjectId = keyof typeof projects;
export const projectIds = Object.keys(projects) as ProjectId[];

export function isProject(value: string): value is ProjectId {
  return Object.hasOwn(projects, value);
}
