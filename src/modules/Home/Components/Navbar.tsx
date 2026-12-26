"use client";

import {
  ArrowDown01Icon,
  Cancel01Icon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { siteConfig } from "@/config/site";
import { InquiryDialog, Logo, Section } from "@/shared";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full text-white shadow-sm">
      {/* Top utility bar */}
      <div className="bg-[#034d34]">
        <Section
          as="div"
          padding="none"
          className="flex h-14 items-center justify-between"
        >
          <Logo inverted />

          <nav
            aria-label="Utility navigation"
            className="hidden items-center gap-7 sm:flex"
          >
            {siteConfig.topNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-sm text-sm font-semibold text-white/95 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex size-9 items-center justify-center rounded-md border border-white/25 text-white transition-colors hover:bg-white/10 sm:hidden"
          >
            <HugeiconsIcon
              icon={mobileOpen ? Cancel01Icon : Menu01Icon}
              strokeWidth={1.9}
              className="size-4"
            />
          </button>
        </Section>
      </div>

      {/* Secondary navigation bar */}
      <div className="hidden bg-[#1e6a42] sm:block">
        <Section
          as="div"
          padding="none"
          className="flex h-12 items-center justify-between"
        >
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-7"
          >
            {siteConfig.navDropdowns.map((dropdown) => (
              <DropdownMenu key={dropdown.label} modal={false}>
                <DropdownMenuTrigger className="inline-flex items-center gap-1 rounded-sm py-1 text-sm font-medium text-white/95 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60">
                  <span>{dropdown.label}</span>
                  <HugeiconsIcon
                    icon={ArrowDown01Icon}
                    strokeWidth={2}
                    className="size-3.5 text-white/85"
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  sideOffset={8}
                  className="min-w-48 rounded-xl"
                >
                  {dropdown.items.map((item) => (
                    <DropdownMenuItem
                      key={item.label}
                      render={<Link href={item.href} />}
                    >
                      {item.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setInquiryOpen(true)}
              className="inline-flex h-8 items-center justify-center rounded-full border border-white/85 px-5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#034d34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              {siteConfig.ctaLabel}
            </button>
            <a
              href={siteConfig.shop.phoneHref}
              className="rounded-sm text-sm font-semibold text-white/95 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              {siteConfig.callLabel}
            </a>
          </div>
        </Section>
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="border-t border-white/15 bg-[#1e6a42] px-4 py-4 sm:hidden">
          <div className="space-y-4">
            <div className="flex gap-5 border-b border-white/15 pb-3">
              {siteConfig.topNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold text-white/95 hover:opacity-80"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {siteConfig.navDropdowns.map((dropdown) => (
              <div key={dropdown.label} className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
                  {dropdown.label}
                </p>
                <div className="flex flex-col">
                  {dropdown.items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-md py-1.5 text-sm font-medium text-white/90 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex items-center gap-4 border-t border-white/15 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setInquiryOpen(true);
                }}
                className="inline-flex h-9 flex-1 items-center justify-center rounded-full border border-white/85 px-5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#034d34]"
              >
                {siteConfig.ctaLabel}
              </button>
              <a
                href={siteConfig.shop.phoneHref}
                className="text-sm font-semibold text-white/95 hover:opacity-80"
              >
                {siteConfig.callLabel}
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <InquiryDialog open={inquiryOpen} onOpenChange={setInquiryOpen} />
    </header>
  );
}
