import type { Metadata } from "next";
import { Outfit, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingMobileCTA } from "@/components/layout/floating-mobile-cta";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lsm.works"),
  title: {
    default: "LSM — Growth Marketing for Franchise Brands | Nashville & Las Vegas",
    template: "%s | LSM",
  },
  description:
    "Nashville & Las Vegas advertising agency specializing in data-driven growth marketing for franchise brands. Advertising campaigns, SEO, web development, and creative content.",
  keywords: [
    "Nashville advertising agency",
    "Las Vegas marketing agency",
    "franchise marketing",
    "digital marketing",
    "PPC management",
    "SEO agency",
    "web development",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lsm.works",
    siteName: "LSM",
    title: "LSM — Growth Marketing for Franchise Brands",
    description:
      "Data-driven growth marketing for franchise brands & multi-location businesses. Nashville & Las Vegas.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@lsmworks",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "LSM",
              description:
                "Full-service advertising agency specializing in growth marketing for franchise brands.",
              url: "https://lsm.works",
              telephone: "+1-615-209-9041",
              address: {
                "@type": "PostalAddress",
                streetAddress: "310 Seven Springs Way, #150",
                addressLocality: "Brentwood",
                addressRegion: "TN",
                postalCode: "37027",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "36.0326",
                longitude: "-86.7828",
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "09:00",
                closes: "17:00",
              },
              sameAs: [
                "https://twitter.com/lsmworks",
                "https://www.instagram.com/lsm.works/",
                "https://www.facebook.com/LSM.Works/",
                "https://www.linkedin.com/company/lsm-works/",
              ],
              foundingDate: "2006",
              founder: {
                "@type": "Person",
                name: "Trevor Emerson",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingMobileCTA />
      </body>
    </html>
  );
}
