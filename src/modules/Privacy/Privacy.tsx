import { siteConfig } from "@/config/site";
import { Footer } from "@/modules/Home/Components/Footer";
import { Navbar } from "@/modules/Home/Components/Navbar";
import { Breadcrumb, DescriptionText, HeaderText, Section } from "@/shared";

const sections = [
  {
    heading: "1. No Accounts or Stored Payments",
    body: `This website does not require sign-up, login, or online payments. Visitors can freely browse ${siteConfig.shop.firmName}'s drug license details, pharmacist credentials, and weekly medicine stock list.`,
  },
  {
    heading: "2. WhatsApp & Phone Inquiries",
    body: "When you choose to message us on WhatsApp or call our pharmacy counter, your contact details and any prescription images you voluntarily share are used solely to verify medicine availability and fulfill your pharmacy request.",
  },
  {
    heading: "3. Medical & Prescription Privacy",
    body: "We treat all health and prescription information confidentially and do not sell, rent, or share your personal details with third-party marketers.",
  },
  {
    heading: "4. Cookies & Basic Logs",
    body: "This website uses only minimal essential functionality to ensure smooth browsing across mobile and desktop devices.",
  },
  {
    heading: "5. Contact for Privacy Requests",
    body: `To request deletion of any inquiry details shared directly with our shop, please contact us at ${siteConfig.shop.email} or call ${siteConfig.shop.phoneDisplay}.`,
  },
];

export function Privacy() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <Navbar />
      <main className="flex-1">
        <Section size="narrow" padding="compact">
          <Breadcrumb items={[{ label: "Privacy Policy" }]} className="mb-8" />

          <HeaderText as="h1" className="text-3xl sm:text-4xl md:text-5xl">
            Privacy Policy
          </HeaderText>
          <DescriptionText className="mt-3 text-sm sm:text-base">
            Last updated: {siteConfig.shop.lastStockUpdated}
          </DescriptionText>

          <div className="mt-10 space-y-8 border-t border-border/80 pt-10">
            {sections.map((section) => (
              <div key={section.heading} className="space-y-2">
                <h2 className="text-lg font-medium tracking-[-0.02em] text-foreground">
                  {section.heading}
                </h2>
                <p className="text-[15px] leading-[1.7] text-muted-foreground">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
