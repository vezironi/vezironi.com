"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {links.map((l) => {
        const active = isActivePath(pathname, l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`underline-offset-4 transition-colors hover:text-accent hover:underline ${active ? "text-fg underline decoration-accent" : ""}`}
          >
            {l.label.toLocaleLowerCase()}
          </Link>
        );
      })}
    </nav>
  );
}
