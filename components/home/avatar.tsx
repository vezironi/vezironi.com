"use client";

import { useEffect, useState } from "react";

/** Discord profile picture via Lanyard, with initials until (or unless) it loads. */
export function Avatar({ discordId, name }: { discordId: string; name: string }) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`https://api.lanyard.rest/v1/users/${discordId}`)
      .then((r) => r.json())
      .then((json: { data?: { discord_user?: { avatar?: string | null } } }) => {
        const hash = json.data?.discord_user?.avatar;
        if (alive && hash) setSrc(`https://cdn.discordapp.com/avatars/${discordId}/${hash}.${hash.startsWith("a_") ? "gif" : "png"}?size=256`);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [discordId]);

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toLocaleUpperCase();

  return (
    <span className="relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-grid shadow-lg ring-4 ring-grid md:size-32">
      <span aria-hidden className="font-mono text-2xl font-bold text-muted md:text-3xl">
        {initials}
      </span>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className="absolute inset-0 aspect-square size-full object-cover" />
      )}
    </span>
  );
}
