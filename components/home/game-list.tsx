import type { GameProject } from "@/lib/content/queries";

/** Compact list for the home page; /games keeps the video grid. */
export function GameList({ games }: { games: GameProject[] }) {
  return (
    <ul className="space-y-2">
      {games.map((g) => (
        <li key={g.id} className="space-y-0.5">
          <div className="flex items-baseline justify-between gap-3">
            <p className="min-w-0 truncate">
              -{" "}
              <a href={g.youtubeUrl} target="_blank" rel="noopener" className="ink">
                {g.name}
              </a>
            </p>
            <p className="flex shrink-0 items-baseline gap-2 text-[13px] text-muted sm:text-[14px]">
              {g.store}
              {g.tebexUrl && (
                <a href={g.tebexUrl} target="_blank" rel="noopener" className="ink text-[13px]">
                  tebex
                </a>
              )}
            </p>
          </div>
          {g.description && <p className="line-clamp-2 pl-3 text-[13px] text-muted">{g.description}</p>}
        </li>
      ))}
    </ul>
  );
}
