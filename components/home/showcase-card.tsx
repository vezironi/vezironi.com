import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

/** Project-style card: a screenshot framed like a window rising from a dotted backdrop, then text. */
export function ShowcaseCard({
  href,
  image,
  imageAlt,
  title,
  status,
  description,
  tags,
  actions,
  priority = false,
}: {
  href: string;
  image: string | null;
  imageAlt: string;
  title: string;
  status?: ReactNode;
  description: string;
  tags?: string[];
  actions: { href: string; label: string }[];
  priority?: boolean;
}) {
  const shown = tags?.slice(0, 4) ?? [];
  const extra = (tags?.length ?? 0) - shown.length;
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-shadow hover:shadow-md">
      <a href={href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden>
        <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-line bg-[radial-gradient(var(--line-dashed)_1px,transparent_1px)] [background-size:10px_10px]">
          <span className="absolute bottom-0 left-1/2 z-[2] h-[86%] w-[90%] origin-bottom -translate-x-1/2 overflow-hidden rounded-t-[8px] border border-b-0 border-line bg-bg shadow-[0_-4px_16px_rgba(0,0,0,0.12)] transition-[translate,scale] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.03] motion-reduce:transition-none">
            {image && <Image src={image} alt={imageAlt} fill sizes="(min-width: 640px) 300px, 90vw" className="object-cover object-top" priority={priority} />}
          </span>
        </div>
      </a>
      <div className="flex flex-1 flex-col gap-2 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-sm leading-snug font-semibold">{title}</h3>
          {status}
        </div>
        <p className="line-clamp-2 flex-1 text-xs leading-relaxed text-muted">{description}</p>
        {shown.length > 0 && (
          <div className="flex flex-wrap items-center gap-1">
            {shown.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
            {extra > 0 && <span className="text-[10px] text-muted">+{extra}</span>}
          </div>
        )}
        <div className="flex items-center justify-end gap-3 pt-1">
          {actions.map((a) => (
            <a key={a.href} href={a.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-fg">
              {a.label}
              <ArrowUpRight className="size-3" aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StatusPill({ children, dot = "bg-emerald-500" }: { children: ReactNode; dot?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line/60 bg-grid px-1.5 py-px text-[10px] font-medium">
      <span className={`size-1.5 rounded-full ${dot}`} />
      {children}
    </span>
  );
}
