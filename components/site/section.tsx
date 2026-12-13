import type { ReactNode } from "react";
import clsx from "clsx";

/** A v3 block: a small handwritten label above plain content. */
export function Section({
  id,
  title,
  meta,
  children,
  className,
}: {
  id?: string;
  title?: string;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Kept for older call sites; v3 sections have no padding of their own. */
  flush?: boolean;
}) {
  return (
    <section id={id} className={clsx("scroll-mt-24 space-y-2", className)}>
      {title && (
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-notes text-[16px] leading-none text-muted">{title}</h2>
          {meta != null && <span className="text-[13px] text-subtle">{meta}</span>}
        </div>
      )}
      {children}
    </section>
  );
}
