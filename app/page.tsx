import Link from "next/link";
import type { Metadata } from "next";
import HomeHero from "@/components/sections/HomeHero";
import ServiceCard from "@/components/ServiceCard";
import {
  FadeUp,
  StaggerChildren,
  TextReveal,
  NumberCounter,
  CardTiltLayer,
  ImageRevealMask,
  MagneticButton,
} from "@/components/motion";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import { resolveImage } from "@/lib/image-fallback";

export const metadata: Metadata = {
  title: "AI deployment workflows",
  description: siteConfig.seo.description,
  alternates: { canonical: "/" },
};

const navy = siteConfig.brand.accent;

export default function HomePage() {
  const { overview, stats, manifesto, services, servicesHeading, servicesIntro, process, whyUs, ctaBlock, trustBar } =
    siteConfig;

  return (
    <>
      <HomeHero />

      {/* 2 — Platform overview (cream) */}
      <section className="tone-cream section-pad">
        <div className="container-content grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <FadeUp>
              <div className="eyebrow text-navy/70">{overview.eyebrow}</div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-4 text-4xl leading-[1.05] md:text-5xl">{overview.title}</h2>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="mt-6 text-lg leading-relaxed muted">{overview.description}</p>
            </FadeUp>

            <StaggerChildren staggerDelay={0.08} initialDelay={0.2} className="mt-8 space-y-5">
              {overview.points.map((p) => (
                <div key={p.title} className="flex items-start gap-4">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-navy" />
                  <div>
                    <div className="font-display font-semibold">{p.title}</div>
                    <div className="mt-1 text-sm muted">{p.description}</div>
                  </div>
                </div>
              ))}
            </StaggerChildren>
          </div>

          <div>
            <ImageRevealMask
              src={resolveImage({ src: img(overview.imageSlot), brandColor: navy })}
              alt={overview.title}
              aspectClass="aspect-[4/3]"
              className="rounded-2xl border border-[var(--border)] shadow-[0_30px_80px_-40px_rgba(14,28,51,0.5)]"
            />
          </div>
        </div>
      </section>

      {/* 3 — Stats (navy) */}
      <section className="tone-navy section-pad">
        <div className="container-content">
          <FadeUp>
            <div className="eyebrow text-cream/55">By the numbers</div>
          </FadeUp>
          <StaggerChildren
            staggerDelay={0.1}
            initialDelay={0.1}
            className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-5xl font-bold tracking-tight text-cream md:text-6xl">
                  <NumberCounter to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </div>
                <p className="mt-3 text-sm leading-snug text-cream/65">{s.label}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* 4 — Manifesto / oversized type (ink) */}
      <section className="tone-ink section-pad overflow-hidden">
        <div className="container-content">
          <FadeUp>
            <div className="eyebrow text-cream/50">{manifesto.eyebrow}</div>
          </FadeUp>
          <TextReveal
            as="h2"
            stagger={0.08}
            className="mt-6 font-display text-[clamp(72px,16vw,300px)] font-extrabold leading-[0.86] tracking-[-0.03em] text-cream"
          >
            {manifesto.word}
          </TextReveal>
          <FadeUp delay={0.2}>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-cream/70">
              {manifesto.description}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 5 — Services grid (navy — glass cards) */}
      <section className="tone-navy section-pad">
        <div className="container-content">
          <div className="mb-12 max-w-2xl">
            <FadeUp>
              <div className="eyebrow text-cream/55">Capabilities</div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-4 text-4xl text-cream md:text-5xl">{servicesHeading}</h2>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="mt-5 text-lg text-cream/65">{servicesIntro}</p>
            </FadeUp>
          </div>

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

      {/* 6 — Process (cream) */}
      <section className="tone-cream section-pad">
        <div className="container-content">
          <div className="mb-12 max-w-2xl">
            <FadeUp>
              <div className="eyebrow text-navy/70">{process.eyebrow}</div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-4 text-4xl md:text-5xl">{process.title}</h2>
            </FadeUp>
          </div>
          <StaggerChildren
            staggerDelay={0.08}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {process.steps.map((step) => (
              <div
                key={step.n}
                className="rounded-2xl border border-[var(--border)] bg-white/40 p-7"
              >
                <div className="font-display text-3xl font-bold text-navy/35">{step.n}</div>
                <h3 className="mt-4 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed muted">{step.description}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* 7 — Why us (sand) */}
      <section className="tone-sand section-pad">
        <div className="container-content grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div>
            <FadeUp>
              <div className="eyebrow text-navy/70">{whyUs.eyebrow}</div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-4 text-4xl leading-[1.05] md:text-5xl">{whyUs.title}</h2>
            </FadeUp>
          </div>
          <StaggerChildren staggerDelay={0.08} className="space-y-8">
            {whyUs.items.map((item) => (
              <div key={item.title} className="border-l-2 border-navy/30 pl-6">
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 leading-relaxed muted">{item.description}</p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* 8 — CTA (ink) */}
      <section className="tone-ink section-pad">
        <div className="container-content max-w-3xl text-center">
          <FadeUp>
            <div className="eyebrow text-cream/50">{ctaBlock.eyebrow}</div>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="mt-5 text-4xl leading-[1.05] text-cream md:text-6xl">
              {ctaBlock.heading}
            </h2>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-cream/70">{ctaBlock.description}</p>
          </FadeUp>
          <FadeUp delay={0.24}>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <MagneticButton
                as="a"
                href="/contact"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-cream px-8 py-4 font-display font-semibold text-ink hover:brightness-105"
              >
                {siteConfig.cta.primary}
              </MagneticButton>
              <Link
                href="/services"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-cream/25 px-8 py-4 font-display font-medium text-cream transition-colors hover:bg-cream/10"
              >
                {siteConfig.cta.secondary}
              </Link>
            </div>
          </FadeUp>
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.15em] text-cream/45">
            {trustBar.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
