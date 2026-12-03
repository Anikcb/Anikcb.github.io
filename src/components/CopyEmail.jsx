import { useState } from 'react';

export default function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button className="btn" type="button" onClick={copy}>
      {copied ? 'Copied ✓' : 'Copy email'}
    </button>
  );
}
