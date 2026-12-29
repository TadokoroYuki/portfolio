import { isLocale, locales } from '@/app/i18n';
import { socialCard } from '@/app/social-card';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? socialCard(locale) : new Response(null, { status: 404 });
}
