import type { StackItem } from "@/lib/content/queries";

function Chip({ item }: { item: StackItem }) {
  // Icons are monochrome SVGs tinted with the current text color via CSS mask.
  const mask = `url("${item.iconUrl}") center / contain no-repeat`;
  return (
    <li className="chip">
      <span aria-hidden className="size-4 bg-current" style={{ mask, WebkitMask: mask }} />
      {item.name}
    </li>
  );
}

export function Stack({ tech, tools, labels }: { tech: StackItem[]; tools: StackItem[]; labels: { tech: string; tools: string } }) {
  return (
    <div className="flex flex-col gap-4">
      {[
        { label: labels.tech, items: tech },
        { label: labels.tools, items: tools },
      ].map((group) => (
        <div key={group.label} className="flex flex-col gap-2">
          <h3 className="text-sm font-medium text-muted">{group.label}</h3>
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <Chip key={item.id} item={item} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
