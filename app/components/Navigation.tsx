'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';
import { useActiveSection } from '@/app/hooks/useActiveSection';
import { locales, sections, type Locale, type NavDict } from '@/app/i18n/types';

export default function Navigation({ locale, dict }: { locale: Locale; dict: NavDict }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const home = '/' + locale;
  const onHome = pathname === home;
  const prefix = onHome ? '' : home;
  const { active, suffix } = useActiveSection(pathname, onHome);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    // Closing follows the rendered breakpoint, including text-only zoom.
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === 0) setOpen(false);
    });
    if (toggle.current) observer.observe(toggle.current);
    document.addEventListener('keydown', escape);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      observer.disconnect();
      document.removeEventListener('keydown', escape);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, [open]);

  const links = sections.map((id) => (
    <li key={id}>
      <a
        href={prefix + '#' + id}
        onClick={() => setOpen(false)}
        aria-current={active === id ? 'location' : undefined}
      >
        {dict.items[id]}
      </a>
    </li>
  ));

  return (
    <header className="site-header">
      <nav ref={nav} className="wrap nav-bar" aria-label={dict.label}>
        <a
          className="brand"
          href={prefix + '#home'}
          aria-label={dict.home}
          onClick={() => setOpen(false)}
        >
          <Image width={60} height={48} src="/icon.svg" alt="" unoptimized />
        </a>
        <ul className="nav-links desktop-nav">{links}</ul>
        <div className="nav-tools">
          <div className="languages" translate="no" role="group" aria-label={dict.language}>
            {locales.map((target) => (
              <a
                key={target}
                lang={target}
                hrefLang={target}
                href={'/' + target + pathname.slice(home.length) + suffix}
                aria-current={target === locale ? 'page' : undefined}
                aria-label={target === 'ja' ? 'JA · 日本語' : 'EN · English'}
              >
                {target.toUpperCase()}
              </a>
            ))}
          </div>
          <ThemeToggle labels={dict.theme} />
          <button
            ref={toggle}
            className="icon-button menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? dict.close : dict.open}
            onClick={() => setOpen((value) => !value)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              aria-hidden="true"
            >
              <path d={open ? 'M5 5l14 14M19 5 5 19' : 'M3 6h18M3 12h18M3 18h18'} />
            </svg>
          </button>
        </div>
        <ul id="mobile-navigation" className="nav-links mobile-nav" data-open={open}>
          {links}
        </ul>
      </nav>
    </header>
  );
}
