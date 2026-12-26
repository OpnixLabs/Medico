"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { DescriptionText, HeaderText, InquiryDialog, Section } from "@/shared";
import { CaseStudyCard } from "./CaseStudyCard";

export function ResultsSection() {
  const { results } = siteConfig;
  const [featuredStudy, ...gridStudies] = results.caseStudies;
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>(
    undefined,
  );
  const [dialogOpen, setDialogOpen] = useState(false);

  function handleEnquire(topic: string) {
    setSelectedTopic(topic);
    setDialogOpen(true);
  }

  return (
    <Section id="categories">
      <div className="mx-auto max-w-2xl text-center">
        <HeaderText
          as="h2"
          className="text-3xl leading-[1.1] tracking-[-0.035em] sm:text-5xl"
        >
          <span className="block text-foreground">
            {results.headingPrimary}
          </span>
          <span className="block text-muted-foreground/80">
            {results.headingMuted}
          </span>
        </HeaderText>

        <DescriptionText className="mx-auto mt-4 max-w-md text-sm sm:text-[15px]">
          {results.description}
        </DescriptionText>
      </div>

      <div className="mt-12 space-y-4 sm:mt-14 sm:space-y-5">
        {featuredStudy ? (
          <CaseStudyCard study={featuredStudy} onEnquire={handleEnquire} />
        ) : null}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
          {gridStudies.map((study) => (
            <CaseStudyCard
              key={study.brand}
              study={study}
              onEnquire={handleEnquire}
            />
          ))}
        </div>
      </div>

      <InquiryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        itemName={selectedTopic}
      />
    </Section>
  );
}
