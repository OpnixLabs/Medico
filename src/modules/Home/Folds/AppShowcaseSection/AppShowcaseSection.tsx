import { Section } from "@/shared";
import { CatalogPhone, ExpressPhone, FeedPhone } from "./PhoneScreens";

export function AppShowcaseSection() {
  return (
    <Section
      id="showcase"
      padding="none"
      className="overflow-hidden pt-4 pb-10 sm:pt-16 sm:pb-12"
    >
      <div className="-mb-28 flex items-center justify-center sm:-mb-20 lg:-mb-20 lg:-space-x-10 xl:-mb-10 xl:space-x-0">
        <div className="hidden origin-top transition-transform lg:block lg:scale-80 xl:scale-90">
          <FeedPhone />
        </div>
        <div className="relative z-10 origin-top scale-75 transition-transform sm:scale-85 lg:scale-80 xl:scale-90">
          <ExpressPhone />
        </div>
        <div className="hidden origin-top transition-transform lg:block lg:scale-80 xl:scale-90">
          <CatalogPhone />
        </div>
      </div>
    </Section>
  );
}
