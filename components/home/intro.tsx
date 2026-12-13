import { LocalTime } from "@/components/site/local-time";
import type { Settings } from "@/lib/content/queries";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { CopyEmail } from "./copy-email";

export function Intro({ settings, locale, dict }: { settings: Settings; locale: Locale; dict: Dictionary }) {
  const t = dict.home;
  const firstName = settings.name.split(" ")[0];
  const social = [
    { href: settings.links.github, label: "github" },
    { href: settings.links.x, label: "twitter/x" },
    { href: `https://discord.com/users/${settings.links.discordId}`, label: "discord" },
    { href: `/${locale}/contact`, label: dict.nav.contact.toLocaleLowerCase(locale) },
  ];

  return (
    <header className="space-y-2.5">
      <div>
        <h1 className="text-[14px] text-fg">
          {t.greeting} {firstName}
        </h1>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13px] text-muted sm:text-[14px]">{settings.title}</p>
          <LocalTime locale={locale} city={dict.footer.city} />
        </div>
      </div>

      <p className="pt-1.5 text-fg">
        <span className="text-muted">{t.tldr}</span> {settings.bio}
      </p>

      <div className="space-y-1.5 pt-2.5">
        <div>
          <p className="pb-1 font-notes text-[16px] leading-none text-muted">{t.inbox}</p>
          <CopyEmail email={settings.links.email} labels={t} />
        </div>
        <nav aria-label="Social" className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <p className="text-muted">{t.quickDm}</p>
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("/") ? undefined : "_blank"}
              rel={s.href.startsWith("/") ? undefined : "noopener noreferrer me"}
              className="ink"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
