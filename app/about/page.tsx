import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import {
  FadeUp,
  StaggerChildren,
  ImageRevealMask,
  MagneticButton,
} from "@/components/motion";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import { resolveImage } from "@/lib/image-fallback";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.about.intro,
  alternates: { canonical: "/about" },
};

const navy = siteConfig.brand.accent;

export default function AboutPage() {
  const { about, ctaBlock } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        image={resolveImage({ src: img(about.imageSlot), brandColor: navy })}
        intro={about.intro}
      />

      {/* Story + image (cream) */}
      <section className="tone-cream section-pad">
        <div className="container-content grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <FadeUp>
            <ImageRevealMask
              src={resolveImage({ src: img(about.imageSlot), brandColor: navy })}
              alt={about.title}
              aspectClass="aspect-[4/3]"
              className="rounded-2xl border border-[var(--border)]"
            />
          </FadeUp>
          <div>
            <FadeUp>
              <div className="eyebrow text-navy/70">Our approach</div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-4 text-3xl leading-[1.1] md:text-4xl">
                Infrastructure that earns trust by being boring.
              </h2>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="mt-6 text-lg leading-relaxed muted">{siteConfig.company.description}</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Values (sand) */}
      <section className="tone-sand section-pad">
        <div className="container-content">
          <FadeUp>
            <h2 className="mb-10 text-3xl md:text-4xl">What we value</h2>
          </FadeUp>
          <StaggerChildren staggerDelay={0.08} className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {about.values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-[var(--border)] bg-cream/60 p-8">
                <h3 className="font-display text-xl font-semibold">{v.title}</h3>
                <p className="mt-3 leading-relaxed muted">{v.description}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Timeline (navy) */}
      <section className="tone-navy section-pad">
        <div className="container-content">
          <FadeUp>
            <h2 className="mb-12 text-3xl text-cream md:text-4xl">How we got here</h2>
          </FadeUp>
          <StaggerChildren staggerDelay={0.1} className="grid grid-cols-1 gap-8 md:grid-cols-4">
            {about.timeline.map((t) => (
              <div key={t.year} className="border-t border-[var(--border-on-dark)] pt-6">
                <div className="font-display text-2xl font-bold text-cream">{t.year}</div>
                <h3 className="mt-3 font-display text-lg font-semibold text-cream/90">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/60">{t.description}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* CTA (ink) */}
      <section className="tone-ink section-pad">
        <div className="container-content max-w-3xl text-center">
          <FadeUp>
            <h2 className="text-3xl text-cream md:text-5xl">{ctaBlock.heading}</h2>
          </FadeUp>
          <FadeUp delay={0.12}>
            <div className="mt-8 flex justify-center">
              <MagneticButton
                as="a"
                href="/contact"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-cream px-8 py-4 font-display font-semibold text-ink hover:brightness-105"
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
