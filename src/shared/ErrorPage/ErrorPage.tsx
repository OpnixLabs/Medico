import Link from "next/link";
import { BrandButton } from "../BrandButton/BrandButton";
import { DescriptionText } from "../DescriptionText/DescriptionText";
import { HeaderText } from "../HeaderText/HeaderText";
import { Section } from "../Section/Section";

export function ErrorPage({
  title = "Page Not Found",
  description = "The page you are looking for doesn't exist or has been moved.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <HeaderText as="h1">{title}</HeaderText>
      <DescriptionText>{description}</DescriptionText>
      <Link href="/">
        <BrandButton className="mt-4">Return Home</BrandButton>
      </Link>
    </Section>
  );
}
