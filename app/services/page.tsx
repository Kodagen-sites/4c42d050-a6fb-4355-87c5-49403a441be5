import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ServiceCard from "@/components/ServiceCard";
import { FadeUp, StaggerChildren, CardTiltLayer, MagneticButton } from "@/components/motion";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import { resolveImage } from "@/lib/image-fallback";

export const metadata: Metadata = {
  title: "Services",
  description: siteConfig.servicesIntro,
  alternates: { canonical: "/services" },
};

const navy = siteConfig.brand.accent;

export default function ServicesPage() {
  const { services, servicesHeading, servicesIntro, ctaBlock } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow="Platform capabilities"
        title={servicesHeading}
        image={resolveImage({ src: img("section-overview"), brandColor: navy })}
        intro={servicesIntro}
      />

      <section className="tone-navy section-pad">
        <div className="container-content">
          <StaggerChildren
            staggerDelay={0.07}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((svc, i) => (
              <CardTiltLayer key={svc.slug} className="h-full">
                <ServiceCard
                  service={svc}
                  index={i}
                  imageSrc={resolveImage({ src: img(svc.imageSlot), brandColor: navy })}
                />
              </CardTiltLayer>
            ))}
          </StaggerChildren>
        </div>
      </section>

      <section className="tone-cream section-pad">
        <div className="container-content max-w-3xl text-center">
          <FadeUp>
            <h2 className="text-3xl md:text-4xl">{ctaBlock.heading}</h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-lg muted">{ctaBlock.description}</p>
          </FadeUp>
          <FadeUp delay={0.18}>
            <div className="mt-8 flex justify-center">
              <MagneticButton
                as="a"
                href="/contact"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-navy px-8 py-4 font-display font-semibold text-cream hover:brightness-110"
              >
                {siteConfig.cta.primary}
              </MagneticButton>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
