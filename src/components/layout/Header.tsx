import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/amenities", label: "Amenities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between md:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 md:gap-3">
          <img
            src={siteConfig.logoUrl}
            alt={siteConfig.businessName}
            className="h-8 w-8 md:h-12 md:w-12"
          />
          <span className="font-display text-base font-semibold text-foreground md:text-xl">
            {siteConfig.businessName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                cn(
                  "relative text-sm md:text-base font-medium transition-all duration-300",
                  "hover:text-primary",
                  isActive
                    ? "text-primary after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-primary"
                    : "text-muted-foreground"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex">
          <Button
            asChild
            size="sm"
            className="bg-primary text-sm hover:bg-primary/90 md:text-base"
          >
            <Link to="/check-availability">Check Availability</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="flex items-center justify-center lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-5 w-5 text-foreground" />
          ) : (
            <Menu className="h-5 w-5 text-foreground" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="container flex flex-col py-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    "py-2 text-sm font-medium transition-all",
                    "hover:text-primary",
                    isActive
                      ? "text-primary border-l-4 border-primary pl-3 bg-primary/10"
                      : "text-muted-foreground"
                  )
                }
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-3 flex flex-col gap-3 border-t border-border pt-3">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <Phone className="h-3.5 w-3.5" />
                {siteConfig.contact.phone}
              </a>

              <Button
                asChild
                size="sm"
                className="w-full bg-primary text-sm hover:bg-primary/90"
              >
                <Link
                  to="/check-availability"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Check Availability
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
