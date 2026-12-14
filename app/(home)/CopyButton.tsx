'use client';

import { useState } from 'react';
import { Icon } from '@/components/icon';
import s from './home.module.css';

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator?.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <button
      type="button"
      className={s.pkgCopy}
      title={`Copy: ${text}`}
      aria-label={copied ? 'Copied' : 'Copy command'}
      onClick={handleCopy}
    >
      <Icon name={copied ? 'check-bold' : 'copy-duotone'} size={15} />
    </button>
  );
}
