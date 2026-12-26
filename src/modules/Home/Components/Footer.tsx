"use client";

import { Clock01Icon, Message01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { BrandButton, InquiryDialog, Logo, Section } from "@/shared";

export function Footer() {
  const { footer, shop } = siteConfig;
  const [inquiryOpen, setInquiryOpen] = useState(false);

  return (
    <footer className="w-full border-t border-border/60 pt-12 pb-10">
      <Section as="div" padding="none">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-[1.6] text-muted-foreground">
              {footer.tagline}
            </p>

            <div className="mt-6 space-y-2.5">
              <p className="flex items-center gap-2 text-xs font-medium text-foreground">
                <HugeiconsIcon
                  icon={Clock01Icon}
                  strokeWidth={1.8}
                  className="size-4 text-primary"
                />
                <span>{shop.timings}</span>
              </p>

              <BrandButton
                type="button"
                onClick={() => setInquiryOpen(true)}
                className="h-9 px-4 text-sm"
              >
                <HugeiconsIcon
                  icon={Message01Icon}
                  strokeWidth={2}
                  className="size-3.5"
                />
                <span>Enquire on WhatsApp</span>
              </BrandButton>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8 lg:pl-8">
            {footer.columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-medium text-muted-foreground">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href ? (
                        <Link
                          href={link.href}
                          className="text-sm font-medium text-foreground/90 transition-colors hover:text-primary"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          {link.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border/80 pt-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">{footer.copyright}</p>
            <p className="text-[11px] text-muted-foreground/85">
              Drug License Form 20: {shop.form20Number} · Form 21:{" "}
              {shop.form21Number}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-foreground/85 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <InquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} />
    </footer>
  );
}
