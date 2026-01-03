import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/siteConfig";

interface RatingBadgeProps {
  variant?: "light" | "dark" | "card";
  showReviewCount?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function RatingBadge({
  variant = "light",
  showReviewCount = true,
  size = "md",
  className,
}: RatingBadgeProps) {
  const starSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  const textSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  const ratingSize = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-lg px-3 py-1.5",
        variant === "light" && "bg-primary-foreground/10 backdrop-blur-sm",
        variant === "dark" && "bg-forest/10",
        variant === "card" && "bg-gold/10 border border-gold/20",
        className
      )}
    >
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn(
              starSizes[size],
              i < Math.floor(siteConfig.rating)
                ? "fill-gold text-gold"
                : variant === "light"
                ? "text-primary-foreground/40"
                : "text-muted-foreground"
            )}
          />
        ))}
      </div>
      <span
        className={cn(
          "font-semibold",
          ratingSize[size],
          variant === "light" ? "text-primary-foreground" : "text-foreground"
        )}
      >
        {siteConfig.rating}
      </span>
      {showReviewCount && (
        <span
          className={cn(
            textSizes[size],
            variant === "light"
              ? "text-primary-foreground/70"
              : "text-muted-foreground"
          )}
        >
          ({siteConfig.totalReviews} reviews)
        </span>
      )}
    </div>
  );
}
