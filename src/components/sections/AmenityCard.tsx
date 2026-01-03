import {
  Wifi,
  Waves,
  Wind,
  PawPrint,
  Bell,
  Baby,
  LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AmenityCardProps {
  title: string;
  description: string;
  icon: string;
  variant?: "default" | "featured";
  className?: string;
}

const iconMap: Record<string, LucideIcon> = {
  Wifi: Wifi,
  Waves: Waves,
  Wind: Wind,
  PawPrint: PawPrint,
  ConciergeBell: Bell,
  Baby: Baby,
};

export function AmenityCard({
  title,
  description,
  icon,
  variant = "default",
  className,
}: AmenityCardProps) {
  const IconComponent = iconMap[icon] || Wifi;

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl p-6 transition-all duration-300",
        variant === "featured"
          ? "bg-primary text-primary-foreground shadow-lg hover:shadow-xl"
          : "bg-card text-card-foreground shadow-md hover:shadow-lg hover:-translate-y-1",
        className
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          "mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg transition-colors",
          variant === "featured"
            ? "bg-gold text-forest-dark"
            : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
        )}
      >
        <IconComponent className="h-7 w-7" />
      </div>

      {/* Content */}
      <h3 className="mb-2 font-display text-xl font-semibold">{title}</h3>
      <p
        className={cn(
          "text-sm",
          variant === "featured"
            ? "text-primary-foreground/80"
            : "text-muted-foreground"
        )}
      >
        {description}
      </p>

      {/* Decorative Corner */}
      <div
        className={cn(
          "absolute -bottom-2 -right-2 h-16 w-16 rounded-full opacity-10 transition-transform duration-300 group-hover:scale-150",
          variant === "featured" ? "bg-gold" : "bg-primary"
        )}
      />
    </div>
  );
}
