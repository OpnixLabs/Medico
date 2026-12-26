"use client";

import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Section } from "@/shared";
import { TestimonialCard } from "./TestimonialCard";

function EdgeFadeMasks() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background via-background/85 to-transparent sm:w-44"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background via-background/85 to-transparent sm:w-44"
      />
    </>
  );
}

export interface TestimonialsSectionProps {
  pauseOnHover?: boolean;
}

export function TestimonialsSection({
  pauseOnHover = true,
}: TestimonialsSectionProps) {
  const { testimonials } = siteConfig;
  const [activeIndex, setActiveIndex] = useState(0);

  const featuredList = testimonials.featured;
  const active = featuredList[activeIndex];

  const topMarqueeItems = [
    ...testimonials.strip.map((item) => ({ ...item, copy: "ta" })),
    ...testimonials.strip.map((item) => ({ ...item, copy: "tb" })),
  ];

  const reversedStrip = [...testimonials.strip].reverse();
  const bottomMarqueeItems = [
    ...reversedStrip.map((item) => ({ ...item, copy: "ba" })),
    ...reversedStrip.map((item) => ({ ...item, copy: "bb" })),
  ];

  function handlePrev() {
    setActiveIndex(
      (prev) => (prev - 1 + featuredList.length) % featuredList.length,
    );
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % featuredList.length);
  }

  return (
    <section
      id="testimonials"
      className="w-full overflow-hidden py-16 sm:py-24"
    >
      {/* Centered featured quote carousel */}
      <Section as="div" padding="none" className="my-12 sm:my-16">
        <div className="flex items-center justify-center gap-4 sm:gap-8 md:gap-12">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden size-10 shrink-0 rounded-lg border-border bg-card text-foreground/80 shadow-sm hover:bg-muted sm:inline-flex"
          >
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              strokeWidth={1.8}
              className="size-4"
            />
          </Button>

          <div className="min-h-60 max-w-2xl text-center">
            <span
              aria-hidden="true"
              className="block select-none font-serif text-4xl leading-none text-primary"
            >
              &ldquo;
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.author}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <blockquote className="mt-4 text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-3xl">
                  {active.quote}
                </blockquote>

                <div className="mt-7 flex items-center justify-center gap-3 text-left">
                  <Avatar
                    size="default"
                    className="size-10 ring-2 ring-background after:border-transparent"
                  >
                    {active.src ? (
                      <AvatarImage src={active.src} alt={active.author} />
                    ) : null}
                    <AvatarFallback
                      className={cn(
                        "text-xs font-semibold",
                        active.fallbackClassName,
                      )}
                    >
                      {active.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {active.author}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {active.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 flex items-center justify-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="size-9 rounded-lg border-border bg-card text-foreground/80 shadow-sm hover:bg-muted sm:hidden"
              >
                <HugeiconsIcon
                  icon={ArrowLeft02Icon}
                  strokeWidth={1.8}
                  className="size-4"
                />
              </Button>

              <Link
                href={testimonials.referenceCta.href}
                className="group inline-flex items-center gap-1.5 border-b border-border pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
              >
                <span>{testimonials.referenceCta.label}</span>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  strokeWidth={2}
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="size-9 rounded-lg border-border bg-card text-foreground/80 shadow-sm hover:bg-muted sm:hidden"
              >
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  strokeWidth={1.8}
                  className="size-4"
                />
              </Button>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden size-10 shrink-0 rounded-lg border-border bg-card text-foreground/80 shadow-sm hover:bg-muted sm:inline-flex"
          >
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              strokeWidth={1.8}
              className="size-4"
            />
          </Button>
        </div>
      </Section>

      {/* Top forward infinite marquee */}
      <div className="relative w-full overflow-hidden py-2">
        <EdgeFadeMasks />
        <div
          className={cn(
            "animate-marquee flex w-max gap-4 px-2 sm:gap-5",
            pauseOnHover && "hover:[animation-play-state:paused]",
          )}
        >
          {topMarqueeItems.map((item) => (
            <TestimonialCard
              key={`${item.author}-${item.copy}`}
              testimonial={item}
            />
          ))}
        </div>
      </div>
      {/* Bottom reverse infinite marquee */}
      <div className="relative w-full overflow-hidden py-2">
        <EdgeFadeMasks />
        <div
          className={cn(
            "animate-marquee-reverse flex w-max gap-4 px-2 sm:gap-5",
            pauseOnHover && "hover:[animation-play-state:paused]",
          )}
        >
          {bottomMarqueeItems.map((item) => (
            <TestimonialCard
              key={`${item.author}-${item.copy}`}
              testimonial={item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
