import type { Project } from "@/lib/content/queries";
import type { Locale } from "@/lib/i18n/config";
import { ShowcaseCard, StatusPill } from "./showcase-card";

const SCREENSHOT_ALT: Record<Locale, (name: string) => string> = {
  tr: (name) => `${name} ekran görüntüsü`,
  en: (name) => `${name} screenshot`,
};

export function Projects({ projects, locale, labels }: { projects: Project[]; locale: Locale; labels: { live: string; viewProject: string } }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {projects.map((p, i) => (
        <ShowcaseCard
          key={p.id}
          href={p.url}
          image={p.screenshotUrl}
          imageAlt={SCREENSHOT_ALT[locale](p.name)}
          title={p.name}
          status={<StatusPill>{labels.live}</StatusPill>}
          description={p.description}
          tags={p.tech}
          actions={[{ href: p.url, label: labels.viewProject }]}
          priority={i < 2}
        />
      ))}
    </div>
  );
}
