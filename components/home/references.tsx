import Image from "next/image";
import type { Reference } from "@/lib/content/queries";

export function References({ references }: { references: Reference[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {references.map((r) => {
        const body = (
          <>
            <span className="flex size-5 shrink-0 overflow-hidden rounded-md bg-[#111113]">
              <Image src={r.logoUrl} alt="" width={40} height={40} className="size-full object-contain" />
            </span>
            {r.name}
          </>
        );
        return (
          <li key={r.id}>
            {r.url ? (
              <a href={r.url} target="_blank" rel="noopener" className="chip">
                {body}
              </a>
            ) : (
              <span className="chip">{body}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
