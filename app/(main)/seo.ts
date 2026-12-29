import type { Metadata } from 'next';
import { works } from './works';

const home = 'https://vintlgvard.com/';
const name = 'Vitaliy Smirnov';
const brand = 'VintlGvard';
const role = 'Fullstack product engineer';
const title = `${name} · ${role}`;
const description =
  'Vitaliy Smirnov builds web apps and developer tools with Go and TypeScript. Try LugoTUI, the BreweryX recipe editor and Steam PricePerHour.';
const cover = {
  url: `${home}trace-en.png`,
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'VintlGvard · Vitaliy Smirnov, Fullstack product engineer, framed by a pink wireframe ribbon.',
};
const social = {
  title,
  description:
    'I build web apps in TypeScript and developer tools in Go. Try three of my projects right in your browser.',
  images: [cover],
};

export const homeMetadata: Metadata = {
  title: `${title} · ${brand}`,
  description,
  authors: [{ name, url: home }],
  alternates: { canonical: home },
  robots: { 'max-image-preview': 'large' },
  openGraph: {
    ...social,
    type: 'website',
    siteName: brand,
    url: home,
    locale: 'en_US',
  },
  twitter: { ...social, card: 'summary_large_image' },
};

const person = {
  '@type': 'Person',
  '@id': `${home}#person`,
  name,
  alternateName: brand,
  jobTitle: role,
  url: home,
  sameAs: [
    'https://github.com/VintlGvard',
    'https://gitlab.com/vintlgvard',
    'https://t.me/VintlGvard',
  ],
};

export const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${home}#website`,
    name: brand,
    alternateName: name,
    url: home,
    publisher: { '@id': person['@id'] },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${home}#profile`,
    url: home,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${home}#website` },
    mainEntity: person,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: cover.url,
      width: cover.width,
      height: cover.height,
    },
    mentions: works.map(({ project, type }) => ({
      '@type': 'SoftwareSourceCode',
      name: project.title.en,
      description: type[0],
      url: `${home}#work-${project.id}`,
      codeRepository: project.link,
      author: { '@id': person['@id'] },
    })),
  },
];
