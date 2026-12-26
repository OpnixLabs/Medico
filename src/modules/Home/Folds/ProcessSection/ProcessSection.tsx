"use client";

import { ArrowRight02Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { DescriptionText, HeaderText, InquiryDialog, Section } from "@/shared";
import { ProcessTimelinePath } from "./ProcessTimelinePath";

interface ProcessStep {
  number: string;
  label: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  align: "left" | "right";
}

const steps: ProcessStep[] = [
  {
    number: "01",
    label: "Step 1 · Online",
    title: "Verify",
    description:
      "Check our UP FSDA Form 20 & Form 21 drug licenses, registered pharmacist credentials, and medicine categories right from your phone.",
    bullets: [
      "Form 20 & Form 21 verified publicly",
      "Supervised by a UPPC-registered pharmacist",
    ],
    image:
      "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Verified pharmacy medicines and prescription bottles",
    align: "left",
  },
  {
    number: "02",
    label: "Step 2 · WhatsApp or Call",
    title: "Enquire",
    description:
      "Send your medicine names or a photo of your doctor's prescription on WhatsApp, or call our counter directly for instant stock confirmation.",
    bullets: [
      "Fast reply during shop timings",
      "No sign-up or upfront online payment",
    ],
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Healthcare consultation and prescription check",
    align: "right",
  },
  {
    number: "03",
    label: "Step 3 · At the Counter",
    title: "Collect",
    description:
      "Pick up 100% genuine, batch-verified medicines from our licensed Lucknow counter with proper GST billing and dosage guidance.",
    bullets: [
      "Genuine manufacturer-sealed stock",
      "Proper GST invoice & pharmacist support",
    ],
    image:
      "https://images.unsplash.com/photo-1687200266857-764ef12cfdd1?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Packaged medicines and wellness supplements ready for pickup",
    align: "left",
  },
];

export function ProcessSection() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [activeCount, setActiveCount] = useState(1);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const badgeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const handleActiveChange = useCallback((count: number) => {
    setActiveCount((prev) => (prev === count ? prev : count));
  }, []);

  return (
    <Section id="how-it-works">
      <div className="mx-auto max-w-2xl text-center">
        <HeaderText
          as="h2"
          className="text-3xl leading-tight tracking-tight sm:text-5xl"
        >
          <span className="block text-foreground">How ordering works</span>
          <span className="block text-muted-foreground/80">
            in three simple steps.
          </span>
        </HeaderText>

        <DescriptionText className="mx-auto mt-4 max-w-lg text-sm sm:text-base">
          No app downloads, no account sign-up—just verified medicines from a
          licensed local counter.
        </DescriptionText>
      </div>

      <div
        ref={containerRef}
        className="relative mt-14 space-y-16 pb-16 sm:mt-16 lg:space-y-24 lg:pb-20"
      >
        <ProcessTimelinePath
          containerRef={containerRef}
          rowRefs={rowRefs}
          badgeRefs={badgeRefs}
          onActiveChange={handleActiveChange}
        />

        {steps.map((step, index) => {
          const isImageRight = step.align === "left";
          const isActive = index < activeCount;

          return (
            <div
              key={step.number}
              ref={(el) => {
                rowRefs.current[index] = el;
              }}
              className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Text column */}
              <div
                className={cn(
                  "flex gap-5 lg:col-span-6",
                  isImageRight ? "lg:order-1" : "lg:order-2 lg:pl-6",
                )}
              >
                {/* Numbered step badge */}
                <div className="flex shrink-0 flex-col items-center pt-1">
                  <span
                    ref={(el) => {
                      badgeRefs.current[index] = el;
                    }}
                    className={cn(
                      "relative z-10 inline-flex size-9 items-center justify-center rounded-full text-xs font-semibold transition-all duration-300",
                      isActive
                        ? "bg-primary text-primary-foreground ring-6 ring-primary/15"
                        : "border border-border bg-background text-muted-foreground ring-6 ring-background",
                    )}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Step copy */}
                <div className="flex-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    {step.label}
                  </p>
                  <h3 className="mt-2 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {step.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-border/80 pt-5">
                    {step.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2.5 text-sm font-medium text-foreground/90"
                      >
                        <HugeiconsIcon
                          icon={Tick02Icon}
                          strokeWidth={2.2}
                          className="size-4 shrink-0 text-primary"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Image column */}
              <div
                className={cn(
                  "pl-14 lg:col-span-6 lg:pl-0",
                  isImageRight ? "lg:order-2" : "lg:order-1",
                )}
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border/70 bg-muted shadow-sm">
                  <Image
                    src={step.image}
                    alt={step.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom centered CTA */}
      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={() => setInquiryOpen(true)}
          className="group inline-flex items-center gap-2 border-b border-border pb-1 text-sm font-medium text-foreground transition-colors hover:border-foreground"
        >
          <span>Enquire on WhatsApp</span>
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            strokeWidth={2}
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </div>

      <InquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} />
    </Section>
  );
}
