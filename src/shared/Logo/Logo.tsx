import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export interface LogoProps {
  className?: string;
  href?: string;
  inverted?: boolean;
  showText?: boolean;
  size?: number;
}

export function Logo({
  className,
  href = "/",
  inverted = false,
  showText = true,
  size = 24,
}: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        !inverted && "text-foreground",
        className,
      )}
    >
      <Image
        src="/logo.webp"
        alt={`${siteConfig.name} logo`}
        width={size}
        height={size}
        priority
        className={cn(
          "shrink-0 object-contain",
          !inverted && "invert dark:invert-0",
        )}
      />
      {showText ? (
        <span className="text-[22px] font-bold leading-none capitalize tracking-[-0.03em]">
          {siteConfig.name}
        </span>
      ) : null}
    </Link>
  );
}
