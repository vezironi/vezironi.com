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
    <>
      {/* Page controls float in the top-right corner, as on a single-page portfolio. */}
      <div className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-30 flex items-center rounded-full border border-line bg-bg/70 px-1 backdrop-blur">
        {commandMenu}
        <LocaleLink target={other} label={dict.nav.language} />
        <ThemeSwitch label={dict.nav.theme} />
      </div>
      <header className="mb-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-muted sm:mb-16">
        <Link href={`/${locale}`} aria-label={dict.nav.home} className="font-mono text-sm font-bold tracking-tight text-fg">
          VO
        </Link>
        <NavLinks links={links} />
      </header>
    </>
  );
}
