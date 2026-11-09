import type { Dictionary } from './types';

export const en: Dictionary = {
  skipLink: 'Skip to content',
  nav: [
    { label: 'Home', href: '#hero' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#info' },
    { label: 'Contact', href: '#contact' },
  ],
  navAria: 'Main navigation',
  hero: {
    name: 'Vitaliy Smirnov | VintlGvard',
    i: 'I',
    build: 'build',
    words: ['PRODUCTS', 'ARCHITECTURE', 'PROTOTYPES', 'SOLUTIONS'],
    spacer: 'ARCHITECTURE',
    from: 'FROM',
    scratch: 'SCRATCH',
    subtitle1: 'End-to-end full-stack developer',
    subtitle2: 'From idea to deploy',
    projectsCta: 'Projects',
    contactCta: 'Contact',
    sectionsNavAria: 'Section navigation',
  },
  skills: {
    header: 'Tech stack',
    titleA: 'Solution',
    titleB: 'architecture',
    desc: 'My stack is not just a list of tools — it is a tuned ecosystem for shipping products fast',
    listAria: 'Tech stack as a list',
    statusLabel: 'System_Status',
    statusText: 'Picking stack for a new project',
    fitLabel: 'Solution fit for a new project',
    fitValue: 'Optimal',
    fitNote: 'Stack tuned for an ultra-fast MVP approach',
    categories: [
      { label: 'Frontend', tech: 'Next.js, React, TypeScript, Tailwind' },
      { label: 'Backend', tech: 'Go, Fiber, Node.js, Python, Django' },
      { label: 'Data', tech: 'PostgreSQL, MongoDB, Supabase' },
      { label: 'DevOps', tech: 'Docker, GitLab CI, Nginx' },
    ],
  },
  projects: {
    header: 'Projects',
    titleA: 'Projects',
    titleB: '& Cases',
    openProject: 'Open project',
    external: '(external link)',
    stack: 'Stack',
    inProgressBadge: 'In progress',
  },
  info: {
    header: 'About',
    titleA: 'Full-stack developer focused on',
    titleB: 'results',
    p1: 'I focus on the launch and active growth stage of a product. As a full-stack developer I build working solutions you can test and show to users early',
    p2: 'For me development is first of all a tool to bring new ideas to life. I keep looking for ambitious tasks and new tools, helping abstract concepts take shape',
    points: [
      {
        title: 'MVP & Prototyping',
        text: 'I specialise in architecture and fast prototypes. My job is turning a concept into a working product for tests in the shortest time',
      },
      {
        title: 'Ultra-fast Adaptive',
        text: 'If an idea needs an unfamiliar stack, I pick it up on the go with no loss of pace or implementation quality',
      },
      {
        title: 'R&D Engineer',
        text: 'I work well under uncertainty, when you need to quickly validate a hypothesis or assemble a complex technical concept',
      },
      {
        title: 'Modern practices',
        text: 'I bring a fresh view and modern tech into a project, laying the foundation for future scaling',
      },
    ],
    quote:
      'My approach is built on flexibility and finding the most effective ways to implement an idea',
    protocols: 'Operational protocols',
  },
  contact: {
    header: 'Contact',
    badge: 'Available for projects',
    titleA: 'Open to new',
    titleB: 'challenges and ideas.',
    desc: 'If you have a project that needs fast prototyping or fresh ideas — reach out in whatever messenger suits you',
    location: 'Location:',
    locationValue: 'RU / Tatarstan',
    time: 'Time:',
    primaryContact: 'Primary Contact',
    copy: '⎘ Copy',
    copied: '✓ Copied',
    openMail: 'Open mail…',
    cards: {
      emailDesc:
        'Direct inbox for contracts, engineering, and architecture discussions.',
      telegramDesc:
        'Preferred channel for rapid sync, technical exchange, and immediate replies.',
      githubDesc:
        'Open-source tools, terminal frameworks, benchmarks, and active codebases.',
      gitlabDesc:
        'Secondary mirror, self-hosted services, and infrastructure pipelines.',
    },
  },
  loading: { text: 'loading' },
  error: {
    notFoundTitle: 'Page not found',
    notFoundDesc:
      'The requested route does not exist or has been moved. Try going back home.',
    notFoundAction: 'Home',
    crashTitle: 'Something went wrong',
    crashDesc: 'An unexpected server error occurred. Try refreshing the page.',
    crashAction: 'Try again',
  },
  switcherAria: 'Language switcher',
};
