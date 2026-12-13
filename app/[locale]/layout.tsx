import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { env } from "@/lib/env";
import { notFound } from "next/navigation";
import { FlickerGrid } from "@/components/site/flicker-grid";
import { Footer } from "@/components/site/footer";
import { GuncelBantBanner } from "@/components/site/guncel-bant-banner";
import { Header } from "@/components/site/header";
import { ThemeProvider } from "@/components/site/theme-provider";
import { CommandMenu, type CommandItems } from "@/components/site/command-menu";
import { getGallery, getPosts, getProjects, getSettings } from "@/lib/content/queries";
import { isLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import "../globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    metadataBase: new URL(env.siteUrl),
    title: { default: dict.meta.siteTitle, template: "%s — Vezir Oni" },
    description: dict.meta.siteDescription,
    authors: [{ name: "Vezir Oni", url: env.siteUrl }],
    creator: "Vezir Oni",
  };
}

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const [settings, gallery, year, posts, projects] = await Promise.all([
    getSettings(locale),
    getGallery(locale),
    currentYear(),
    getPosts(locale),
    getProjects(locale),
  ]);
  const commandItems: CommandItems = {
    posts: posts.map(({ slug, title }) => ({ slug, title })),
    projects: projects.map(({ name, url }) => ({ name, url })),
    hasGallery: gallery.length > 0,
    email: settings.links.email,
  };

  return (
    <html lang={locale} className={`${geist.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col overflow-x-clip relative font-sans antialiased">
        <ThemeProvider>
          <GuncelBantBanner />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[44px] z-0 h-[200px] overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent)]">
            <FlickerGrid />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-2xl flex-1 px-6 py-12 sm:py-20">
            <Header
              locale={locale}
              dict={dict}
              hasGallery={gallery.length > 0}
              commandMenu={<CommandMenu locale={locale} dict={dict} items={commandItems} />}
            />
            {children}
          </div>
          <Footer settings={settings} dict={dict} locale={locale} year={year} hasGallery={gallery.length > 0} />
        </ThemeProvider>
        {/* The analytics script is served by Vercel only; skip it elsewhere to avoid a 404. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
