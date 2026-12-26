import { Footer } from "./Components/Footer";
import { Navbar } from "./Components/Navbar";
import {
  AppShowcaseSection,
  ComparisonSection,
  ComplianceTrustStrip,
  CtaBannerSection,
  FaqSection,
  HeroSection,
  LicenseCredentialsSection,
  ProcessSection,
  ResultsSection,
  TestimonialsSection,
} from "./Folds";
import { HeroMedicalIllustrations } from "./Folds/HeroSection/HeroMedicalIllustrations";

export function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <div className="relative">
          <HeroMedicalIllustrations />
          <div className="relative z-10">
            <HeroSection />
            <AppShowcaseSection />
          </div>
        </div>
        <ComplianceTrustStrip />
        <LicenseCredentialsSection />
        <ResultsSection />
        <ProcessSection />
        <ComparisonSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
