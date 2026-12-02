'use client';

import { useEffect, useRef, useState } from 'react';

type Labels = { copy: string; copied: string; copiedStatus: string };

export function CopyEmail({ email, labels }: { email: string; labels: Labels }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // The address stays selectable next to the button.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <button type="button" className="btn btn--outline-light" onClick={copy}>
        {copied ? labels.copied : labels.copy}
      </button>
      <span className="contact__email">{email}</span>
      <p aria-live="polite" className="contact__status" style={{ flexBasis: '100%' }}>
        {copied ? labels.copiedStatus : ''}
      </p>
    </>
  );
}
