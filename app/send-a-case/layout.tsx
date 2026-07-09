import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Send a Case | MO Dental Design",
  description:
    "Start your digital dental design case with Dr. Mohamed Osama. 24-hour turnaround, interactive HTML review, WhatsApp communication.",
};

export default function SendACaseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
