import type { Metadata } from "next";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { WhatsAppNudge } from "./components/WhatsAppNudge";
import { ScrollProgress } from "./components/ScrollProgress";
import { ScrollToTop } from "./components/ScrollToTop";

export const metadata: Metadata = {
  title: "MO Dental Design | Dr. Mohamed Osama",
  description:
    "Digital dental design built on clinical reasoning. Dr. Mohamed Osama — the dentist who designs. Exocad specialist delivering production-ready restorations worldwide.",
  openGraph: {
    title: "MO Dental Design | Dr. Mohamed Osama",
    description:
      "Digital dental design built on clinical reasoning — not just software output.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/logo.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "MO Dental Design",
              description:
                "Digital dental design built on clinical reasoning. Exocad specialist delivering production-ready restorations worldwide.",
              founder: {
                "@type": "Person",
                name: "Dr. Mohamed Osama",
                jobTitle: "Dental Designer & Dentist",
              },
              serviceType: [
                "Digital Denture Design",
                "Smile Design",
                "Full-Arch Implant Design",
                "Crown & Bridge Design",
              ],
              areaServed: "Worldwide",
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                url: "https://wa.me/qr/XUCW7NNQXMQ7A1",
              },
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
      </body>
    </html>
  );
}
