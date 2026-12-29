import type { Metadata } from 'next';
import Image from 'next/image';
import './globals.css';
import { getDictionary, locales } from './i18n';
import { Arrow } from './components/Icons';

export const metadata: Metadata = {
  title: '404 | 田所 佑基 · Yuki Tadokoro',
  robots: { index: false },
};

// This boundary also covers unknown locales, so both return paths are always available.
export default function NotFound() {
  return (
    <html lang="ja">
      <body>
        <main className="wrap missing-page">
          <Image src="/icon.svg" width={60} height={60} unoptimized alt="" />
          <h1>404</h1>
          <div>
            {locales.map((locale) => {
              const { notFound, work } = getDictionary(locale);
              return (
                <section lang={locale} key={locale}>
                  <h2>{notFound.title}</h2>
                  <p>{notFound.text}</p>
                  <a href={'/' + locale + '#projects'} className="text-link">
                    <Arrow direction="left" />
                    {work.all}
                  </a>
                </section>
              );
            })}
          </div>
        </main>
      </body>
    </html>
  );
}
