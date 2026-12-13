import Image from "next/image";
import Link from "next/link";
import type { GalleryItem } from "@/lib/content/queries";
import type { Locale } from "@/lib/i18n/config";

export function GalleryStrip({ items, locale }: { items: GalleryItem[]; locale: Locale }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={`/${locale}/gallery`}
            className="group relative block aspect-square overflow-hidden rounded-xl border border-line bg-grid transition-shadow hover:shadow-md"
          >
            <Image
              src={item.imageUrl}
              alt={item.caption ?? ""}
              fill
              sizes="(min-width: 640px) 210px, 50vw"
              className="object-cover transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
