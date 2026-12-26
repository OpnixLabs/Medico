"use client";

import { ArrowUpRight01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { DescriptionText, HeaderText, InquiryDialog, Section } from "@/shared";

interface DisclosureItem {
  id: string;
  number: string;
  label: string;
  rightText: string;
  description: string;
  highlights: string[];
  footerNote: string;
  ctaLabel: string;
}

export function LicenseCredentialsSection() {
  const { shop, pharmacist } = siteConfig;
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const disclosures: DisclosureItem[] = [
    {
      id: "form-20",
      number: "01",
      label: "Drug License — Form 20",
      rightText: shop.form20Number,
      description:
        "Authorizes retail sale and stocking of general allopathic medicines under the Drugs & Cosmetics Act, 1940.",
      highlights: [
        `Holder: ${shop.licenseHolder}`,
        "General retail stock",
        "UP FSDA approved",
        "Framed at counter",
      ],
      footerNote: "Issued by UP FSDA",
      ctaLabel: "Enquire now",
    },
    {
      id: "form-21",
      number: "02",
      label: "Drug License — Form 21",
      rightText: shop.form21Number,
      description:
        "Authorizes retail sale and proper cold-chain storage of Schedule C & C1 medicines including vaccines and antibiotics.",
      highlights: [
        `Holder: ${shop.licenseHolder}`,
        "Schedules C & C1",
        "Cold-chain storage",
        "Batch-bill verified",
      ],
      footerNote: "Valid retail premises",
      ctaLabel: "Enquire now",
    },
    {
      id: "pharmacist",
      number: "03",
      label: "Registered Pharmacist",
      rightText: pharmacist.registrationNumber,
      description: `${pharmacist.name} (${pharmacist.qualification}) supervises all prescription dispensing at the counter.`,
      highlights: [
        pharmacist.status,
        "UPPC registered",
        "Dosage guidance",
        "Direct consultation",
      ],
      footerNote: "Uttar Pradesh Pharmacy Council",
      ctaLabel: "Enquire now",
    },
    {
      id: "address",
      number: "04",
      label: "Premises Address",
      rightText: shop.shortAddress,
      description: shop.address,
      highlights: [
        shop.timings,
        shop.phoneDisplay,
        "Counter pickup",
        "GST billing",
      ],
      footerNote: "Open 7 days a week",
      ctaLabel: "Call or WhatsApp",
    },
    {
      id: "policy",
      number: "05",
      label: "Prescription Policy",
      rightText: "Schedule H / H1",
      description: `${shop.prescriptionPolicy} ${shop.prohibitedNotice}`,
      highlights: [
        "Valid Rx required",
        "No NDPS online",
        "No Schedule X",
        "Patient privacy",
      ],
      footerNote: "Drugs & Cosmetics Rules",
      ctaLabel: "Ask pharmacist",
    },
    {
      id: "qr",
      number: "06",
      label: "Counter QR & Records",
      rightText: "Live verification",
      description:
        "Walk-in customers and Drug Inspectors can scan the counter QR code to view live licensing details and credentials.",
      highlights: [
        "Billing counter QR",
        "Public disclosure",
        "Instant verification",
        `Updated ${shop.lastStockUpdated}`,
      ],
      footerNote: shop.counterUrl.replace("https://", ""),
      ctaLabel: "Enquire now",
    },
  ];

  const [activeId, setActiveId] = useState<string>(disclosures[0].id);
  const active =
    disclosures.find((item) => item.id === activeId) ?? disclosures[0];

  return (
    <Section id="licenses">
      <div className="mx-auto max-w-2xl text-center">
        <HeaderText
          as="h2"
          className="text-3xl leading-tight tracking-tight sm:text-5xl"
        >
          <span className="block text-foreground">Verified licenses</span>
          <span className="block text-muted-foreground/80">
            and pharmacist records.
          </span>
        </HeaderText>

        <DescriptionText className="mx-auto mt-4 max-w-lg text-sm sm:text-base">
          Select any disclosure to inspect our official UP FSDA license details
          and registered pharmacist credentials.
        </DescriptionText>
      </div>

      <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-12">
        {/* Left numbered list matching reference exactly */}
        <div className="flex flex-col justify-center divide-y divide-border/80 border-y border-border/80 lg:col-span-7">
          {disclosures.map((item) => {
            const isActive = item.id === active.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors sm:py-6"
              >
                <div className="flex min-w-0 items-center gap-5 sm:gap-7">
                  <span className="w-6 shrink-0 text-xs font-medium text-muted-foreground/80">
                    {item.number}
                  </span>
                  <span
                    className={cn(
                      "truncate text-xl font-medium tracking-tight transition-colors sm:text-2xl md:text-3xl",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground/85",
                    )}
                  >
                    {item.label}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <span className="hidden text-xs font-medium text-muted-foreground sm:inline sm:text-sm">
                    {item.rightText}
                  </span>
                  {isActive ? (
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform group-hover:translate-x-0.5">
                      <HugeiconsIcon
                        icon={ArrowUpRight01Icon}
                        strokeWidth={2}
                        className="size-4"
                      />
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right dark overlay photo card matching reference */}
        <div className="lg:col-span-5">
          <div className="relative flex h-full min-h-96 flex-col justify-end overflow-hidden rounded-2xl bg-neutral-950 p-6 text-white sm:p-8">
            <Image
              src="/images/medico-express.webp"
              alt="Licensed pharmacy counter verification"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-black/0" />

            <div className="relative z-10">
              <p className="text-sm leading-relaxed text-white/95 sm:text-base">
                {active.description}
              </p>

              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-white/90 sm:text-sm">
                {active.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2">
                    <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-sm bg-white text-neutral-950">
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        strokeWidth={3}
                        className="size-3"
                      />
                    </span>
                    <span className="truncate">{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/20 pt-4 text-xs sm:text-sm">
                <span className="text-white/75">{active.footerNote}</span>
                <button
                  type="button"
                  onClick={() => setInquiryOpen(true)}
                  className="inline-flex items-center gap-1.5 font-semibold text-white transition-opacity hover:opacity-80"
                >
                  <span>{active.ctaLabel}</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    strokeWidth={2}
                    className="size-3.5"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-5 text-center text-xs text-muted-foreground">
        {shop.demoNotice}
      </p>

      <InquiryDialog
        open={inquiryOpen}
        onOpenChange={setInquiryOpen}
        itemName={active.label}
      />
    </Section>
  );
}
