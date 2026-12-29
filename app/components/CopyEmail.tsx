'use client';

import { useState } from 'react';
import type { Dictionary } from '@/app/i18n/types';

export default function CopyEmail({
  email,
  labels,
}: {
  email: string;
  labels: Pick<Dictionary['contact'], 'copy' | 'copied' | 'copyError'>;
}) {
  const [message, setMessage] = useState('');
  async function copyAddress() {
    setMessage('');
    try {
      await navigator.clipboard.writeText(email);
      setMessage(labels.copied);
    } catch {
      setMessage(labels.copyError);
    }
  }
  return (
    <div className="copy-email">
      <button
        className="icon-button"
        type="button"
        onClick={copyAddress}
        onBlur={() => setMessage('')}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setMessage('');
        }}
        aria-label={labels.copy}
        title={labels.copy}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M15 4V3H3v12h1" />
        </svg>
      </button>
      <span role="status" aria-live="polite">
        {message}
      </span>
    </div>
  );
}
