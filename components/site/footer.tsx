import type { Settings } from "@/lib/content/queries";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { BackToTop } from "./back-to-top";

export function Footer({
  settings,
  dict,
  year,
}: {
  settings: Settings;
  dict: Dictionary;
  locale?: Locale;
  year: number;
  hasGallery?: boolean;
}) {
  return (
    <footer className="mx-auto mt-14 flex w-full max-w-md flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-dashed border-line-dashed px-4 pt-5 pb-10 text-[12px] text-subtle md:px-0">
      <p>
        © {year} {settings.name}
      </p>
      <p className="font-notes text-[15px] leading-none">{dict.footer.builtWith}</p>
      <BackToTop label={dict.footer.backToTop} />
    </footer>
  );
}
