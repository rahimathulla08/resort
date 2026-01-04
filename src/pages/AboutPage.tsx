import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  TreeDeciduous,
  Users,
  Heart,
  PawPrint,
  Sparkles,
  Award,
} from "lucide-react";
import { Layout } from "@/components/layout";
import { SectionHeader } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export default function AboutPage() {
  return (
    <Layout>
      <Helmet>
        <title>About Us | {siteConfig.businessName}</title>
        <meta
          name="description"
          content={`Learn about ${siteConfig.businessName}, a family-friendly 3-star resort in Telangana offering nature retreats, pet-friendly accommodations, and memorable experiences.`}
        />
      </Helmet>

      {/* Hero Banner */}
      <section className="relative bg-forest py-16 text-primary-foreground md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('images/image-14.png')",
          }}
        />
        <div className="container relative z-10 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gold sm:text-sm">
            Our Story
          </p>
          <h1 className="mb-3 font-display text-3xl font-bold sm:text-4xl md:text-6xl">
            About {siteConfig.businessName}
          </h1>
          <p className="mx-auto max-w-2xl text-base text-primary-foreground/80 sm:text-lg">
            Where nature meets hospitality
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-12 md:py-24">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1">
              <SectionHeader
                subtitle="Welcome"
                title="Your Home Away From Home"
                align="left"
                className="mb-4"
              />
              <div className="space-y-3 text-sm text-muted-foreground sm:text-base">
                <p>
                  Located in the peaceful village of Tolkatta, Telangana,{" "}
                  {siteConfig.businessName} was born from a simple vision: to
                  create a sanctuary where families can reconnect with nature
                  and each other.
                </p>
                <p>
                  As a proudly rated {siteConfig.category}, we combine the warmth
                  of traditional Telugu hospitality with modern comforts across
                  lush green landscapes.
                </p>
                <p>
                  Whether you're celebrating a special occasion or planning a
                  quiet retreat, our team ensures every moment is memorable.
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="aspect-square overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src="/images/image-11.png"
                    alt="Resort exterior"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -right-5 hidden rounded-xl bg-gold p-4 text-center text-forest-dark shadow-lg md:block">
                  <p className="text-3xl font-bold">
                    {siteConfig.rating}★
                  </p>
                  <p className="text-xs font-medium">
                    {siteConfig.totalReviews} Reviews
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gradient-section py-12 md:py-24">
        <div className="container">
          <SectionHeader
            subtitle="Why Choose Us"
            title="What Makes Us Special"
            description="At our core, we believe in creating experiences that matter."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: TreeDeciduous,
                title: "Nature First",
                description:
                  "A true escape into greenery and fresh air, designed to bring you closer to nature.",
              },
              {
                icon: Users,
                title: "Family-Friendly",
                description:
                  "Kid-friendly activities and safe spaces for unforgettable family moments.",
              },
              {
                icon: PawPrint,
                title: "Pet-Friendly",
                description:
                  "We welcome your furry friends with comfort and care.",
              },
              {
                icon: Heart,
                title: "Warm Hospitality",
                description:
                  "Legendary Telugu hospitality that treats every guest like family.",
              },
              {
                icon: Sparkles,
                title: "Modern Comfort",
                description:
                  "AC rooms, Wi-Fi, and modern amenities without losing the nature vibe.",
              },
              {
                icon: Award,
                title: "Trusted Quality",
                description: `Rated ${siteConfig.rating}★ by ${siteConfig.totalReviews} happy guests.`,
              },
            ].map((value, i) => (
              <div
                key={i}
                className="rounded-xl bg-card p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <value.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-1 font-display text-lg font-semibold">
                  {value.title}
                </h3>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
