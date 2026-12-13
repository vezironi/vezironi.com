"use client";

import { useState } from "react";

export function CopyEmail({ email, labels }: { email: string; labels: { copied: string; copyEmail: string } }) {
  const [copied, setCopied] = useState(false);
  return (
    <span className="inline-flex items-center gap-2">
      <a
        href={`mailto:${email}`}
        onClick={(e) => {
          if (!navigator.clipboard) return;
          e.preventDefault();
          navigator.clipboard.writeText(email).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
          });
        }}
        title={labels.copyEmail}
        className="ink"
      >
        {email}
      </a>
      <span aria-live="polite" className={`font-notes text-[15px] leading-none text-accent transition-opacity duration-200 ${copied ? "opacity-100" : "opacity-0"}`}>
        {copied ? labels.copied : ""}
      </span>
    </span>
  );
}
