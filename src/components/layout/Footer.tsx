import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Star, Facebook, Instagram } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/amenities", label: "Amenities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
  { href: "/check-availability", label: "Book Now" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-forest text-primary-foreground">
      <div className="container py-10 sm:py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.logoUrl}
                alt={siteConfig.businessName}
                className="h-8 w-8 sm:h-9 sm:w-9 md:h-12 md:w-12"
              />
              <h3 className="font-display text-base sm:text-lg font-semibold">
                {siteConfig.businessName}
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-primary-foreground/80">
              {siteConfig.category} • Experience nature's tranquility at our
              family-friendly resort.
            </p>

            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${i < Math.floor(siteConfig.rating)
                      ? "fill-gold text-gold"
                      : "text-primary-foreground/40"
                    }`}
                />
              ))}
              <span className="ml-2 text-xs sm:text-sm">
                {siteConfig.rating} ({siteConfig.totalReviews})
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-3 font-display text-base sm:text-lg font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-1.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-xs sm:text-sm text-primary-foreground/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-3 font-display text-base sm:text-lg font-semibold">
              Contact Us
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-start gap-2 text-xs sm:text-sm text-primary-foreground/80 hover:text-gold"
                >
                  <Phone className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-start gap-2 text-xs sm:text-sm text-primary-foreground/80 hover:text-gold"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs sm:text-sm text-primary-foreground/80">
                <MapPin className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span>{siteConfig.address.full}</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-3 font-display text-base sm:text-lg font-semibold">
              Follow Us
            </h4>

            <div className="flex gap-3">
              {[
                { href: siteConfig.social.facebook, icon: Facebook, label: "Facebook" },
                { href: siteConfig.social.instagram, icon: Instagram, label: "Instagram" },
                { href: siteConfig.social.google, icon: Star, label: "Google" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-forest-dark transition-colors"
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </a>
              ))}
            </div>

            <p className="mt-3 text-[10px] sm:text-xs text-primary-foreground/60">
              Plus Code: {siteConfig.address.plusCode}
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-primary-foreground/10 bg-forest-dark">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2 py-3 text-[10px] sm:text-xs text-primary-foreground/60 text-center sm:text-left">
          <p>
            © {currentYear} {siteConfig.businessName}. All rights reserved.
          </p>
          <p>A nature retreat for families.</p>
        </div>
      </div>
    </footer>
  );
}
