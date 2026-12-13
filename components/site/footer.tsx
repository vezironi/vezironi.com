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
    <footer className="relative z-10 mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 pt-6 pb-12 text-xs text-muted">
      <p>
        © {year} {settings.name}
      </p>
      <p>{dict.footer.builtWith}</p>
      <BackToTop label={dict.footer.backToTop} />
    </footer>
  );
}
