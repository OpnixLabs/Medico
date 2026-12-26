"use client";

import { ArrowBigRightDashIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { BlurShimmerText } from "@/components/ashutoshdm1/blur-shimmer-text";
import { siteConfig } from "@/config/site";
import { BrandButton, InquiryDialog, Section } from "@/shared";

const HERO_SHIMMER_PHRASES = [
  "your licensed UP shop.",
  "a verified local chemist.",
  "your trusted local pharmacy.",
];

export function HeroSection() {
  const { hero } = siteConfig;
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [lineOne] = hero.headline.split("\n");

  return (
    <Section
      padding="none"
      className="flex flex-1 flex-col items-center justify-center pb-8 text-center pt-20 sm:pt-24 sm:pb-10"
    >
      <h1 className="max-w-5xl font-syne text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
        <span className="block md:whitespace-nowrap">{lineOne}</span>
        <span className="block md:whitespace-nowrap">
          <BlurShimmerText
            as={motion.span}
            texts={HERO_SHIMMER_PHRASES}
            interval={3.2}
            blur={6}
            transition={{ duration: 0.55 }}
            className="pb-1 text-primary"
          />
        </span>
      </h1>

      <p className="mt-5 max-w-4xl text-sm leading-relaxed text-muted-foreground sm:text-lg">
        {hero.description}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <BrandButton
          type="button"
          onClick={() => setInquiryOpen(true)}
          className="group px-3 text-sm sm:text-sm"
        >
          <span>{hero.primaryCta.label}</span>
          <HugeiconsIcon
            icon={ArrowBigRightDashIcon}
            strokeWidth={2}
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </BrandButton>

        <Link href={hero.secondaryCta.href}>
          <BrandButton variant="outline" className="px-3 text-sm sm:text-sm">
            {hero.secondaryCta.label}
          </BrandButton>
        </Link>
      </div>

      <InquiryDialog
        open={inquiryOpen}
        onOpenChange={setInquiryOpen}
        itemName={hero.primaryCta.inquiryTopic}
      />
    </Section>
  );
}
