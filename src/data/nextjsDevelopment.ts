import { SITE_URL } from '../config/site';
import { localeMeta, localePrefix, type Locale } from '../i18n/config';
import { t, type MessageKey } from '../i18n/messages';
import type { SceneName } from '../components/fx/scenes';

/**
 * The Next.js page (`/hire-nextjs-developer/`): a profile of Next.js work for
 * people hiring for a Next.js role. It offers no contract work. Every claim
 * comes from data published elsewhere on the site or in the packages:
 * - Topsoe portal and team locations: `experience.ts` (Topsoe bullets).
 * - "use client" in react-smart-copy: its `tsdown.config.ts` banner.
 * - "use client" in react-inp-chunker: its README compatibility table.
 * - MobileCoderz: `experience.ts` (Senior Frontend Developer role).
 * - WCAG 2.2 AA with manual and axe-based review: `services.ts`.
 *
 * The page is the first one built on the inner-page template
 * (`components/inner/`): hero with a facts ledger, capability rows with a
 * scene each, a proof section and a page FAQ.
 */
export const nextjsPage = 'hire-nextjs-developer' as const;

type Path =
  | '/experience/'
  | '/work/react-smart-copy/'
  | '/work/react-inp-chunker/'
  | '/blog/accessibility-in-react-what-developers-skip/';

export interface NextjsFact {
  label: MessageKey;
  value: MessageKey;
}

export interface NextjsCapability {
  id: string;
  scene: SceneName;
  title: MessageKey;
  body: MessageKey;
  /** Path without the locale prefix. */
  path: Path;
  linkLabel: MessageKey;
}

export interface NextjsProof {
  id: 'topsoe' | 'react-smart-copy' | 'mobilecoderz';
  title: MessageKey;
  body: MessageKey;
  path: Path;
  linkLabel: MessageKey;
  /** Technology names, shown as written in every locale. */
  stack?: readonly string[];
  /** Scene at the foot of the item; the featured item uses one. */
  scene?: SceneName;
  /** A real excerpt from the project, shown left to right in every locale. */
  code?: { caption: MessageKey; source: string };
}

export interface NextjsQuestion {
  q: MessageKey;
  a: MessageKey;
}

const facts: readonly NextjsFact[] = [
  { label: 'page.nextjs.fact.nowLabel', value: 'page.nextjs.fact.now' },
  { label: 'page.nextjs.fact.dataLabel', value: 'page.nextjs.fact.data' },
  {
    label: 'page.nextjs.fact.deliveryLabel',
    value: 'page.nextjs.fact.delivery',
  },
  { label: 'page.nextjs.fact.ossLabel', value: 'page.nextjs.fact.oss' },
];

const capabilities: readonly NextjsCapability[] = [
  {
    id: 'boundaries',
    scene: 'flow',
    title: 'page.nextjs.cap.boundaries.title',
    body: 'page.nextjs.cap.boundaries.body',
    path: '/work/react-smart-copy/',
    linkLabel: 'page.nextjs.cap.boundaries.link',
  },
  {
    id: 'data',
    scene: 'bridge',
    title: 'page.nextjs.cap.data.title',
    body: 'page.nextjs.cap.data.body',
    path: '/experience/',
    linkLabel: 'page.nextjs.cap.data.link',
  },
  {
    id: 'responsiveness',
    scene: 'race',
    title: 'page.nextjs.cap.responsiveness.title',
    body: 'page.nextjs.cap.responsiveness.body',
    path: '/work/react-inp-chunker/',
    linkLabel: 'page.nextjs.cap.responsiveness.link',
  },
  {
    id: 'accessibility',
    scene: 'a11y',
    title: 'page.nextjs.cap.accessibility.title',
    body: 'page.nextjs.cap.accessibility.body',
    path: '/blog/accessibility-in-react-what-developers-skip/',
    linkLabel: 'page.nextjs.cap.accessibility.link',
  },
  {
    id: 'delivery',
    scene: 'pipeline',
    title: 'page.nextjs.cap.delivery.title',
    body: 'page.nextjs.cap.delivery.body',
    path: '/experience/',
    linkLabel: 'page.nextjs.cap.delivery.link',
  },
];

const proof: readonly NextjsProof[] = [
  {
    id: 'topsoe',
    title: 'page.nextjs.topsoe.title',
    body: 'page.nextjs.topsoe.body',
    path: '/experience/',
    linkLabel: 'page.nextjs.topsoe.link',
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'TanStack Query',
      'openapi-fetch',
      'Azure DevOps',
    ],
    scene: 'layout',
  },
  {
    id: 'react-smart-copy',
    title: 'page.nextjs.smartCopy.title',
    body: 'page.nextjs.smartCopy.body',
    path: '/work/react-smart-copy/',
    linkLabel: 'page.nextjs.smartCopy.link',
    code: {
      caption: 'page.nextjs.smartCopy.codeCaption',
      source: `banner: ({ fileName }) =>
  /^(?:index|compat)\\.c?js$/.test(fileName)
    ? { js: '"use client";' }
    : undefined,`,
    },
  },
  {
    id: 'mobilecoderz',
    title: 'page.nextjs.mobilecoderz.title',
    body: 'page.nextjs.mobilecoderz.body',
    path: '/experience/',
    linkLabel: 'page.nextjs.mobilecoderz.link',
  },
];

const questions: readonly NextjsQuestion[] = [
  { q: 'page.nextjs.faq.versions.q', a: 'page.nextjs.faq.versions.a' },
  { q: 'page.nextjs.faq.appRouter.q', a: 'page.nextjs.faq.appRouter.a' },
  { q: 'page.nextjs.faq.data.q', a: 'page.nextjs.faq.data.a' },
  { q: 'page.nextjs.faq.teams.q', a: 'page.nextjs.faq.teams.a' },
];

export const getNextjsFacts = () => facts;
export const getNextjsCapabilities = () => capabilities;
export const getNextjsProof = () => proof;
export const getNextjsQuestions = () => questions;

/** FAQPage schema for the questions the page shows, word for word. */
export const getNextjsFaqSchema = (locale: Locale) => {
  const pageUrl = `${SITE_URL}${localePrefix(locale)}/${nextjsPage}/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    url: pageUrl,
    inLanguage: localeMeta[locale].htmlLang,
    mainEntity: questions.map(({ q, a }) => ({
      '@type': 'Question',
      name: t(locale, q),
      acceptedAnswer: { '@type': 'Answer', text: t(locale, a) },
    })),
  };
};
