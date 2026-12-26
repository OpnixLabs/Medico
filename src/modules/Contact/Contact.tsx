"use client";

import {
  ArrowUpRight01Icon,
  Call02Icon,
  Clock01Icon,
  Location01Icon,
  Mail01Icon,
  Message01Icon,
  Shield01Icon,
  UserCheck01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Footer } from "@/modules/Home/Components/Footer";
import { Navbar } from "@/modules/Home/Components/Navbar";
import {
  BrandButton,
  Breadcrumb,
  DescriptionText,
  HeaderText,
  InquiryDialog,
  Section,
} from "@/shared";

export function Contact() {
  const { shop, pharmacist } = siteConfig;
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.address)}`;

  const details = [
    {
      icon: Location01Icon,
      label: "Store Address",
      value: shop.address,
    },
    {
      icon: Clock01Icon,
      label: "Opening Hours",
      value: shop.timings,
    },
    {
      icon: Call02Icon,
      label: "Phone",
      value: shop.phoneDisplay,
      href: shop.phoneHref,
    },
    {
      icon: Mail01Icon,
      label: "Email",
      value: shop.email,
      href: `mailto:${shop.email}`,
    },
    {
      icon: Shield01Icon,
      label: "Drug Licenses",
      value: `Form 20: ${shop.form20Number} · Form 21: ${shop.form21Number}`,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <Navbar />
      <main className="flex-1">
        <Section padding="compact">
          <Breadcrumb items={[{ label: "Contact" }]} className="mb-8" />

          <div className="max-w-2xl">
            <HeaderText
              as="h1"
              className="text-3xl leading-tight tracking-tight sm:text-5xl"
            >
              <span className="block text-foreground">Visit or message</span>
              <span className="block text-muted-foreground/80">
                our pharmacy counter.
              </span>
            </HeaderText>
            <DescriptionText className="mt-4 max-w-lg text-sm sm:text-base">
              Check medicine availability on WhatsApp, call our counter
              directly, or walk in during shop timings.
            </DescriptionText>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-12">
            {/* Left details card */}
            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap gap-3 border-b border-border/75 pb-6">
                <BrandButton
                  type="button"
                  onClick={() => setInquiryOpen(true)}
                  className="h-10 px-5 text-sm"
                >
                  <HugeiconsIcon
                    icon={Message01Icon}
                    strokeWidth={2}
                    className="size-4"
                  />
                  <span>Message on WhatsApp</span>
                </BrandButton>

                <a href={shop.phoneHref}>
                  <BrandButton variant="outline" className="h-10 px-5 text-sm">
                    <HugeiconsIcon
                      icon={Call02Icon}
                      strokeWidth={2}
                      className="size-4 text-primary"
                    />
                    <span>Call {shop.phoneDisplay}</span>
                  </BrandButton>
                </a>
              </div>

              <dl className="divide-y divide-border/70">
                {details.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 py-4.5"
                  >
                    <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/8 text-primary">
                      <HugeiconsIcon
                        icon={item.icon}
                        strokeWidth={1.9}
                        className="size-4"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs font-medium text-muted-foreground">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-foreground">
                        {item.href ? (
                          <a
                            href={item.href}
                            className="transition-colors hover:text-primary"
                          >
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right dark store & map card */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#034d34] p-6 text-white shadow-sm sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">
                  Licensed Store Location
                </p>
                <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
                  {shop.firmName}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/85">
                  {shop.address}
                </p>

                <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/15 bg-white/8 p-4">
                  <HugeiconsIcon
                    icon={UserCheck01Icon}
                    strokeWidth={1.9}
                    className="mt-0.5 size-5 shrink-0 text-emerald-300"
                  />
                  <div className="text-xs leading-relaxed text-emerald-50/90">
                    <p className="font-semibold text-white">
                      {pharmacist.name}
                    </p>
                    <p>{pharmacist.qualification}</p>
                    <p className="mt-1 font-mono text-emerald-200">
                      {pharmacist.registrationNumber}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-6">
                <p className="text-xs leading-relaxed text-emerald-100/80">
                  {shop.prescriptionPolicy}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-white px-4 text-sm font-semibold text-[#034d34] transition-opacity hover:opacity-90"
                  >
                    <span>Open in Google Maps</span>
                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      strokeWidth={2}
                      className="size-4"
                    />
                  </a>

                  <Link
                    href="/#licenses"
                    className="text-xs font-medium text-emerald-100 underline underline-offset-4 transition-opacity hover:opacity-80"
                  >
                    Verify Licenses
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs text-muted-foreground">
            {shop.demoNotice}
          </p>
        </Section>
      </main>
      <Footer />

      <InquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} />
    </div>
  );
}
