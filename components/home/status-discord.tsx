"use client";

import { useEffect, useState } from "react";
import { parseLanyard, type DiscordStatus, type Presence } from "@/lib/lanyard";

const DOT: Record<DiscordStatus, string> = {
  online: "bg-[#23a55a]",
  idle: "bg-[#f0b232]",
  dnd: "bg-[#f23f43]",
  offline: "bg-subtle",
};

/** Live Discord presence via Lanyard: REST for the first paint, WebSocket for updates. */
function usePresence(userId: string): Presence | undefined {
  const [presence, setPresence] = useState<Presence | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    let socket: WebSocket | null = null;
    let heartbeat: ReturnType<typeof setInterval> | undefined;
    let poll: ReturnType<typeof setInterval> | undefined;

    const fetchRest = async () => {
      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
        const json = await res.json();
        if (alive) setPresence(parseLanyard(json));
      } catch {
        if (alive) setPresence((p) => p ?? { status: "offline", activity: null });
      }
    };

    const startPolling = () => {
      if (poll) return;
      poll = setInterval(fetchRest, 60_000);
    };

    fetchRest();
    try {
      socket = new WebSocket("wss://api.lanyard.rest/socket");
      socket.onmessage = (event) => {
        const msg = JSON.parse(event.data as string) as { op: number; t?: string; d?: unknown };
        if (msg.op === 1) {
          const interval = (msg.d as { heartbeat_interval: number }).heartbeat_interval;
          socket?.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userId } }));
          heartbeat = setInterval(() => socket?.send(JSON.stringify({ op: 3 })), interval);
        } else if (msg.op === 0 && (msg.t === "INIT_STATE" || msg.t === "PRESENCE_UPDATE") && alive) {
          setPresence(parseLanyard(msg.d));
        }
      };
      socket.onerror = startPolling;
      socket.onclose = startPolling;
    } catch {
      startPolling();
    }

    return () => {
      alive = false;
      clearInterval(heartbeat);
      clearInterval(poll);
      if (socket) {
        socket.onclose = null;
        socket.close();
      }
    };
  }, [userId]);

  return presence;
}

export function DiscordCard({
  userId,
  username,
  labels,
}: {
  userId: string;
  username: string;
  labels: Record<DiscordStatus | "noActivity", string>;
}) {
  const presence = usePresence(userId);
  const status = presence?.status ?? "offline";

  return (
    <div className="flex items-baseline justify-between gap-3" aria-busy={presence === undefined}>
      <p className="flex shrink-0 items-center gap-1.5">
        -{" "}
        <a href={`https://discord.com/users/${userId}`} target="_blank" rel="noopener" className="ink" title={username}>
          discord
        </a>
        <span aria-hidden className={`size-2 rounded-full ${DOT[status]}`} />
        <span className="text-[13px] text-muted">{presence ? labels[status].toLocaleLowerCase() : "…"}</span>
      </p>
      <p className="min-w-0 truncate text-right text-[13px] text-muted sm:text-[14px]">{presence?.activity ?? labels.noActivity}</p>
    </div>
  );
}
