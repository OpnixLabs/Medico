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

export function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <AppShowcaseSection />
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
