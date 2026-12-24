import { useCallback, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import { Overview, TechStrip } from "./components/Intro";
import Why from "./components/Why";
import Pathway from "./components/Pathway";
import Journey from "./components/Journey";
import Pricing from "./components/Pricing";
import Curriculum from "./components/Curriculum";
import Projects from "./components/Projects";
import Agents from "./components/Agents";
import TechStack from "./components/TechStack";
import Comparison from "./components/Comparison";
import Delivery from "./components/Delivery";
import Certificates from "./components/Certificates";
import Offer from "./components/Offer";
import Admission from "./components/Admission";
import Faq from "./components/Faq";
import { FinalCta, Footer } from "./components/Closing";
import type { PackageId } from "./data/site";
import { EnrolContext, scrollToId } from "./lib/ui";

export default function App() {
  const [pkg, setPkg] = useState<PackageId | "">("");
  const choose = useCallback((p: PackageId) => {
    setPkg(p);
    scrollToId("admissions");
  }, []);
  const ctx = useMemo(() => ({ pkg, setPkg, choose }), [pkg, choose]);

  return (
    <MotionConfig reducedMotion="user">
      <EnrolContext.Provider value={ctx}>
        <div className="overflow-x-clip">
          <Nav />
          <main>
            <Hero />
            <TechStrip />
            <Overview />
            <Why />
            <Pathway />
            <Journey />
            <Pricing />
            <Curriculum />
            <Projects />
            <Agents />
            <TechStack />
            <Comparison />
            <Delivery />
            <Certificates />
            <Offer />
            <Admission />
            <Faq />
            <FinalCta />
          </main>
          <Footer />
        </div>
      </EnrolContext.Provider>
    </MotionConfig>
  );
}
