import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
import type { TrustBadge } from "@/config/site";
import { cn } from "@/lib/utils";

interface SocialProofProps {
  badges: readonly TrustBadge[];
  ratingText: string;
  statText: string;
  className?: string;
}

export function SocialProof({
  badges,
  ratingText,
  statText,
  className,
}: SocialProofProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm",
        className,
      )}
    >
      <AvatarGroup className="-space-x-2">
        {badges.map((badge) => (
          <Avatar
            key={badge.name}
            size="sm"
            className="size-7 ring-2 ring-background after:border-transparent"
          >
            {badge.src ? (
              <AvatarImage src={badge.src} alt={badge.name} />
            ) : null}
            <AvatarFallback
              className={cn(
                "text-xs font-semibold tracking-tight",
                badge.fallbackClassName,
              )}
            >
              {badge.initials}
            </AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>

      <div className="flex flex-wrap items-center justify-center gap-2 leading-none">
        <span className="font-medium text-foreground/90">{ratingText}</span>
        <span aria-hidden="true" className="text-muted-foreground/70">
          •
        </span>
        <span className="text-muted-foreground">{statText}</span>
      </div>
    </div>
  );
}
