import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Send a Case | MO Dental Design",
  description:
    "Send scans, bite records, and a prescription to start your case. 24-hour turnaround on most designs, dentures delivered in two stages, WhatsApp or form.",
  alternates: {
    canonical: "/send-a-case",
  },
  openGraph: {
    title: "Send a Case | MO Dental Design",
    description:
      "Send scans, bite records, and a prescription to start your case. 24-hour turnaround on most designs, WhatsApp or form.",
    url: "/send-a-case",
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "MO Dental Design — send a case" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Send a Case | MO Dental Design",
    description:
      "Send scans, bite records, and a prescription to start your case. 24-hour turnaround on most designs, WhatsApp or form.",
    images: ["/brand/og-image.png"],
  },
};

export default function SendACaseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
