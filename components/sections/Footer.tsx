import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { SocialLinks } from "@/components/social-icons";
import { NAV_LINKS } from "@/components/headers/nav-links";

const socials = Object.fromEntries(
  siteConfig.social.map((s) => [s.platform, s.href])
);

export default function Footer() {
  return (
    <footer className="tone-ink relative overflow-hidden">
      <div className="container-content pt-20 pb-10">
        {/* Top: CTA-ish line + columns */}
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="eyebrow text-cream/50">{siteConfig.company.tagline}</div>
            <p className="mt-4 max-w-sm text-lg leading-relaxed text-cream/75">
              {siteConfig.company.description}
            </p>
            <SocialLinks socials={socials} className="mt-8 text-cream" />
          </div>

          <nav className="flex flex-col gap-3">
            <div className="eyebrow mb-1 text-cream/40">Navigate</div>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="w-fit text-cream/70 transition-colors hover:text-cream"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <div className="eyebrow mb-1 text-cream/40">Contact</div>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="w-fit text-cream/70 transition-colors hover:text-cream"
            >
              {siteConfig.contact.email}
            </a>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
              className="w-fit text-cream/70 transition-colors hover:text-cream"
            >
              {siteConfig.contact.phone}
            </a>
            <p className="text-cream/70">{siteConfig.contact.address}</p>
            <p className="mt-2 text-sm text-cream/45">{siteConfig.company.location}</p>
          </div>
        </div>

        {/* Giant institutional wordmark */}
        <div className="mt-16 border-t border-[var(--border-on-dark)] pt-10">
          <div className="select-none font-display text-[clamp(64px,18vw,260px)] font-extrabold leading-[0.82] tracking-[-0.04em] text-cream/10">
            {siteConfig.company.name}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-sm text-cream/50 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.company.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {siteConfig.legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="transition-colors hover:text-cream"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
