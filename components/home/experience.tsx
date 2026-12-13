"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";
import type { Experience as ExperienceItem } from "@/lib/content/queries";

function Row({ item, range, labels }: { item: ExperienceItem; range: string; labels: { ongoing: string; showDetails: string } }) {
  const [open, setOpen] = useState(false);
  const bullets = item.description
    .split(/\n+|(?<=\.)\s+(?=[A-ZÇĞİÖŞÜ])/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <li className="border-dotted border-line [&:not(:last-child)]:border-b">
      <div className="flex flex-col gap-3 rounded-lg px-3 py-4">
        <div className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-line bg-surface p-0.5 shadow-md">
            <span className="flex size-full items-center justify-center rounded-[7px] border border-black/10 bg-white text-sm font-bold text-neutral-900">
              {item.company.charAt(0).toLocaleUpperCase()}
            </span>
          </span>
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="flex flex-wrap items-center gap-2 text-[17px] leading-tight font-bold">
              {item.company}
              {item.end === null && (
                <span className="inline-flex items-center gap-1 rounded-full bg-yellow-400/15 px-2 py-0.5 text-[11px] font-medium text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-400">
                  <span className="size-1.5 rounded-full bg-yellow-500 dark:bg-yellow-400" />
                  {labels.ongoing}
                </span>
              )}
            </span>
            <span className="text-[15px] leading-normal text-muted">{item.role}</span>
          </div>
        </div>
        <div className="pl-14">
          {bullets.length > 0 ? (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={`${labels.showDetails} ${item.company}`}
              className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium tabular-nums"
            >
              {range}
              <ChevronRight className={`size-3.5 text-muted transition-transform duration-300 ${open ? "rotate-90" : "group-hover:translate-x-0.5"}`} aria-hidden />
            </button>
          ) : (
            <span className="text-sm font-medium tabular-nums">{range}</span>
          )}
        </div>
        {bullets.length > 0 && (
          <div className={`grid pl-14 transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden" aria-hidden={!open}>
              <ul className="flex flex-col gap-2 pt-1">
                {bullets.map((b) => (
                  <li key={b} className="flex gap-1.5 text-[13px] leading-relaxed text-muted">
                    <span aria-hidden className="text-muted/70">
                      •
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </li>
  );
}

export function Experience({
  items,
  ranges,
  labels,
}: {
  items: ExperienceItem[];
  /** Pre-formatted date ranges by item id (formatting needs the server-side dictionary). */
  ranges: Record<number, string>;
  labels: { ongoing: string; showDetails: string };
}) {
  return (
    <ul className="flex w-full flex-col">
      {items.map((item) => (
        <Row key={item.id} item={item} range={ranges[item.id]} labels={labels} />
      ))}
    </ul>
  );
}
