import { siteConfig } from "@/config/site";
import { Footer } from "@/modules/Home/Components/Footer";
import { Navbar } from "@/modules/Home/Components/Navbar";
import { Breadcrumb, DescriptionText, HeaderText, Section } from "@/shared";

const sections = [
  {
    heading: "1. Informational & Disclosure Website",
    body: `This website is maintained by ${siteConfig.shop.firmName} to publicly display UP FSDA drug licensing information, registered pharmacist credentials, and weekly-updated medicine stock availability. It does not process online payments or operate as an automated e-commerce store.`,
  },
  {
    heading: "2. Prescription Requirement",
    body: siteConfig.shop.prescriptionPolicy,
  },
  {
    heading: "3. Restricted & Prohibited Medicines",
    body: siteConfig.shop.prohibitedNotice,
  },
  {
    heading: "4. Stock & Pricing Accuracy",
    body: "While we update the medicine stock list at least once every week, live availability and batch MRPs may vary at the counter. Please confirm availability via WhatsApp or phone before visiting.",
  },
  {
    heading: "5. Licensing Details",
    body: `Drug License Form 20: ${siteConfig.shop.form20Number} | Form 21: ${siteConfig.shop.form21Number}. Issued by ${siteConfig.shop.issuingAuthority}.`,
  },
  {
    heading: "6. Contact & Grievances",
    body: `For any questions, concerns, or medicine-related queries, contact ${siteConfig.shop.firmName} at ${siteConfig.shop.phoneDisplay} or ${siteConfig.shop.email}, or visit us at ${siteConfig.shop.address}.`,
  },
];

export function Terms() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <Navbar />
      <main className="flex-1">
        <Section size="narrow" padding="compact">
          <Breadcrumb
            items={[{ label: "Terms & Conditions" }]}
            className="mb-8"
          />

          <HeaderText as="h1" className="text-3xl sm:text-4xl md:text-5xl">
            Terms &amp; Conditions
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
