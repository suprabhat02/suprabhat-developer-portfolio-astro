import { SITE_URL } from '../config/site';
import { localePrefix, type Locale } from '../i18n/config';
import { t, type MessageKey } from '../i18n/messages';
import { getServices, type ServiceId } from './services';

/**
 * The Next.js development page (`/hire-nextjs-developer/`): one page for the
 * "hire a Next.js developer" search intent. Every claim on it comes from
 * data published elsewhere on the site:
 * - Topsoe portal: `experience.ts` (Topsoe bullets).
 * - react-smart-copy App Router note: `openSource.ts` (SSR section).
 * - MobileCoderz: `experience.ts` (Senior Frontend Developer role).
 * - Engagements: `services.ts`, unchanged; this page only links to them.
 */
export const nextjsPage = 'hire-nextjs-developer' as const;

export interface NextjsEvidence {
  id: 'topsoe' | 'react-smart-copy' | 'mobilecoderz';
  title: MessageKey;
  body: MessageKey;
  /** Path without the locale prefix. */
  path: '/experience/' | '/work/react-smart-copy/';
  linkLabel: MessageKey;
}

const evidence: readonly NextjsEvidence[] = [
  {
    id: 'topsoe',
    title: 'page.nextjs.topsoe.title',
    body: 'page.nextjs.topsoe.body',
    path: '/experience/',
    linkLabel: 'page.nextjs.topsoe.link',
  },
  {
    id: 'react-smart-copy',
    title: 'page.nextjs.smartCopy.title',
    body: 'page.nextjs.smartCopy.body',
    path: '/work/react-smart-copy/',
    linkLabel: 'page.nextjs.smartCopy.link',
  },
  {
    id: 'mobilecoderz',
    title: 'page.nextjs.mobilecoderz.title',
    body: 'page.nextjs.mobilecoderz.body',
    path: '/experience/',
    linkLabel: 'page.nextjs.mobilecoderz.link',
  },
];

/** Existing engagements that apply to a Next.js codebase, in this order. */
const nextjsServiceIds: readonly ServiceId[] = [
  'defined-frontend-project',
  'performance-audit',
  'architecture-review',
  'accessibility-audit',
];

export const getNextjsEvidence = () => evidence;

export const getNextjsServices = (locale: Locale) => {
  const byId = new Map(
    getServices(locale).map((service) => [service.id, service]),
  );
  return nextjsServiceIds.map((id) => {
    const service = byId.get(id);
    if (!service) throw new Error(`Unknown service id: ${id}`);
    return service;
  });
};

/**
 * Service schema for the page: it describes what the page shows (Next.js
 * development by the Person) and lists only the engagements shown on it.
 */
export const getNextjsServiceSchema = (locale: Locale) => {
  const pageUrl = `${SITE_URL}${localePrefix(locale)}/${nextjsPage}/`;
  const servicesUrl = `${SITE_URL}${localePrefix(locale)}/services/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: t(locale, 'schema.nextjsServiceName'),
    serviceType: 'Next.js development',
    description: t(locale, 'page.nextjs.lead'),
    url: pageUrl,
    areaServed: t(locale, 'schema.worldwide'),
    provider: { '@id': `${SITE_URL}/#person` },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t(locale, 'page.nextjs.servicesTitle'),
      itemListElement: getNextjsServices(locale).map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          url: `${servicesUrl}#${service.id}`,
          provider: { '@id': `${SITE_URL}/#person` },
        },
      })),
    },
  };
};
