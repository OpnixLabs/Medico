import type React from "react";
import { cn } from "@/lib/utils";

export interface HeaderTextProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function HeaderText({
  children,
  className,
  as: Component = "h2",
  ...props
}: HeaderTextProps) {
  return (
    <Component
      className={cn(
        "text-3xl font-medium tracking-[-0.035em] text-foreground sm:text-4xl md:text-5xl",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
