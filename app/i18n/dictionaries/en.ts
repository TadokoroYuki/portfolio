import type { Dictionary } from '../types';

export const en: Dictionary = {
  meta: {
    title: 'Yuki Tadokoro | Frontend Engineer',
    description:
      'Yuki Tadokoro builds web interfaces and APIs with Next.js and TypeScript. Explore a mobile fix for Obsidian Git, a Japanese MDN documentation update and contributions to Mealance, with links to the original pull requests.',
  },
  nav: {
    label: 'Main navigation',
    home: 'Yuki Tadokoro home',
    items: { projects: 'Work', about: 'About', skills: 'Skills', contact: 'Contact' },
    open: 'Open menu',
    close: 'Close menu',
    language: 'Language',
    theme: {
      label: 'Toggle theme',
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
    },
  },
  hero: {
    name: 'Yuki Tadokoro',
    role: 'Frontend Engineer',
    intro:
      'I build web apps with React and TypeScript. I’ve also fixed a mobile bug in Obsidian Git and contributed to MDN’s Japanese docs.',
    work: 'View work',
    scene: 'A swan glides across a lake below Mount Fuji.',
  },
  headings: {
    projects: 'Selected work',
    about: 'About me',
    skills: 'Skill map',
    contact: 'Contact',
  },
  work: {
    cases: {
      'obsidian-git': {
        category: 'Open source · Bug fix',
        summary:
          'I fixed a bug that could interrupt a clone or fetch on mobile. The fix shipped in 2.38.4.',
        heading: 'Writing only the intended bytes on mobile',
        context:
          'Obsidian Git tracks changes to notes with Git. On mobile, cloning or fetching a repository could fail with an error reporting a corrupted packfile.',
        change:
          'The Git library can pass a view into a larger buffer. I changed the adapter to check the offset and length and pass an ArrayBuffer containing exactly those bytes to Obsidian’s write APIs.',
        result:
          'I checked partial buffer writes locally. The clone and fetch operations were also verified on a mobile device. The maintainers merged the fix and included it in the 2.38.4 release.',
        published: '2.38.4 changelog',
      },
      mdn: {
        category: 'Open source · Docs',
        summary:
          'I documented when URLSearchParams.getAll() returns an empty array in the Japanese reference.',
        heading: 'What does getAll() return when a name is missing?',
        context:
          'URLSearchParams.getAll() retrieves every value for a given name. The Japanese reference described the return type but left out the case where no parameter has that name.',
        change:
          'I checked the URL Standard and Web Platform Tests, then added a sentence explaining that a missing name produces an empty array.',
        result:
          'The documentation change was merged and is live on the Japanese reference page. Try the example below to compare a missing parameter with one that has an empty value.',
        published: 'Return value on MDN (Japanese)',
      },
      mealance: {
        category: 'Team project',
        summary:
          'I defined a meal tracker’s API, validated input in Go and tested that saved meals showed up in the history.',
        heading: 'Designing and testing a meal tracker’s API',
        context:
          'Mealance, developed by a team in the konbini-navi repository, helps people log convenience store meals, review their history and track nutrition.',
        change:
          'I defined the API in OpenAPI 3.0 and set up TypeScript type generation. In the Go handler, I checked JSON decoding, required fields and the meal type before looking up the product.',
        result:
          'I added Playwright tests to read back saved records through the API and check the history screen. I also traced missing meals to inconsistent definitions of “today” and switched four screens to the device’s local date.',
        published: 'Team repository',
      },
    },
    details: 'Read case study',
    all: 'Back to work',
    context: 'Context',
    change: 'What I changed',
    result: 'Verification and outcome',
    references: 'Public changes',
    sources: {
      binary: 'Mobile binary writes',
      getAll: 'Return value in Japanese MDN',
      contract: 'OpenAPI contract and TypeScript generation',
      handlers: 'Go handlers and request validation',
      localDate: 'Consistent dates across screens',
      e2e: 'API gateway and end-to-end tests',
      guide: 'Architecture diagrams and local setup',
      webDialog: 'Web confirmation before deleting a meal',
      fonts: 'Expo Web font paths',
      locales: 'Japanese and English portfolio routes',
    },
    merged: 'Merged',
    committed: 'Committed',
    demoTitle: 'Try it',
    demoNote: 'This example runs in your browser. It sends no data.',
    staticDemo: 'Showing the first example. Enable JavaScript to switch examples.',
    demo: {
      binary: {
        input: 'Original buffer',
        view: 'Range to write',
        options: ['Middle 4 bytes', 'First 2 bytes', 'All 8 bytes'],
        output: 'Bytes written',
        note: 'Taking only the selected range keeps unrelated bytes out of the file.',
      },
      mdn: {
        input: 'Query string',
        key: 'Parameter name',
        output: 'Return value',
        note: 'tag has two values. q has one empty string. There is no parameter named page, so the result is an empty array.',
      },
      mealance: {
        input: 'Sample request',
        options: [
          'Unknown meal type',
          'Missing product ID',
          'Broken JSON',
          'Required fields present',
        ],
        output: 'Handler decision',
        valid: 'The body passes these checks. The next step is to look up the product.',
        invalid: 'The handler stops before looking up the product or saving a record.',
        note: 'This illustrates the request body checks for a new meal. It does not validate the date format or check whether a product exists.',
      },
    },
    next: 'Next case study',
  },
  about: {
    paragraphs: [
      'I’m Yuki, a freelance web engineer. I build interfaces in React and Next.js and work on the design and testing of the APIs behind them.',
      'In Mealance, a meal could go missing from the history screen. I traced how each screen calculated “today” and found that some used UTC and others used local time. I moved the calculation into one shared function so all four screens use the device’s local date.',
    ],
    profile: 'GitHub profile',
    timeline: 'Selected changes',
    source: 'View site source',
  },
  skills: {
    intro: 'Code and documentation I’ve contributed, grouped by topic.',
    updated: 'Updated',
    roadmap: 'roadmap.sh / API Design',
    status: { publicWork: 'Public work', nextCheck: 'Next to verify', notAssessed: 'Not assessed' },
    tracks: {
      api: 'API design',
      frontend: 'Frontend',
      testing: 'Testing & quality',
      delivery: 'Tooling & docs',
    },
    topics: {
      httpContracts: {
        title: 'API contracts and type generation',
        detail:
          'Defined an OpenAPI 3.0 contract and added a command to generate TypeScript types for Mealance.',
      },
      requestValidation: {
        title: 'Request body validation',
        detail:
          'Checked JSON decoding, required fields and meal type. Invalid input returns 400 before product lookup or storage.',
      },
      errors: {
        title: 'HTTP status codes',
        detail:
          'Added branches to the Go product handler for an empty ID (400) and a product that cannot be found (404).',
      },
      documentingApis: {
        title: 'API documentation',
        detail:
          'Updated architecture diagrams and documented how to check endpoints using Swagger UI and curl.',
      },
      pathAndQuery: {
        title: 'Path and query validation',
        detail:
          'Check invalid path IDs, search parameters and boundary cases against published tests.',
      },
      pagination: {
        title: 'Pagination',
        detail: 'Compare cursor and offset pagination when new items appear during browsing.',
      },
      idempotency: {
        title: 'Idempotency',
        detail: 'Prevent duplicate records when a client retries a request.',
      },
      localization: {
        title: 'Internationalization in Next.js',
        detail:
          'Added Japanese and English routes, typed dictionaries and localized metadata to this site.',
      },
      platform: {
        title: 'Web and native behavior',
        detail:
          'Used the browser’s confirmation dialog for deleting a meal on the web version of Mealance.',
      },
      dates: {
        title: 'Dates and time zones',
        detail:
          'Replaced duplicate date logic on four screens with one helper that uses the device’s local date.',
      },
      screenReaders: {
        title: 'Screen reader checks',
        detail:
          'Verify the reading order of headings and navigation in both languages with a screen reader.',
      },
      endToEnd: {
        title: 'End-to-end testing with Playwright',
        detail:
          'Added tests for saving a meal, viewing it in history and fetching it again through the API.',
      },
      binary: {
        title: 'Reproducing a bug',
        detail:
          'Checked byte ranges in Obsidian Git and retested clone and fetch on a mobile device.',
      },
      invalidRequests: {
        title: 'Invalid request tests',
        detail:
          'Verify that malformed JSON and unknown meal types return 400 without a lookup or write.',
      },
      load: {
        title: 'Load testing',
        detail: 'Measure response times as the number of concurrent requests grows.',
      },
      docs: {
        title: 'Technical writing',
        detail:
          'Checked the standard and tests to clarify when getAll() returns an empty array in Japanese MDN.',
      },
      assets: {
        title: 'Web build fixes',
        detail:
          'Added a step to shorten Expo Web icon font paths and update their references in the JavaScript bundle.',
      },
      gateway: {
        title: 'Local API gateway',
        detail:
          'Added nginx to the development Docker Compose setup so the client can reach several services through one endpoint.',
      },
      rollback: {
        title: 'Release rollback',
        detail: 'Restore a previous version and confirm recovery after a failed release.',
      },
    },
    evidenceOnly: 'Show public work only',
    proofCount: '{count} with evidence',
    note: 'I haven’t rated my proficiency. “Not assessed” means I haven’t checked the evidence for that topic yet.',
  },
  contact: {
    text: 'Email me about a role, a project or a question about my work.',
    send: 'Write an email',
    copy: 'Copy email address',
    copied: 'Copied',
    copyError: 'Couldn’t copy. Select the email address above and copy it manually.',
  },
  skip: 'Skip to content',
  back: 'Back to top',
  notFound: { title: 'Page not found', text: 'Check the address or browse my selected work.' },
};
