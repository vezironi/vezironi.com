"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
      }
      className="flex cursor-pointer items-center gap-1 text-subtle transition-colors hover:text-accent"
    >
      <ArrowUp className="size-3" aria-hidden />
      {label}
    </button>
  );
}
