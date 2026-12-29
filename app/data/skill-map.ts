import type { ProjectId, SourceId } from './evidence';

export const skillMapUpdatedOn = '2026-12-28';
export const apiDesignRoadmapUrl = 'https://roadmap.sh/api-design';

type Topic = { id: string } & (
  | { status: 'publicWork'; source: SourceId; demo?: ProjectId }
  | { status: 'nextCheck' | 'notAssessed'; source?: never; demo?: never }
);

// Evidence describes a specific change. Proficiency ratings require a separate self-assessment.
export const tracks = [
  {
    id: 'api',
    topics: [
      { id: 'httpContracts', status: 'publicWork', source: 'contract' },
      { id: 'requestValidation', status: 'publicWork', source: 'handlers', demo: 'mealance' },
      { id: 'errors', status: 'publicWork', source: 'handlers' },
      { id: 'documentingApis', status: 'publicWork', source: 'guide' },
      { id: 'pathAndQuery', status: 'nextCheck' },
      { id: 'pagination', status: 'notAssessed' },
      { id: 'idempotency', status: 'notAssessed' },
    ],
  },
  {
    id: 'frontend',
    topics: [
      { id: 'localization', status: 'publicWork', source: 'locales' },
      { id: 'platform', status: 'publicWork', source: 'webDialog' },
      { id: 'dates', status: 'publicWork', source: 'localDate' },
      { id: 'screenReaders', status: 'nextCheck' },
    ],
  },
  {
    id: 'testing',
    topics: [
      { id: 'endToEnd', status: 'publicWork', source: 'e2e' },
      { id: 'binary', status: 'publicWork', source: 'binary', demo: 'obsidian-git' },
      { id: 'invalidRequests', status: 'nextCheck' },
      { id: 'load', status: 'notAssessed' },
    ],
  },
  {
    id: 'delivery',
    topics: [
      { id: 'docs', status: 'publicWork', source: 'getAll', demo: 'mdn' },
      { id: 'assets', status: 'publicWork', source: 'fonts' },
      { id: 'gateway', status: 'publicWork', source: 'e2e' },
      { id: 'rollback', status: 'notAssessed' },
    ],
  },
] as const satisfies readonly { id: string; topics: readonly Topic[] }[];

export type TrackId = (typeof tracks)[number]['id'];
export type Skill = (typeof tracks)[number]['topics'][number];
