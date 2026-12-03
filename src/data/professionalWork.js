const HTTP_URL_PATTERN = /^https?:\/\//i

export const getValidCtas = (ctas) =>
  (Array.isArray(ctas) ? ctas : []).filter(
    (cta) =>
      cta?.label &&
      typeof cta.url === 'string' &&
      HTTP_URL_PATTERN.test(cta.url.trim()),
  )

const professionalWork = [
  {
    id: 'project-alpha',
    name: 'Project Alpha — Mobile App',
    description:
      'Placeholder description for a cross-platform mobile app, summarising what the product does and the nature of my contribution.',
    coverImage: '',
    stack: ['React Native', 'TypeScript', 'REST APIs'],
    longDescription:
      'Placeholder overview for a cross-platform mobile application. Replace this text with a short summary of the product, who it serves, and the scope of the work delivered.',
    involvement:
      'Placeholder role description covering responsibilities, ownership areas, and how the work was shared across the team.',
    contributions: [
      'Placeholder contribution: built core user-facing features end to end.',
      'Placeholder contribution: improved performance and reliability of key flows.',
      'Placeholder contribution: supported store releases and post-launch fixes.',
    ],
    challenges: [
      'Placeholder challenge: keeping a consistent experience across iOS and Android.',
      'Placeholder challenge: balancing feature delivery with release stability.',
    ],
    ctas: [
      { label: 'App Store', url: 'https://example.com/app-store' },
      { label: 'Play Store', url: 'https://example.com/play-store' },
    ],
  },
  {
    id: 'project-beta',
    name: 'Project Beta — Web Platform',
    description:
      'Placeholder description for a web platform, highlighting the main workflows it supports and the part I played in building it.',
    coverImage: '',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    longDescription:
      'Placeholder overview for a web platform used by a team of customers. Replace this text with a short summary of the product and its purpose.',
    involvement:
      'Placeholder role description for the web platform, including the areas of the frontend I owned.',
    contributions: [
      'Placeholder contribution: designed and built reusable interface components.',
      'Placeholder contribution: integrated the frontend with backend services.',
      'Placeholder contribution: reviewed code and maintained quality standards.',
    ],
    challenges: [
      'Placeholder challenge: keeping a large interface responsive and accessible.',
      'Placeholder challenge: managing shared state across complex workflows.',
    ],
     ctas: [
      { label: 'App Store', url: 'https://example.com/app-store' },
      { label: 'Play Store', url: 'https://example.com/play-store' },
    ],
  },
  {
    id: 'project-gamma',
    name: 'Project Gamma — Open Source Library',
    description:
      'Placeholder description for an open source contribution, covering what the library does and what I contributed to it.',
    coverImage: '',
    stack: ['TypeScript', 'Node.js', 'Jest'],
    longDescription:
      'Placeholder overview for an open source library. Replace this text with a short summary of what the project does and why it matters.',
    involvement:
      'Placeholder role description for the open source work, including the types of contributions made.',
    contributions: [
      'Placeholder contribution: implemented a new feature requested by the community.',
      'Placeholder contribution: fixed bugs and expanded automated test coverage.',
    ],
    challenges: [
      'Placeholder challenge: staying compatible with existing consumers of the API.',
      'Placeholder challenge: documenting changes clearly for new contributors.',
    ],
     ctas: [
      { label: 'App Store', url: 'https://example.com/app-store' },
      { label: 'Play Store', url: 'https://example.com/play-store' },
    ],
  },
  {
    id: 'project-delta',
    name: 'Project Delta — Internal Tool',
    description:
      'Placeholder description for an internal tool with no public links, summarising its purpose and my part in delivering it.',
    coverImage: '',
    stack: ['React', 'JavaScript', 'Node.js'],
    longDescription:
      'Placeholder overview for an internal tool that has no public listing. Replace this text with a short summary of the problem it solved for the team.',
    involvement:
      'Placeholder role description for the internal tool, including how requirements were gathered and delivered.',
    contributions: [
      'Placeholder contribution: built the main dashboard and reporting views.',
      'Placeholder contribution: automated a manual process for the operations team.',
    ],
    challenges: [
      'Placeholder challenge: shipping quickly while requirements were still changing.',
      'Placeholder challenge: designing for users with very different needs.',
    ],
    ctas: [
      { label: 'Live Website', url: 'https://example.com/live' }, 
    ],
  },
]

export default professionalWork
