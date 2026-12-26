import type React from "react";

export type SectionElement = "section" | "div" | "header" | "footer" | "nav";
export type SectionPadding = "default" | "compact" | "hero" | "none";
export type SectionSize = "default" | "narrow" | "wide";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  as?: SectionElement;
  padding?: SectionPadding;
  size?: SectionSize;
  className?: string;
  children: React.ReactNode;
}
