'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { SunIcon, MoonIcon } from './Icons';
import type { NavDict } from '@/app/i18n/types';

export default function ThemeToggle({ labels }: { labels: NavDict['theme'] }) {
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === 'dark';
  const label = !mounted ? labels.label : isDark ? labels.toLight : labels.toDark;

  return (
    <button
      type="button"
      className="icon-button theme-button"
      aria-label={label}
      title={label}
      disabled={!mounted}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      {isDark ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
    </button>
  );
}
