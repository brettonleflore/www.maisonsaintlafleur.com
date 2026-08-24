import type { Metadata } from "next";
import { Cormorant_Garamond, Piazzolla } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const body = Piazzolla({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: `${site.name} — Boutique Mansion, French Quarter, New Orleans`,
    template: `%s — ${site.name}`,
  },
  description:
    "A boutique mansion on Esplanade Avenue at the edge of the French Quarter — a storied, richly-styled stay for New Orleans bachelorette weekends, girls trips, and intimate weddings or elopements.",
  keywords: [
    "boutique mansion New Orleans",
    "French Quarter mansion rental",
    "New Orleans bachelorette party house",
    "New Orleans girls trip rental",
    "New Orleans wedding elopement venue",
    "Esplanade Avenue vacation rental",
    "historic New Orleans short term rental",
    "French Quarter group rental",
  ],
  openGraph: {
    title: `${site.name} — Boutique Mansion, French Quarter, New Orleans`,
    description:
      "A boutique mansion on Esplanade Avenue at the edge of the French Quarter — built for bachelorette weekends, girls trips, and intimate weddings or elopements.",
    url: site.domain,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Boutique Mansion, French Quarter, New Orleans`,
    description:
      "A boutique mansion on Esplanade Avenue at the edge of the French Quarter.",
  },
  alternates: {
    canonical: site.domain,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: site.name,
    description:
      "A boutique mansion on Esplanade Avenue at the edge of the French Quarter, restored with Parisian-inspired interiors and modern comfort. A favorite for bachelorette parties, girls trips, and intimate weddings or elopements.",
    url: site.domain,
    telephone: site.phone,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    amenityFeature: [
      "Private balconies",
      "Courtyard",
      "Sleeps up to 8 guests",
      "Walking distance to the French Quarter",
      "Streetcar access",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  };

  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
