import type { Metadata } from "next";
import { FLAGS } from "../config/flags";
import { HeroSection } from "./components/sections/Hero";
import { AuthorityNumbers } from "./components/sections/AuthorityNumbers";
import { CoreCompetencies } from "./components/sections/CoreCompetencies";
import { FeaturedCases } from "./components/sections/FeaturedCases";
import { Workflow } from "./components/sections/Workflow";
import { CaseDemo } from "./components/sections/CaseDemo";
import { LearnFromCases } from "./components/sections/LearnFromCases";
import { Testimonials } from "./components/sections/Testimonials";
import { GlobalClose } from "./components/sections/GlobalClose";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: FLAGS.SHOW_SPANISH ? { en: "/", es: "/es" } : undefined,
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <AuthorityNumbers />
      <CoreCompetencies />
      <FeaturedCases />
      <Workflow />
      <CaseDemo />
      <LearnFromCases />
      <Testimonials />
      <GlobalClose />
    </>
  );
}
