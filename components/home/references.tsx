import { Fragment } from "react";
import type { Reference } from "@/lib/content/queries";

export function References({ references }: { references: Reference[] }) {
  return (
    <p className="text-muted">
      {references.map((r, i) => (
        <Fragment key={r.id}>
          {i > 0 && ", "}
          {r.url ? (
            <a href={r.url} target="_blank" rel="noopener" className="ink">
              {r.name}
            </a>
          ) : (
            <span className="text-fg">{r.name}</span>
          )}
        </Fragment>
      ))}
    </p>
  );
}
