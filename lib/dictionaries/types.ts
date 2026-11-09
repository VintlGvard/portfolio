export interface Dictionary {
  skipLink: string;
  nav: { label: string; href: string }[];
  navAria: string;
  hero: {
    name: string;
    i: string;
    build: string;
    words: string[];
    spacer: string;
    from: string;
    scratch: string;
    subtitle1: string;
    subtitle2: string;
    projectsCta: string;
    contactCta: string;
    sectionsNavAria: string;
  };
  skills: {
    header: string;
    titleA: string;
    titleB: string;
    desc: string;
    listAria: string;
    statusLabel: string;
    statusText: string;
    fitLabel: string;
    fitValue: string;
    fitNote: string;
    categories: { label: string; tech: string }[];
  };
  projects: {
    header: string;
    titleA: string;
    titleB: string;
    openProject: string;
    external: string;
    stack: string;
    inProgressBadge: string;
  };
  info: {
    header: string;
    titleA: string;
    titleB: string;
    p1: string;
    p2: string;
    points: { title: string; text: string }[];
    quote: string;
    protocols: string;
  };
  contact: {
    header: string;
    badge: string;
    titleA: string;
    titleB: string;
    desc: string;
    location: string;
    locationValue: string;
    time: string;
    primaryContact: string;
    copy: string;
    copied: string;
    openMail: string;
    cards: {
      emailDesc: string;
      telegramDesc: string;
      githubDesc: string;
      gitlabDesc: string;
    };
  };
  loading: { text: string };
  error: {
    notFoundTitle: string;
    notFoundDesc: string;
    notFoundAction: string;
    crashTitle: string;
    crashDesc: string;
    crashAction: string;
  };
  switcherAria: string;
}
