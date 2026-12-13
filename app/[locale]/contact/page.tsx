import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contactPageJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { ContactForm } from "@/components/contact/contact-form";
import { Section } from "@/components/site/section";
import { SocialLinks } from "@/components/site/social-links";
import { getSettings } from "@/lib/content/queries";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildMetadata({ locale, path: "/contact", title: dict.meta.contactTitle, description: dict.meta.contactDescription });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const settings = await getSettings(locale);

  return (
    <main className="stagger flex flex-col gap-4">
      <JsonLd data={contactPageJsonLd(dict.meta.contactTitle, locale)} />
      <div className="pb-10">
        <h1 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">{dict.contact.heading}</h1>
        <p className="mt-2 text-muted md:text-lg">{dict.contact.intro}</p>
      </div>
      <Section title={dict.contact.message}>
        <div className="relative">
          <ContactForm labels={dict.contact} />
        </div>
      </Section>
      <Section className="mt-8" title={dict.contact.orReach.replace(/:$/, "")}>
        <SocialLinks links={settings.links} />
      </Section>
    </main>
  );
}
