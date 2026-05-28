import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import { FadeUp, StaggerChildren, MagneticButton } from "@/components/motion";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/assets";
import { resolveImage } from "@/lib/image-fallback";

const navy = siteConfig.brand.accent;

export function generateStaticParams() {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = siteConfig.services.find((s) => s.slug === slug);
  if (!svc) return { title: "Service not found" };
  return {
    title: svc.name,
    description: svc.description,
    alternates: { canonical: `/services/${svc.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = siteConfig.services.find((s) => s.slug === slug);
  if (!svc) notFound();

  const others = siteConfig.services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={svc.tagline}
        title={svc.name}
        image={resolveImage({ src: img(svc.imageSlot), brandColor: navy })}
        intro={svc.description}
      />

      <section className="tone-cream section-pad">
        <div className="container-content grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <FadeUp>
              <div className="eyebrow text-navy/70">What you get</div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-4 text-3xl md:text-4xl">Built for production from day one.</h2>
            </FadeUp>
            <StaggerChildren staggerDelay={0.07} initialDelay={0.15} className="mt-8 space-y-5">
              {svc.capabilities.map((c) => (
                <div key={c} className="flex items-start gap-4">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-navy" />
                  <p className="leading-relaxed">{c}</p>
                </div>
              ))}
            </StaggerChildren>
          </div>

          <div>
            <FadeUp delay={0.1}>
              <div className="rounded-2xl border border-[var(--border)] bg-white/50 p-8">
                <div className="eyebrow text-navy/60">Outcome</div>
                <p className="mt-4 font-display text-2xl leading-snug">{svc.outcome}</p>
                <div className="mt-8">
                  <MagneticButton
                    as="a"
                    href="/contact"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-navy px-7 py-3.5 font-display text-sm font-semibold text-cream hover:brightness-110"
                  >
                    {siteConfig.cta.primary}
                  </MagneticButton>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="tone-navy section-pad">
        <div className="container-content">
          <FadeUp>
            <h2 className="mb-10 text-3xl text-cream md:text-4xl">More of the platform</h2>
          </FadeUp>
          <StaggerChildren staggerDelay={0.08} className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="group rounded-2xl border border-[var(--border-on-dark)] bg-cream/5 p-7 transition-colors hover:bg-cream/10"
              >
                <h3 className="font-display text-xl font-semibold text-cream">{o.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">{o.tagline}</p>
                <div className="mt-5 text-xs uppercase tracking-[0.2em] text-cream/45 transition-colors group-hover:text-cream">
                  View →
                </div>
              </Link>
            ))}
          </StaggerChildren>
        </div>
      </section>
    </>
  );
}
