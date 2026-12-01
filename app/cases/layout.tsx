import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies | MO Dental Design",
  description:
    "Documented dental CAD/CAM case studies — clinical problem, diagnostic reasoning, and digital solution for dentures, smile design, full-arch, and crown & bridge cases.",
  alternates: {
    canonical: "/cases",
  },
  openGraph: {
    title: "Case Studies | MO Dental Design",
    description:
      "Documented dental CAD/CAM case studies — clinical problem, diagnostic reasoning, and digital solution behind each design.",
    url: "/cases",
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "MO Dental Design — case studies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies | MO Dental Design",
    description:
      "Documented dental CAD/CAM case studies — clinical problem, diagnostic reasoning, and digital solution behind each design.",
    images: ["/brand/og-image.png"],
  },
};

export default function CasesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
