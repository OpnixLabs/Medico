import { siteConfig } from "@/config/site";
import { DescriptionText, HeaderText, Section } from "@/shared";
import { ComparisonCard } from "./ComparisonCard";

export function ComparisonSection() {
  const { comparison } = siteConfig;

  return (
    <Section id="about">
      <div className="mx-auto max-w-2xl text-center">
        <HeaderText
          as="h2"
          className="text-3xl leading-[1.1] tracking-[-0.035em] sm:text-5xl"
        >
          <span className="block text-foreground">
            {comparison.headingPrimary}
          </span>
          <span className="block text-muted-foreground/80">
            {comparison.headingMuted}
          </span>
        </HeaderText>

        <DescriptionText className="mx-auto mt-4 max-w-md text-sm sm:text-[15px]">
          {comparison.description}
        </DescriptionText>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 sm:mt-14 sm:gap-5">
        {comparison.columns.map((column) => (
          <ComparisonCard key={column.title} column={column} />
        ))}
      </div>
    </Section>
  );
}
