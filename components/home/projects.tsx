import type { Project } from "@/lib/content/queries";
import { Badge, hostname } from "./badge";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <ul className="space-y-3">
      {projects.map((p, i) => (
        <li key={p.id} className="space-y-0.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <Badge name={p.name} index={i} />
              <a href={p.url} target="_blank" rel="noopener" className="ink truncate">
                {p.name}
              </a>
              <span className="hidden truncate text-[13px] text-subtle sm:inline">{hostname(p.url)}</span>
            </div>
            <p className="shrink-0 text-[13px] text-muted sm:text-[14px]">{p.year}</p>
          </div>
          <p className="text-muted">{p.description}</p>
          {p.tech.length > 0 && <p className="text-[13px] text-subtle">- {p.tech.join(", ").toLocaleLowerCase()}</p>}
        </li>
      ))}
    </ul>
  );
}
