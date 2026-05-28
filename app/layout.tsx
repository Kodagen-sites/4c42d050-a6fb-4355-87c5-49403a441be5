import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/site-config";
import Header from "@/components/headers/Header";
import Footer from "@/components/sections/Footer";
import EditorBridge from "@/components/__kodagen/EditorBridge";
import { FilmGrain, Vignette } from "@/components/motion";
import { organizationSchema } from "@/lib/structured-data";

const orgLd = organizationSchema(
  {
    name: siteConfig.company.name,
    tagline: siteConfig.company.tagline,
    description: siteConfig.company.description,
    email: siteConfig.company.email,
    phone: siteConfig.company.phone,
    location: siteConfig.company.location,
    url: siteConfig.seo.siteUrl,
    socials: Object.fromEntries(siteConfig.social.map((s) => [s.platform, s.href])),
  },
  {
    streetAddress: siteConfig.company.addressLine,
    addressLocality: "San Francisco",
    addressRegion: "CA",
    postalCode: "94104",
    addressCountry: "US",
  }
);

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: siteConfig.seo.titleDefault,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.company.name,
    title: siteConfig.seo.titleDefault,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.titleDefault,
    description: siteConfig.seo.description,
    site: siteConfig.seo.twitter,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <FilmGrain opacity={0.045} />
        <Vignette strength={0.16} color="#0E1C33" />
        <Header />
        <main>{children}</main>
        <Footer />
        <EditorBridge />
      </body>
    </html>
  );
}
