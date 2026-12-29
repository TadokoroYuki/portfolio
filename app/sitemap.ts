import type { MetadataRoute } from 'next';
import { locales } from './i18n';
import { projectIds } from './data/evidence';
import { alternates, origin, pagePath } from './seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return [undefined, ...projectIds].flatMap((id) =>
    locales.map((locale) => ({
      url: origin + pagePath(locale, id),
      alternates: { languages: alternates(id) },
    }))
  );
}
