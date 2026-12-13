"use client";

import { useEffect, useState } from "react";
import type { NowPlaying } from "@/lib/spotify";

const POLL_MS = 30_000;

function SpotifyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.5 17.3a.75.75 0 0 1-1 .25c-2.8-1.7-6.4-2.1-10.6-1.2a.75.75 0 1 1-.33-1.46c4.6-1 8.6-.6 11.7 1.4.36.2.47.67.25 1.02Zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.2-2-8.1-2.55-11.9-1.4a.94.94 0 1 1-.54-1.8c4.3-1.3 9.7-.68 13.4 1.6.44.27.58.85.31 1.29Zm.13-3.4C15.24 8.37 8.88 8.16 5.2 9.28a1.12 1.12 0 1 1-.65-2.15c4.23-1.28 11.26-1.03 15.7 1.6a1.12 1.12 0 0 1-1.15 1.93Z" />
    </svg>
  );
}

function format(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function SpotifyCard({ labels }: { labels: { nowPlaying: string; lastPlayed: string; notListening: string } }) {
  const [data, setData] = useState<NowPlaying | undefined>(undefined);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/spotify", { cache: "no-store" });
        const json = (await res.json()) as NowPlaying;
        if (!alive) return;
        setData(json);
        setProgress(json?.progressMs ?? 0);
      } catch {
        if (alive) setData(null);
      }
    };
    load();
    const id = setInterval(load, POLL_MS);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const playing = data?.state === "playing";
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setProgress((p) => p + 1000), 1000);
    return () => clearInterval(id);
  }, [playing]);

  const duration = data?.durationMs ?? 0;
  const label = data === undefined ? "…" : !data ? labels.notListening : playing ? labels.nowPlaying : labels.lastPlayed;

  const body = (
    <>
      <span className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-line bg-grid shadow-md">
        {data?.albumArt ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={data.albumArt} alt="" width={48} height={48} className="size-full object-cover" />
        ) : (
          <SpotifyIcon className="size-6 text-[#1db954]" />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[10px] font-medium text-muted">
          <span className="inline-flex items-center gap-1 rounded-full border border-line/60 bg-grid px-1.5 py-px">
            <SpotifyIcon className={`size-2.5 ${playing ? "text-[#1db954]" : ""}`} />
            {label}
          </span>
          {playing && (
            <span aria-hidden className="flex h-2.5 items-end gap-[2px]">
              {[0, 1, 2].map((i) => (
                <span key={i} className="w-[2px] animate-pulse bg-[#1db954]" style={{ height: `${50 + i * 25}%`, animationDelay: `${i * 150}ms` }} />
              ))}
            </span>
          )}
        </span>
        <span className="mt-0.5 block truncate text-sm font-semibold">{data ? data.title : "Spotify"}</span>
        <span className="block truncate text-xs text-muted">{data ? data.artists : "—"}</span>
        {playing && duration > 0 && (
          <span aria-hidden className="mt-1.5 flex items-center gap-2 font-mono text-[10px] text-muted">
            {format(Math.min(progress, duration))}
            <span className="h-1 flex-1 overflow-hidden rounded-full bg-grid">
              <span className="block h-full bg-[#1db954] transition-[width] duration-1000 ease-linear" style={{ width: `${Math.min(100, (progress / duration) * 100)}%` }} />
            </span>
            {format(duration)}
          </span>
        )}
      </span>
    </>
  );

  const cls = "flex items-center gap-3 rounded-xl border border-line bg-surface p-3";
  return data ? (
    <a href={data.url} target="_blank" rel="noopener" className={`${cls} transition-shadow hover:shadow-md`}>
      {body}
    </a>
  ) : (
    <div className={cls} aria-busy={data === undefined}>
      {body}
    </div>
  );
}
