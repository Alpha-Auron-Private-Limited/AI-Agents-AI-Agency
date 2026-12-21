import { Header } from './components/Header';
import { Hero } from './components/Hero';
import {
  CourseDelivery, JanuaryOffer, LearningJourney, PackageComparison,
  Packages, ProgrammeOverview,
} from './components/ProgrammeAndPackages';
import { Curriculum } from './components/Curriculum';
import { Certificates } from './components/Certificates';
import { LearnerStories, Projects, WhyChoose } from './components/ProjectsAndWhy';
import { AdmissionForm, FAQ } from './components/FAQAndAdmission';
import { ContactSection, DisclosureSection, FinalCTA, Footer } from './components/FooterAndFloating';

export default function App() {
  return (
    <div className="min-h-screen bg-[#080B10] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-purple-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <ProgrammeOverview />
        <Packages />
        <JanuaryOffer />
        <LearningJourney />
        <CourseDelivery />
        <PackageComparison />
        <Curriculum />
        <Certificates />
        <Projects />
        <WhyChoose />
        <LearnerStories />
        <FAQ />
        <AdmissionForm />
        <FinalCTA />
        <ContactSection />
        <DisclosureSection />
      </main>
      <Footer />
    </div>
  );
}
