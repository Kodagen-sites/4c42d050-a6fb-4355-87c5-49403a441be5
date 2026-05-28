"use client";

import Link from "next/link";
import ScrollCanvas from "@/components/ScrollCanvas";
import { TextReveal, MagneticButton, ScrollHint } from "@/components/motion";
import { siteConfig } from "@/content/site-config";
import { framesManifest, framePattern } from "@/lib/assets";

/**
 * Scrub-cinematic hero (Archetype G, Mode 2). The pinned <ScrollCanvas>
 * scrubs the ffmpeg frame sequence (CDN) while a left-split overlay (HO2)
 * holds the headline and CTAs.
 */
export default function HomeHero() {
  const { hero, scrollHero, cta } = siteConfig;
  const frameCount = framesManifest.frameCount || 1;

  return (
    <div
      className="relative"
      style={
        {
          ["--bg-color" as string]: "#0E1C33",
          ["--fg-color" as string]: "#FAF6EE",
        } as React.CSSProperties
      }
    >
      <ScrollCanvas
        frameCount={frameCount}
        pattern={framePattern()}
        padLength={scrollHero.padLength}
        scrollDistance={scrollHero.scrollDistance}
        loadingVariant={scrollHero.loadingVariant}
        loadingLabel={scrollHero.loadingLabel}
      >
        {/* Scrim for legibility — left-weighted (HO2 left-split) */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />

        <div className="container-content relative flex h-full flex-col justify-end pb-24 md:pb-28">
          <div className="max-w-2xl">
            <div className="eyebrow mb-6 flex items-center gap-3 text-cream/80">
              <span className="inline-block h-px w-10 bg-cream/50" />
              {hero.eyebrow}
            </div>

            <h1 className="font-display text-[clamp(44px,7.5vw,104px)] font-bold leading-[0.95] tracking-[-0.03em] text-cream">
              {hero.h1.map((line, i) => (
                <TextReveal
                  key={i}
                  as="span"
                  delay={0.15 + i * 0.12}
                  stagger={0.06}
                  className={`block ${line.accent ? "italic font-light text-sand" : ""}`}
                >
                  {line.text}
                </TextReveal>
              ))}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-cream/80 md:text-lg">
              {hero.sub}
            </p>

            <div className="pointer-events-auto mt-9 flex flex-col gap-3 sm:flex-row">
              <MagneticButton
                as="a"
                href="/contact"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-cream px-8 py-3.5 font-display text-sm font-semibold text-ink transition-all hover:brightness-105"
              >
                {cta.primary}
              </MagneticButton>
              <Link
                href="/services"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-cream/25 bg-cream/5 px-8 py-3.5 font-display text-sm font-medium text-cream backdrop-blur-md transition-colors hover:bg-cream/10"
              >
                {cta.secondary}
              </Link>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2">
          <ScrollHint label="Scroll to explore" accentColor="#E8DFCF" />
        </div>
      </ScrollCanvas>
    </div>
  );
}
