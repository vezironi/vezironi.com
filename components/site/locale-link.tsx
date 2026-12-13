"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { rememberLocale, swapLocale } from "./locale-switcher";

/** Two locales only, so the switch is a single link to the other one. */
export function LocaleLink({ target, label }: { target: Locale; label: string }) {
  const pathname = usePathname();
  return (
    <a
      href={swapLocale(pathname, target)}
      hrefLang={target}
      lang={target}
      aria-label={`${label}: ${target.toUpperCase()}`}
      onClick={() => rememberLocale(target)}
      className="flex size-10 items-center justify-center rounded-full font-mono text-[12px] text-muted uppercase transition-colors hover:text-fg"
    >
      {target}
    </a>
  );
}
