import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Testimonial } from "@/config/site";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="flex min-h-44 w-80 shrink-0 flex-col justify-between rounded-2xl border border-border/75 bg-card p-5 transition-colors hover:border-border sm:w-96 sm:p-6">
      <p className="text-sm leading-relaxed text-foreground/85">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="mt-5 flex items-center gap-3">
        <Avatar size="default" className="size-9 after:border-transparent">
          {testimonial.src ? (
            <AvatarImage src={testimonial.src} alt={testimonial.author} />
          ) : null}
          <AvatarFallback
            className={cn(
              "text-xs font-semibold",
              testimonial.fallbackClassName,
            )}
          >
            {testimonial.initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">
            {testimonial.author}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {testimonial.role}
          </p>
        </div>
      </div>
    </article>
  );
}
