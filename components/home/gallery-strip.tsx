import Image from "next/image";
import Link from "next/link";
import type { GalleryItem } from "@/lib/content/queries";
import type { Locale } from "@/lib/i18n/config";

export function GalleryStrip({ items, locale }: { items: GalleryItem[]; locale: Locale }) {
  return (
    <ul className="grid grid-cols-3 gap-1.5">
      {items.map((item, i) => (
        <li key={item.id} className={i % 2 ? "rotate-[1.2deg]" : "-rotate-[1.2deg]"}>
          <Link
            href={`/${locale}/gallery`}
            className="group relative block aspect-square overflow-hidden rounded-[6px] bg-grid shadow-[0_2px_6px_rgba(15,23,42,0.12)] ring-1 ring-line transition-transform duration-300 hover:z-10 hover:scale-[1.06] hover:rotate-0"
          >
            <Image
              src={item.imageUrl}
              alt={item.caption ?? ""}
              fill
              sizes="150px"
              className="object-cover grayscale-[35%] transition-[filter] duration-300 group-hover:grayscale-0"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
