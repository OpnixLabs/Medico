import { Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { ComparisonColumn } from "@/config/site";
import { cn } from "@/lib/utils";

interface ComparisonCardProps {
  column: ComparisonColumn;
}

export function ComparisonCard({ column }: ComparisonCardProps) {
  const isDark = column.variant === "dark";

  return (
    <div
      className={cn(
        "rounded-2xl p-6 sm:p-8",
        isDark
          ? "border border-white/10 bg-[#121310] text-white"
          : "bg-muted/85 text-foreground",
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 pb-4 border-b",
          isDark ? "border-white/10" : "border-border/80",
        )}
      >
        {isDark ? (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="size-[18px] shrink-0 text-emerald-500"
          >
            <path
              d="M4 10H10V16"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <path
              d="M11 5H19V13"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <path
              d="M19 5L12 12"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="square"
            />
          </svg>
        ) : null}
        <h3
          className={cn(
            "text-lg font-medium tracking-[-0.02em]",
            isDark ? "text-white" : "text-muted-foreground",
          )}
        >
          {column.title}
        </h3>
      </div>

      <ul
        className={cn(
          "divide-y",
          isDark ? "divide-white/10" : "divide-border/70",
        )}
      >
        {column.items.map((item) => (
          <li key={item} className="flex items-center gap-3 py-4">
            <HugeiconsIcon
              icon={isDark ? Tick02Icon : Cancel01Icon}
              strokeWidth={2}
              className={cn(
                "size-4 shrink-0",
                isDark ? "text-white/90" : "text-muted-foreground/80",
              )}
            />
            <span
              className={cn(
                "text-sm sm:text-[15px]",
                isDark ? "font-medium text-white/95" : "text-muted-foreground",
              )}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
