import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export function HeroSection() {
  const images = [
    "/images/image-1.png",
    "/images/image-14.png",
    "/images/image-13.png",
    "/images/image-9.png",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-forest-dark">
      {/* Background Carousel */}
      <div className="absolute inset-0">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0"
              }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/80 via-forest-dark/60 to-forest-dark/90" />
      </div>

      {/* Content */}
      <div className="container relative z-10 flex min-h-[90vh] flex-col items-center justify-center px-4 py-20 text-center">
        {/* Category Badge */}
        <div className="mb-6 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-sm font-medium text-gold">
          {siteConfig.category}
        </div>

        {/* Main Title */}
        <h1 className="mb-4 font-display text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          {siteConfig.businessName}
        </h1>

        {/* Tagline */}
        <p className="mb-8 max-w-2xl text-lg text-primary-foreground/80 sm:text-xl">
          {siteConfig.tagline} — A family-friendly retreat surrounded by nature's
          beauty in Telangana.
        </p>

        {/* Location */}
        <div className="mb-10 flex items-center gap-2 text-primary-foreground/70">
          <MapPin className="h-4 w-4" />
          <span>
            {siteConfig.address.area}, {siteConfig.address.state}
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-gold px-8 text-lg font-semibold text-forest-dark hover:bg-gold-light"
          >
            <Link to="/check-availability">Check Availability</Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary-foreground/30 bg-transparent px-8 text-lg text-primary-foreground hover:bg-primary-foreground/10"
          >
            <Link to="/gallery">View Gallery</Link>
          </Button>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 50L48 45.7C96 41.3 192 32.7 288 30.2C384 27.7 480 31.3 576 38.5C672 45.7 768 56.3 864 58.8C960 61.3 1056 55.7 1152 48.5C1248 41.3 1344 32.7 1392 28.3L1440 24V100H0V50Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
}
