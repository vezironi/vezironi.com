import Link from "next/link";
import { FlickerGrid } from "@/components/site/flicker-grid";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export function ContactCta({ locale, email, labels }: { locale: Locale; email: string; labels: Dictionary["home"] }) {
  return (
    <section id="contact" className="pt-4">
      <div className="relative rounded-xl border border-line p-10">
        <div className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 rounded-xl border border-line bg-fg px-4 py-1">
          <span className="text-sm font-medium text-bg">{labels.contactBadge}</span>
        </div>
        <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 overflow-hidden rounded-xl [mask-image:linear-gradient(to_bottom,black,transparent)]">
          <FlickerGrid />
        </div>
        <div className="relative flex flex-col items-center gap-4 text-center">
          <h2 className="text-3xl font-bold tracking-[-0.02em] sm:text-5xl">{labels.getInTouch}</h2>
          <p className="mx-auto max-w-lg text-balance text-muted">
            {labels.contactText}{" "}
            <Link href={`/${locale}/contact`} className="text-accent underline-offset-4 hover:underline">
              {labels.contactLink}
            </Link>{" "}
            {labels.contactOr}{" "}
            <a href={`mailto:${email}`} className="text-accent underline-offset-4 hover:underline">
              {email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
