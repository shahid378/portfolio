export const experience = [
  {
    id: 'programming-fynd',
    type: 'Full-time',
    role: 'Software Engineer',
    company: 'Programming.com',
    client: 'Client: Fynd',
    period: 'Jun 2024 — Sep 2026',
    summary:
      'Built storefront infrastructure and AI tooling for Fynd’s commerce platform — a white-label ' +
      'storefront builder powering 100+ retail brands.',
    highlights: [
      'SSR rendering pipeline with worker-thread parallelism and multi-layer caching (sub-100ms, 99.99% uptime)',
      'Multi-LLM storefront designer (GPT, Claude, Gemini) with tool and function calling',
      'GraphQL middleware with AST-level query merging for 40+ partner integrations',
      'Embeddable editor shipped as a CDN-published web component',
      'Theme SDK and build tooling enabling third-party developers to ship custom themes',
    ],
    stack: ['React', 'Vue', 'Node.js', 'GraphQL', 'Redis', 'Kafka', 'MongoDB'],
  },
  {
    id: 'dassault',
    type: 'Full-time',
    role: 'Software Engineer',
    company: 'Dassault Systèmes',
    period: 'Nov 2021 — Jun 2024',
    summary:
      'UI engineering specialist for enterprise sales products — responsive, cross-platform interfaces ' +
      'delivered on Agile/Scrum cycles.',
    highlights: [
      'Sales compensation app: plan creation, multi-dimensional calculation, grids, charts and Excel reporting',
      'Client repository: React interface for client data by industry, sector and geography',
      'Feature-rich grids with custom controllers, inline editing and mass editing',
      'Migrated legacy UI from Vue 2 to Vue 3 and Element UI to Element Plus',
    ],
    stack: ['Vue.js', 'React', 'JavaScript', 'SASS', 'AG-Grid', 'Highcharts'],
  },
  {
    id: 'uber',
    type: 'Contract',
    role: 'Consultant',
    company: 'Uber India Systems',
    client: 'Via Persol India and TeamLease Services',
    period: 'Nov 2019 — May 2020',
    summary: 'Support and operations for Uber as a contractor.',
    highlights: [],
    stack: [],
  },
]

export const education = {
  degree: 'B.Tech, Electronics and Communication Engineering',
  school: 'Bundelkhand University, Jhansi',
  period: 'Jul 2015 — May 2019',
}
