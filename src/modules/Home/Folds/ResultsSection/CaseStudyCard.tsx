import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import type { MedicineCategory } from "@/config/site";
import { cn } from "@/lib/utils";

interface CaseStudyCardProps {
  study: MedicineCategory;
  onEnquire: (topic: string) => void;
}

export function CaseStudyCard({ study, onEnquire }: CaseStudyCardProps) {
  if (study.featured) {
    return (
      <article className="grid overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)] md:grid-cols-12 md:gap-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted md:col-span-6 md:aspect-auto md:min-h-[460px]">
          <Image
            src={study.image}
            alt={study.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 md:col-span-6 md:p-8">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              {study.brand}
            </p>
            <h3 className="mt-3 text-2xl font-medium leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[28px]">
              {study.title}
            </h3>
            {study.summary ? (
              <p className="mt-3 max-w-md text-sm leading-[1.6] text-muted-foreground">
                {study.summary}
              </p>
            ) : null}
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-2 gap-6 border-t border-border/80 pt-6">
              {study.stats.map((stat) => (
                <div key={stat.label}>
                  <p
                    className={cn(
                      "text-3xl font-medium tracking-[-0.03em] sm:text-4xl",
                      stat.highlight ? "text-primary" : "text-foreground",
                    )}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onEnquire(study.inquiryTopic)}
              className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              <span>{study.ctaLabel}</span>
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                strokeWidth={2}
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted">
        <Image
          src={study.image}
          alt={study.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            {study.brand}
          </p>
          <h3 className="mt-2.5 text-lg font-medium leading-[1.3] tracking-[-0.02em] text-foreground sm:text-[19px]">
            {study.title}
          </h3>
        </div>

        <div className="mt-8">
          <div className="grid grid-cols-2 divide-x divide-border/80 border-t border-border/80 pt-5">
            {study.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(index === 0 ? "pr-4" : "pl-4 sm:pl-5")}
              >
                <p
                  className={cn(
                    "text-2xl font-medium tracking-[-0.03em] sm:text-3xl",
                    stat.highlight ? "text-primary" : "text-foreground",
                  )}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onEnquire(study.inquiryTopic)}
            className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            <span>{study.ctaLabel}</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              strokeWidth={2}
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
