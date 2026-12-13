import type { StackItem } from "@/lib/content/queries";

function Item({ item }: { item: StackItem }) {
  // Icons are monochrome SVGs tinted with the current text color via CSS mask.
  const mask = `url("${item.iconUrl}") center / contain no-repeat`;
  return (
    <li className="inline-flex items-center gap-1.5 text-fg">
      <span aria-hidden className="size-3 bg-subtle" style={{ mask, WebkitMask: mask }} />
      {item.name.toLocaleLowerCase()}
    </li>
  );
}

export function Stack({ tech, tools, labels }: { tech: StackItem[]; tools: StackItem[]; labels: { tech: string; tools: string } }) {
  return (
    <div className="space-y-1.5">
      {[
        { label: labels.tech, items: tech },
        { label: labels.tools, items: tools },
      ].map((group) => (
        <ul key={group.label} className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
          <li className="text-muted">{group.label}</li>
          {group.items.map((item) => (
            <Item key={item.id} item={item} />
          ))}
        </ul>
      ))}
    </div>
  );
}
