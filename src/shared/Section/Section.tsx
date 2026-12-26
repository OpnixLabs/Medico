import { cn } from "@/lib/utils";
import type { SectionPadding, SectionProps, SectionSize } from "./SectionTypes";

const sizeClasses: Record<SectionSize, string> = {
  default: "max-w-7xl",
  narrow: "max-w-3xl",
  wide: "max-w-[1440px]",
};

const paddingClasses: Record<SectionPadding, string> = {
  default: "py-16 md:py-24",
  compact: "py-12 md:py-16",
  hero: "pt-20 pb-24 sm:pt-28 sm:pb-32",
  none: "py-0",
};

export function Section({
  id,
  as: Component = "section",
  padding = "default",
  size = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <Component
      id={id}
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        sizeClasses[size],
        paddingClasses[padding],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
