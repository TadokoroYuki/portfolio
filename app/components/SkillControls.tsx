'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { replaceLocation } from '@/app/hooks/useActiveSection';

// Keep the links usable without scripting. With JS, reveal even a previously collapsed
// destination when a visitor follows the same fragment a second time.
export function TrackLink({ target, children }: { target: string; children: ReactNode }) {
  return (
    <a
      href={'#' + target}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const details = document.getElementById(target);
        if (details instanceof HTMLDetailsElement) details.open = true;
      }}
    >
      {children}
    </a>
  );
}

export function TrackSummary({ children }: { children: ReactNode }) {
  return (
    <summary
      onClick={(event) => {
        const details = event.currentTarget.parentElement;
        if (!(details instanceof HTMLDetailsElement)) return;
        const url = new URL(location.href);
        if (!details.open) url.hash = details.id;
        else if (url.hash === '#' + details.id) url.hash = 'skills';
        replaceLocation(url);
      }}
    >
      {children}
    </summary>
  );
}

export function EvidenceFilter({ label }: { label: string }) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const restore = () => {
      if (input.current)
        input.current.checked = new URLSearchParams(location.search).get('evidence') === 'public';
    };
    restore();
    window.addEventListener('popstate', restore);
    window.addEventListener('pageshow', restore);
    return () => {
      window.removeEventListener('popstate', restore);
      window.removeEventListener('pageshow', restore);
    };
  }, []);

  return (
    <label className="filter">
      <input
        name="evidence"
        value="public"
        type="checkbox"
        ref={input}
        onChange={(event) => {
          const url = new URL(location.href);
          if (event.currentTarget.checked) url.searchParams.set('evidence', 'public');
          else url.searchParams.delete('evidence');
          replaceLocation(url);
        }}
      />
      {label}
    </label>
  );
}
