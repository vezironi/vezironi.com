import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, personJsonLd } from "@/lib/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/home/contact-cta";
import { Experience } from "@/components/home/experience";
import { GalleryStrip } from "@/components/home/gallery-strip";
import { GameProjects } from "@/components/home/game-projects";
import { GitHubGraph } from "@/components/home/github-graph";
import { Intro } from "@/components/home/intro";
import { PostList } from "@/components/home/latest-posts";
import { Packages } from "@/components/home/packages";
import { Projects } from "@/components/home/projects";
import { References } from "@/components/home/references";
import { Stack } from "@/components/home/stack";
import { DiscordCard } from "@/components/home/status-discord";
import { SpotifyCard } from "@/components/home/status-spotify";
import { Section } from "@/components/site/section";
import { getExperiences, getGallery, getGameProjects, getPackages, getPosts, getProjects, getReferences, getSettings, getStack } from "@/lib/content/queries";
import { formatRange } from "@/lib/format";
import { getContributions } from "@/lib/github";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getNpmPackage } from "@/lib/npm";

/** Game projects shown on the home page; the rest are on /games. */
const HOME_GAMES = 6;
/** Photos shown on the home page; the rest are on /gallery. */
const HOME_PHOTOS = 6;

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    ...buildMetadata({ locale, path: "", title: dict.meta.siteTitle, description: dict.meta.siteDescription }),
    title: { absolute: dict.meta.siteTitle },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const t = dict.home;
  const [settings, projects, games, packages, references, experiences, stack, posts, gallery, contributions] = await Promise.all([
    getSettings(locale),
    getProjects(locale),
    getGameProjects(locale),
    getPackages(locale),
    getReferences(),
    getExperiences(locale),
    getStack(),
    getPosts(locale, { limit: 3 }),
    getGallery(locale),
    getContributions("vezironi"),
  ]);
  const npm = Object.fromEntries(await Promise.all(packages.map(async (p) => [p.name, await getNpmPackage(p.name)] as const)));
  const seeAll = (href: string) => (
    <Link href={href} className="transition-colors hover:text-fg">
      {t.seeAll} →
    </Link>
  );
  const ranges = Object.fromEntries(experiences.map((e) => [e.id, formatRange(e.start, e.end, locale)]));

  return (
    <main className="stagger flex min-h-dvh flex-col gap-14">
      <JsonLd data={personJsonLd(settings, locale)} />
      <Intro settings={settings} locale={locale} dict={dict} />
      <Section id="status" title={t.now}>
        <div className="grid gap-3 sm:grid-cols-2">
          <DiscordCard userId={settings.links.discordId} username={settings.links.discord} labels={dict.status} />
          <SpotifyCard labels={dict.status} />
        </div>
      </Section>
      {experiences.length > 0 && (
        <Section id="work" title={t.experience}>
          <Experience items={experiences} ranges={ranges} labels={t} />
        </Section>
      )}
      {projects.length > 0 && (
        <Section id="projects" title={t.projects}>
          <Projects projects={projects} locale={locale} labels={t} />
        </Section>
      )}
      {games.length > 0 && (
        <Section id="games" title={t.games} meta={games.length > HOME_GAMES ? seeAll(`/${locale}/games`) : null}>
          <GameProjects games={games.slice(0, HOME_GAMES)} locale={locale} />
        </Section>
      )}
      {packages.length > 0 && (
        <Section id="packages" title={t.packages}>
          <Packages packages={packages} npm={npm} locale={locale} labels={dict.packages} />
        </Section>
      )}
      <Section id="github-activity" title={t.github}>
        <div className="flex flex-col gap-4 rounded-xl border border-line p-6">
          <GitHubGraph
            data={contributions}
            locale={locale}
            labels={{ total: t.githubTotal, unavailable: dict.sections.githubUnavailable }}
            profileUrl={settings.links.github}
          />
        </div>
      </Section>
      <Section id="skills" title={t.stack}>
        <Stack tech={stack.tech} tools={stack.tools} labels={{ tech: t.tech, tools: t.tools }} />
      </Section>
      {references.length > 0 && (
        <Section id="references" title={t.references}>
          <References references={references} />
        </Section>
      )}
      {gallery.length > 0 && (
        <Section id="gallery" title={t.gallery} meta={seeAll(`/${locale}/gallery`)}>
          <GalleryStrip items={gallery.slice(0, HOME_PHOTOS)} locale={locale} />
        </Section>
      )}
      <Section id="blog" title={t.blog} meta={seeAll(`/${locale}/blog`)}>
        <PostList posts={posts} locale={locale} empty={dict.blog.empty} />
      </Section>
      <ContactCta locale={locale} email={settings.links.email} labels={t} />
    </main>
  );
}
