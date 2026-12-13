import type { GameProject } from "@/lib/content/queries";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { ShowcaseCard, StatusPill } from "./showcase-card";

const THUMBNAIL_ALT: Record<Locale, (name: string) => string> = {
  tr: (name) => `${name} tanıtım videosu`,
  en: (name) => `${name} showcase video`,
};

export function GameProjects({ games, locale, priority = false }: { games: GameProject[]; locale: Locale; priority?: boolean }) {
  const t = getDictionary(locale).home;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {games.map((g, i) => (
        <ShowcaseCard
          key={g.id}
          href={g.youtubeUrl}
          image={g.thumbnailUrl}
          imageAlt={THUMBNAIL_ALT[locale](g.name)}
          title={g.name}
          status={<StatusPill dot="bg-red-500">{g.store}</StatusPill>}
          description={g.description}
          actions={[{ href: g.youtubeUrl, label: t.watch }, ...(g.tebexUrl ? [{ href: g.tebexUrl, label: "Tebex" }] : [])]}
          priority={priority && i < 2}
        />
      ))}
    </div>
  );
}
