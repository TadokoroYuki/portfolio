import type { Metadata } from 'next';
import { getDictionary, type Locale } from './i18n';
import { profile, projects, type ProjectId } from './data/evidence';

const defaultSite = 'https://tdkryk-portfolio.vercel.app';

export function getOrigin(publicUrl?: string, serverUrl?: string) {
  const url = new URL(publicUrl?.trim() || serverUrl?.trim() || defaultSite);
  if (
    !['https:', 'http:'].includes(url.protocol) ||
    url.pathname !== '/' ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error('Set NEXT_PUBLIC_SITE_URL to a site origin, e.g. https://example.com');
  }
  return url.origin;
}

export const origin = getOrigin(process.env.NEXT_PUBLIC_SITE_URL, process.env.SITE_URL);

export function pagePath(locale: Locale, id?: ProjectId) {
  return id ? `/${locale}/work/${id}` : `/${locale}`;
}

export function alternates(id?: ProjectId) {
  const ja = origin + pagePath('ja', id);
  return { ja, en: origin + pagePath('en', id), 'x-default': ja };
}

export function profileSchema(locale: Locale) {
  const { hero, meta } = getDictionary(locale);
  const url = origin + pagePath(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: locale,
    name: meta.title,
    mainEntity: {
      '@type': 'Person',
      name: hero.name,
      jobTitle: hero.role,
      url,
      sameAs: [profile],
    },
  };
}

export function pageMetadata(locale: Locale, id?: ProjectId): Metadata {
  const dict = getDictionary(locale);
  const url = origin + pagePath(locale, id);
  const title = id
    ? `${projects[id].title} — ${dict.work.cases[id].heading} | ${dict.hero.name}`
    : dict.meta.title;
  const description = id ? dict.work.cases[id].summary : dict.meta.description;
  const images = [{ url: `${url}/opengraph-image`, width: 1200, height: 630, alt: title }];
  return {
    metadataBase: new URL(origin),
    title,
    description,
    authors: [{ name: dict.hero.name }],
    alternates: { canonical: url, languages: alternates(id) },
    openGraph: {
      type: 'website',
      title,
      description,
      url,
      images,
      siteName: 'Yuki Tadokoro',
      locale: locale === 'ja' ? 'ja_JP' : 'en_US',
      alternateLocale: locale === 'ja' ? 'en_US' : 'ja_JP',
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
