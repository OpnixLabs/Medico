"use client";

import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { DescriptionText, HeaderText, Section } from "@/shared";
import { FaqAccordionItem } from "./FaqAccordionItem";

export function FaqSection() {
  const { faq } = siteConfig;
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  function handleToggle(question: string) {
    setOpenQuestion((prev) => (prev === question ? null : question));
  }

  return (
    <Section id="faq">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          FAQ
        </p>
        <HeaderText
          as="h2"
          className="mt-3 text-3xl leading-tight tracking-tight sm:text-5xl"
        >
          <span className="text-foreground">Frequently asked </span>
          <span className="text-muted-foreground/80">questions.</span>
        </HeaderText>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h3 className="text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-4xl">
            <span className="block whitespace-pre-line">
              {faq.headingPrimary}
            </span>
            <span className="block text-muted-foreground/80">
              {faq.headingMuted}
            </span>
          </h3>

          <DescriptionText className="mt-5 max-w-xs text-sm sm:text-base">
            {faq.description}
          </DescriptionText>

          <a
            href={`mailto:${faq.contactEmail}`}
            className="group mt-6 inline-flex items-center gap-2 border-b border-border pb-1 text-sm font-medium text-foreground transition-colors hover:border-foreground"
          >
            <span>{faq.contactEmail}</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              strokeWidth={1.9}
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {faq.items.map((item) => (
            <FaqAccordionItem
              key={item.question}
              item={item}
              isOpen={openQuestion === item.question}
              onToggle={() => handleToggle(item.question)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
