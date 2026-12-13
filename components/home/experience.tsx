import type { Experience as ExperienceItem } from "@/lib/content/queries";
import { formatRange } from "@/lib/format";
import type { Locale } from "@/lib/i18n/config";

export function Experience({ items, locale }: { items: ExperienceItem[]; locale: Locale }) {
  return (
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item.id} className="flex items-baseline justify-between gap-3" title={item.description || undefined}>
          <p className="shrink-0 text-fg">
            - {item.company}
            {item.end === null && <span aria-hidden className="ml-1.5 inline-block size-1.5 -translate-y-px rounded-full bg-accent" />}
          </p>
          <p className="text-right text-[13px] text-muted sm:text-[14px]">
            {item.role} <span className="text-line-dashed">|</span> {formatRange(item.start, item.end, locale)}
          </p>
        </li>
      ))}
    </ul>
  );
}
