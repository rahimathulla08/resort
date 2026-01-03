import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  MessageCircle,
} from "lucide-react";
import { Layout } from "@/components/layout";
import { SectionHeader } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=Hi! I'm interested in booking a stay at ${siteConfig.businessName}.`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    siteConfig.address.full
  )}`;

  return (
    <Layout>
      <Helmet>
        <title>Contact & Location | {siteConfig.businessName}</title>
        <meta
          name="description"
          content={`Contact ${siteConfig.businessName}. Located at ${siteConfig.address.full}.`}
        />
      </Helmet>

      {/* Hero Banner */}
      <section className="relative bg-forest py-16 text-primary-foreground md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('images/image-3.jpg')",
          }}
        />
        <div className="container relative z-10 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gold sm:text-sm">
            Get In Touch
          </p>
          <h1 className="mb-3 font-display text-3xl font-bold sm:text-4xl md:text-6xl">
            Contact & Location
          </h1>
          <p className="mx-auto max-w-2xl text-base text-primary-foreground/80 sm:text-lg">
            We're here to help with your booking inquiries and travel plans
          </p>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section className="py-14 md:py-24">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <SectionHeader
                subtitle="Reach Us"
                title="Contact Information"
                align="left"
                className="mb-6"
              />

              <div className="space-y-5">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Phone</p>
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <MessageCircle className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">WhatsApp</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Address</p>
                    <p className="text-sm text-muted-foreground">
                      {siteConfig.address.street}
                      <br />
                      {siteConfig.address.area},{" "}
                      {siteConfig.address.state}{" "}
                      {siteConfig.address.pincode}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Plus Code: {siteConfig.address.plusCode}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Reception Hours</p>
                    <p className="text-sm text-muted-foreground">
                      24/7 — We're always here for you
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-gold text-forest-dark hover:bg-gold-light"
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp Us
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation className="mr-2 h-4 w-4" />
                    Get Directions
                  </a>
                </Button>
              </div>
            </div>

            {/* Map */}
            <div>
              <SectionHeader
                subtitle="Find Us"
                title="Our Location"
                align="left"
                className="mb-6"
              />

              <div className="aspect-square overflow-hidden rounded-xl bg-muted shadow-lg lg:aspect-[4/3]">
                <iframe
                  src={siteConfig.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${siteConfig.businessName} Location Map`}
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
