import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies | MO Dental Design",
  description:
    "Documented case studies with clinical reasoning behind every digital dental design. Dentures, smile design, full-arch, crown & bridge.",
};

export default function CasesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
