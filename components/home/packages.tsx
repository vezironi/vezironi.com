import type { Package } from "@/lib/content/queries";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { NpmPackage } from "@/lib/npm";
import { CopyCommand } from "./copy-command";

export function Packages({
  packages,
  npm,
  locale,
  labels,
}: {
  packages: Package[];
  npm: Record<string, NpmPackage | null>;
  locale: Locale;
  labels: Dictionary["packages"];
}) {
  return (
    <ul className="space-y-3">
      {packages.map((p) => {
        const live = npm[p.name] ?? null;
        const command = `npm i ${p.name}`;
        const npmUrl = `https://www.npmjs.com/package/${p.name}`;
        const links = [
          p.homepageUrl && { href: p.homepageUrl, label: labels.docs.toLocaleLowerCase(locale) },
          p.repoUrl && { href: p.repoUrl, label: "github" },
          { href: npmUrl, label: "npm" },
        ].filter((l): l is { href: string; label: string } => Boolean(l));
        return (
          <li key={p.id} className="space-y-1">
            <div className="flex items-baseline justify-between gap-3">
              <a href={npmUrl} target="_blank" rel="noopener" className="ink min-w-0 truncate font-mono text-[13px]">
                {p.name}
              </a>
              <p className="shrink-0 text-[13px] text-muted">
                {live && `v${live.version}`}
                {live?.weeklyDownloads ? ` · ${live.weeklyDownloads.toLocaleString(locale)} ${labels.weeklyDownloads}` : ""}
              </p>
            </div>
            <p className="text-muted">{p.description}</p>
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-1.5 rounded-md bg-grid py-0.5 pr-0.5 pl-2 font-mono text-[12px]">
                <span aria-hidden className="text-subtle select-none">
                  $
                </span>
                <code className="truncate">{command}</code>
                <CopyCommand command={command} label={labels.copy} />
              </div>
              <p className="flex shrink-0 gap-3 text-[13px]">
                {links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener" className="ink">
                    {l.label}
                  </a>
                ))}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
