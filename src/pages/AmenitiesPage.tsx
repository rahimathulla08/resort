import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { SectionHeader, AmenityCard } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export default function AmenitiesPage() {
  return (
    <Layout>
      <Helmet>
        <title>Amenities | {siteConfig.businessName}</title>
        <meta
          name="description"
          content={`Discover the amenities at ${siteConfig.businessName}: outdoor pool, free Wi-Fi, AC rooms, pet-friendly facilities, room service, and child-friendly spaces.`}
        />
      </Helmet>

      {/* Hero Banner */}
      <section className="relative bg-forest py-16 text-primary-foreground md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('/images/image-4.png')",
          }}
        />
        <div className="container relative z-10 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gold sm:text-sm">
            Comfort & Convenience
          </p>
          <h1 className="mb-3 font-display text-3xl font-bold sm:text-4xl md:text-6xl">
            Resort Amenities
          </h1>
          <p className="mx-auto max-w-2xl text-base text-primary-foreground/80 sm:text-lg">
            Everything you need for a perfect stay, thoughtfully designed for your comfort
          </p>
        </div>
      </section>

      {/* All Amenities Grid */}
      <section className="py-12 md:py-24">
        <div className="container">
          <SectionHeader
            subtitle="What We Offer"
            title="Amenities & Facilities"
            description="From relaxation to recreation, our resort offers a comprehensive range of amenities to make your stay unforgettable."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.amenities.map((amenity, index) => (
              <AmenityCard
                key={amenity.id}
                title={amenity.title}
                description={amenity.description}
                icon={amenity.icon}
                variant={index === 0 ? "featured" : "default"}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
