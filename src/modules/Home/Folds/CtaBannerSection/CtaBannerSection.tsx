"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { BrandButton, InquiryDialog, Section } from "@/shared";

export function CtaBannerSection() {
  const { shop } = siteConfig;
  const [inquiryOpen, setInquiryOpen] = useState(false);

  return (
    <Section padding="compact">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#121310] px-6 py-14 text-center text-white sm:px-10 sm:py-20">
        <h2 className="mx-auto max-w-xl text-3xl font-medium leading-[1.12] tracking-[-0.035em] text-white sm:text-5xl">
          Need to check a medicine right now?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-[15px]">
          Message our licensed pharmacy counter on WhatsApp or call directly for
          quick stock confirmation.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <BrandButton
            type="button"
            onClick={() => setInquiryOpen(true)}
            className="h-10 rounded-lg px-5 text-sm font-medium"
          >
            Order on WhatsApp
          </BrandButton>
          <a
            href={shop.phoneHref}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-white/25 bg-transparent px-5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Call Shop
          </a>
        </div>
      </div>

      <InquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} />
    </Section>
  );
}
