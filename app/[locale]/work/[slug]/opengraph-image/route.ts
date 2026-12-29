import { isLocale, locales } from '@/app/i18n';
import { isProject, projectIds } from '@/app/data/evidence';
import { socialCard } from '@/app/social-card';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.flatMap((locale) => projectIds.map((slug) => ({ locale, slug })));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; slug: string }> }
) {
  const { locale, slug } = await params;
  return isLocale(locale) && isProject(slug)
    ? socialCard(locale, slug)
    : new Response(null, { status: 404 });
}
