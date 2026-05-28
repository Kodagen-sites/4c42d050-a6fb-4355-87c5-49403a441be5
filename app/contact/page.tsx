import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import { FadeUp } from "@/components/motion";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import { resolveImage } from "@/lib/image-fallback";

export const metadata: Metadata = {
  title: "Contact",
  description: siteConfig.contact.intro,
  alternates: { canonical: "/contact" },
};

const navy = siteConfig.brand.accent;

export default function ContactPage() {
  const { contact } = siteConfig;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    contact.mapQuery
  )}&output=embed`;

  return (
    <>
      <PageHero
        eyebrow={contact.eyebrow}
        title={contact.title}
        image={resolveImage({ src: img("section-about"), brandColor: navy })}
        intro={contact.intro}
      />

      <section className="tone-cream section-pad">
        <div className="container-content grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <FadeUp>
            <ContactForm />
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="space-y-8">
              <div>
                <div className="eyebrow text-navy/70">Email</div>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-2 block font-display text-xl hover:underline"
                >
                  {contact.email}
                </a>
              </div>
              <div>
                <div className="eyebrow text-navy/70">Phone</div>
                <a
                  href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                  className="mt-2 block font-display text-xl hover:underline"
                >
                  {contact.phone}
                </a>
              </div>
              <div>
                <div className="eyebrow text-navy/70">Office</div>
                <p className="mt-2 leading-relaxed muted">{contact.address}</p>
              </div>
              <div>
                <div className="eyebrow text-navy/70">Hours</div>
                <p className="mt-2 muted">{contact.hours}</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="tone-sand">
        <div className="h-[420px] w-full">
          <iframe
            title={`Map to ${siteConfig.company.name}`}
            src={mapSrc}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
