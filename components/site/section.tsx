import type { ReactNode } from "react";
import clsx from "clsx";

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
  /** Kept for older call sites; sections have no padding of their own. */
  flush?: boolean;
}) {
  return (
    <section id={id} className={clsx("flex scroll-mt-8 flex-col gap-y-4", className)}>
      {title && (
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold">{title}</h2>
          {meta != null && <span className="text-sm text-muted">{meta}</span>}
        </div>
      )}
      {children}
    </section>
  );
}
