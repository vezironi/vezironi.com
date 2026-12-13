import Link from "next/link";
import type { ReactNode } from "react";
import { locales, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { LocaleLink } from "./locale-link";
import { NavLinks } from "./nav-links";
import { ThemeSwitch } from "./theme-switch";

export function Header({
  locale,
  dict,
  hasGallery,
  commandMenu,
}: {
  locale: Locale;
  dict: Dictionary;
  hasGallery: boolean;
  commandMenu?: ReactNode;
}) {
  const links = [
    { href: `/${locale}/blog`, label: dict.nav.blog },
    { href: `/${locale}/games`, label: dict.nav.games },
    ...(hasGallery ? [{ href: `/${locale}/gallery`, label: dict.nav.gallery }] : []),
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];
  const other = locales.find((l) => l !== locale) ?? locale;

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 pb-8 text-[13px] text-muted">
      <Link href={`/${locale}`} aria-label={dict.nav.home} className="font-notes text-[17px] leading-none text-fg transition-colors hover:text-accent">
        vezironi
      </Link>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <NavLinks links={links} />
        <span aria-hidden className="text-line-dashed">
          /
        </span>
        <LocaleLink target={other} label={dict.nav.language} />
        <ThemeSwitch label={dict.nav.theme} />
        {commandMenu}
      </div>
    </header>
  );
}
