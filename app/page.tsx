import { HeroSection } from "./components/sections/Hero";
import { AuthorityNumbers } from "./components/sections/AuthorityNumbers";
import { CoreCompetencies } from "./components/sections/CoreCompetencies";
import { FeaturedCases } from "./components/sections/FeaturedCases";
import { Workflow } from "./components/sections/Workflow";
import { CaseDemo } from "./components/sections/CaseDemo";
import { LearnFromCases } from "./components/sections/LearnFromCases";
import { GlobalClose } from "./components/sections/GlobalClose";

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
      <GlobalClose />
    </>
  );
}
