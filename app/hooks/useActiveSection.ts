'use client';

import { useEffect, useState } from 'react';
import { sections, type Section } from '@/app/i18n/types';

type Active = Section | 'home';

const locationChanged = 'portfolio:location';

// replaceState doesn't emit hashchange or popstate. Keep both locale URLs in sync.
export function replaceLocation(url: URL) {
  if (url.href === location.href) return;
  history.replaceState(history.state, '', url.href);
  window.dispatchEvent(new Event(locationChanged));
}

// Preserve explicit fragments, including on the first paint and during smooth anchor scrolling.
// A scroll may replace the fragment only after a manual scroll gesture, never on hydration.
export function useActiveSection(pathname: string, onHome: boolean) {
  const [active, setActive] = useState<Active>(onHome ? 'home' : 'projects');
  const [suffix, setSuffix] = useState('');

  useEffect(() => {
    let manual = false;
    let timer: ReturnType<typeof setTimeout>;
    let frame = 0;
    const sync = () => {
      manual = false;
      setSuffix(location.search + location.hash);
    };
    const restore = () => {
      sync();
      const target = document.getElementById(location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
    };
    restore();

    // Reloading mid-scroll can restore the previous viewport, above the fragment.
    // Leave back/forward restoration and subsequent user navigation to the browser.
    const initialHash = location.hash;
    const navigation = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;
    const align = requestAnimationFrame(() => {
      if (
        !initialHash ||
        manual ||
        location.hash !== initialHash ||
        navigation?.type === 'back_forward'
      )
        return;
      document.getElementById(initialHash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    });
    window.addEventListener('hashchange', restore);
    window.addEventListener('popstate', restore);
    window.addEventListener('pageshow', restore);
    window.addEventListener(locationChanged, sync);

    const markManual = () => {
      manual = true;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
      if (
        event.target instanceof Element &&
        event.target.closest('input, button, summary, textarea, select')
      )
        return;
      if (['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End', ' '].includes(event.key))
        markManual();
    };
    const current = (): Active => {
      if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) {
        // A short, filtered track can share the last viewport with Contact.
        if (!manual && location.hash.startsWith('#skills')) {
          const bounds = document.getElementById(location.hash.slice(1))?.getBoundingClientRect();
          if (bounds && bounds.top >= 0 && bounds.top < innerHeight) return 'skills';
        }
        return 'contact';
      }
      const threshold = Math.min(innerHeight * 0.35, 200);
      let id: Active = 'home';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= threshold) id = section;
      }
      return id;
    };
    const measure = () => {
      frame = 0;
      setActive(current());
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
      if (!manual) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!manual) return;
        const section = current();
        const selected = document.getElementById(location.hash.slice(1));
        if (section === 'skills' && selected instanceof HTMLDetailsElement) {
          const { top, bottom } = selected.getBoundingClientRect();
          if (top < innerHeight && bottom > 100) {
            manual = false;
            return;
          }
        }
        const hash = '#' + section;
        if (location.hash !== hash) history.replaceState(history.state, '', hash);
        sync();
      }, 180);
    };
    if (onHome) {
      measure();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', measure);
      window.addEventListener('wheel', markManual, { passive: true });
      window.addEventListener('touchmove', markManual, { passive: true });
      window.addEventListener('keydown', onKey);
    } else setActive('projects');

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(align);
      window.removeEventListener('hashchange', restore);
      window.removeEventListener('pageshow', restore);
      window.removeEventListener('popstate', restore);
      window.removeEventListener(locationChanged, sync);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      window.removeEventListener('wheel', markManual);
      window.removeEventListener('touchmove', markManual);
      window.removeEventListener('keydown', onKey);
    };
  }, [pathname, onHome]);

  return { active, suffix };
}
