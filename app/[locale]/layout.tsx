import type { Viewport } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import '../styles/navigation.css';
import '../styles/home.css';
import '../styles/skills.css';
import '../styles/cases.css';
import SkipLink from '@/app/components/SkipLink';
import Navigation from '@/app/components/Navigation';
import ThemeProvider from '@/app/components/ThemeProvider';
import { Arrow, GitHubIcon } from '@/app/components/Icons';
import { portfolioRepo } from '@/app/data/evidence';
import { getDictionary, isLocale, locales } from '@/app/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fffefb' },
    { media: '(prefers-color-scheme: dark)', color: '#161c24' },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="font"
          href="/fonts/cormorant-garamond.woff"
          type="font/woff"
          crossOrigin="anonymous"
        />
        {locale === 'ja' && (
          <link
            rel="preload"
            as="font"
            href="/fonts/shippori-mincho.woff"
            type="font/woff"
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body>
        <ThemeProvider>
          <SkipLink label={dict.skip} />
          <Navigation locale={locale} dict={dict.nav} />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <footer className="site-footer">
            <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <span>© 2026 Yuki Tadokoro</span>
              <a href={portfolioRepo} className="footer-source">
                <GitHubIcon className="size-4" />
                {dict.about.source}
                <Arrow direction="external" />
              </a>
              <a href="#main-content">
                {dict.back}
                <Arrow direction="up" />
              </a>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
