import {
  Clock01Icon,
  Location01Icon,
  QrCodeIcon,
  Shield01Icon,
  Tick02Icon,
  UserCheck01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Section } from "@/shared";

const trustStandards = [
  { label: "FORM 20 LICENSED", icon: Shield01Icon },
  { label: "FORM 21 LICENSED", icon: Shield01Icon },
  { label: "UPPC REGISTERED", icon: UserCheck01Icon },
  { label: "BATCH VERIFIED", icon: Tick02Icon },
  { label: "WEEKLY STOCK UPDATE", icon: Clock01Icon },
  { label: "COUNTER QR READY", icon: QrCodeIcon },
  { label: "GST BILLING", icon: Tick02Icon },
  { label: "UTTAR PRADESH", icon: Location01Icon },
];

export function ComplianceTrustStrip() {
  const marqueeItems = [
    ...trustStandards.map((item) => ({ ...item, copy: "a" })),
    ...trustStandards.map((item) => ({ ...item, copy: "b" })),
  ];

  return (
    <Section
      as="div"
      padding="none"
      className="border-y border-border/60 py-8 sm:py-9"
    >
      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/80">
        UP FSDA &amp; Pharmacy Compliance Standards
      </p>

      <div className="relative mt-5 overflow-hidden">
        {/* Soft left/right fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-background to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-background to-transparent sm:w-24"
        />

        <div className="animate-marquee flex w-max items-center gap-8 pr-8 hover:[animation-play-state:paused] sm:gap-12 sm:pr-12">
          {marqueeItems.map((item) => (
            <div
              key={`${item.label}-${item.copy}`}
              className="flex shrink-0 items-center gap-2.5 text-muted-foreground/85 transition-colors hover:text-foreground"
            >
              <span className="inline-flex size-6 items-center justify-center rounded-md bg-primary/8 text-primary">
                <HugeiconsIcon
                  icon={item.icon}
                  strokeWidth={2}
                  className="size-3.5"
                />
              </span>
              <span className="text-xs font-semibold tracking-[0.12em] whitespace-nowrap sm:text-[13px]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
