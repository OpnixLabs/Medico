import type React from "react";
import { cn } from "@/lib/utils";

export interface DescriptionTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
  className?: string;
}

export function DescriptionText({
  children,
  className,
  ...props
}: DescriptionTextProps) {
  return (
    <p
      className={cn(
        "max-w-2xl text-base leading-[1.6] text-muted-foreground sm:text-lg",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}
