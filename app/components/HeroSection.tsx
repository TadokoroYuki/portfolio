import Image from 'next/image';
import { profile } from '@/app/data/evidence';
import type { Dictionary, Locale } from '@/app/i18n';
import { Arrow, GitHubIcon } from './Icons';

export default function HeroSection({
  dict,
  locale,
}: {
  dict: Dictionary['hero'];
  locale: Locale;
}) {
  return (
    <section id="home" className="hero wrap" aria-labelledby="name" tabIndex={-1}>
      <div className="hero-copy">
        <p className="hero-role">{dict.role}</p>
        <div className="byline">
          <h1 id="name" translate="no">
            {dict.name}
          </h1>
          {locale === 'ja' && (
            <span className="roman-name" translate="no" lang="en">
              Yuki Tadokoro
            </span>
          )}
        </div>
        <p className="hero-intro">{dict.intro}</p>
        <div className="hero-links">
          <a href="#projects" className="text-link">
            {dict.work}
            <Arrow direction="down" />
          </a>
          <a href={profile} className="text-link">
            <GitHubIcon className="size-[1.1rem]" />
            GitHub
            <Arrow direction="external" />
          </a>
        </div>
      </div>
      <Image
        className="landscape"
        src="/art/fuji.svg"
        alt={dict.scene}
        width={560}
        height={336}
        unoptimized
        priority
      />
    </section>
  );
}
