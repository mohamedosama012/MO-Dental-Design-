import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { WhatsAppNudge } from "./components/WhatsAppNudge";
import { ScrollProgress } from "./components/ScrollProgress";
import { ScrollToTop } from "./components/ScrollToTop";
import { SITE } from "../config/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "MO Dental Design | Dr. Mohamed Osama",
  description:
    "Digital dental design built on clinical reasoning. Dr. Mohamed Osama — the dentist who designs. Exocad specialist delivering production-ready restorations worldwide.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/brand/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-256.png", sizes: "256x256", type: "image/png" },
      { url: "/brand/favicon.ico" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "MO Dental Design | Dr. Mohamed Osama",
    description:
      "Digital dental design built on clinical reasoning — not just software output.",
    url: SITE.url,
    siteName: "MO Dental Design",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "MO Dental Design — Dr. Mohamed Osama, digital dental designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MO Dental Design | Dr. Mohamed Osama",
    description:
      "Digital dental design built on clinical reasoning — not just software output.",
    images: ["/brand/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#0A0A0A",
};

const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || "";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {UMAMI_WEBSITE_ID && (
          <script defer src="https://cloud.umami.is/script.js" data-website-id={UMAMI_WEBSITE_ID} />
        )}
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  name: SITE.ownerName,
                  jobTitle: "Dental Designer & Dentist",
                  alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: "Cairo University",
                  },
                  knowsLanguage: ["Arabic", "English"],
                  email: SITE.email,
                  url: SITE.url,
                  sameAs: [SITE.social.instagram, SITE.social.linkedin, SITE.social.facebook].filter(Boolean),
                },
                {
                  "@type": "ProfessionalService",
                  name: SITE.name,
                  description:
                    "Digital dental design built on clinical reasoning. Exocad specialist delivering production-ready restorations worldwide.",
                  url: SITE.url,
                  email: SITE.email,
                  areaServed: [
                    "United States",
                    "Canada",
                    "Mexico",
                    "Saudi Arabia",
                    "United Kingdom",
                    "Germany",
                    "Spain",
                    "United Arab Emirates",
                    "Egypt",
                  ],
                  serviceType: [
                    "Digital Denture Design",
                    "Smile Design",
                    "Full-Arch Implant Design",
                    "Crown & Bridge Design",
                  ],
                  sameAs: [SITE.social.instagram, SITE.social.linkedin, SITE.social.facebook].filter(Boolean),
                },
              ],
            }),
          }}
        />
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <WhatsAppNudge />
        <ScrollToTop />
        <Analytics />
      </body>
    </html>
  );
}
