import { ArrowUpRight } from "lucide-react";
import type { Package } from "@/lib/content/queries";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { NpmPackage } from "@/lib/npm";
import { CopyCommand } from "./copy-command";

function NpmIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" />
    </svg>
  );
}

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
    <div className="grid gap-3">
      {packages.map((p) => {
        const live = npm[p.name] ?? null;
        const command = `npm i ${p.name}`;
        const npmUrl = `https://www.npmjs.com/package/${p.name}`;
        const links = [
          p.homepageUrl && { href: p.homepageUrl, label: labels.docs },
          p.repoUrl && { href: p.repoUrl, label: "GitHub" },
          { href: npmUrl, label: "npm" },
        ].filter((l): l is { href: string; label: string } => Boolean(l));
        return (
          <div key={p.id} className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 transition-shadow hover:shadow-md">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-line bg-[#cb3837] text-white shadow-md">
                <NpmIcon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <a href={npmUrl} target="_blank" rel="noopener" className="truncate font-mono text-sm font-semibold hover:underline hover:underline-offset-4">
                    {p.name}
                  </a>
                  {live && <span className="tag">v{live.version}</span>}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">{p.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-line bg-grid/50 py-1 pr-1 pl-3 font-mono text-[12px]">
              <span aria-hidden className="text-muted select-none">
                $
              </span>
              <code className="min-w-0 flex-1 truncate">{command}</code>
              <CopyCommand command={command} label={labels.copy} />
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              {live?.license && <span>{live.license}</span>}
              {live?.weeklyDownloads ? (
                <span>
                  {live.weeklyDownloads.toLocaleString(locale)} {labels.weeklyDownloads}
                </span>
              ) : null}
              <span className="ml-auto flex items-center gap-3">
                {links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-medium transition-colors hover:text-fg">
                    {l.label}
                    <ArrowUpRight className="size-3" aria-hidden />
                  </a>
                ))}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
