"use client";

import Link from "next/link";
import { GlassCursorHighlight } from "@/components/motion";

/**
 * CV4 — Liquid Glass (recolored to Deep Navy & Cream).
 * Translucent frosted card designed to sit on the dark navy/ink services band.
 */

type Service = {
  slug: string;
  name: string;
  description: string;
  tagline?: string;
};

type Props = {
  service: Service;
  index?: number;
  imageSrc?: string;
};

export default function ServiceCard({ service, imageSrc }: Props) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative block h-full overflow-hidden rounded-2xl transition-transform duration-500 hover:-translate-y-1"
      style={{
        background: "rgba(250,246,238,0.06)",
        backdropFilter: "blur(20px) saturate(140%)",
        WebkitBackdropFilter: "blur(20px) saturate(140%)",
        border: "1px solid rgba(250,246,238,0.14)",
        boxShadow:
          "inset 0 1px 0 rgba(250,246,238,0.14), 0 20px 60px -20px rgba(14,28,51,0.7)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          padding: 1,
          background:
            "conic-gradient(from 180deg at 50% 50%, rgba(232,223,207,0.7), rgba(250,246,238,0.25), rgba(232,223,207,0.7))",
          WebkitMask:
            "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      <GlassCursorHighlight accent="#E8DFCF" opacity={0.22} radius={320}>
        {imageSrc && (
          <div className="relative aspect-[16/10] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={service.name}
              className="absolute inset-0 h-full w-full object-cover opacity-85 transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/70 to-transparent" />
          </div>
        )}

        <div className="relative p-6">
          <div className="eyebrow mb-3 text-cream/55">Capability</div>
          <h3 className="mb-2 font-display text-xl font-semibold leading-tight text-cream md:text-2xl">
            {service.name}
          </h3>
          {service.tagline && (
            <p className="mb-2 text-sm font-medium text-cream/80">{service.tagline}</p>
          )}
          <p className="line-clamp-3 text-sm leading-relaxed text-cream/65">
            {service.description}
          </p>
          <div className="mt-5 text-xs uppercase tracking-[0.2em] text-cream/45 transition-colors group-hover:text-cream">
            Explore →
          </div>
        </div>
      </GlassCursorHighlight>
    </Link>
  );
}
