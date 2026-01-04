import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, TreeDeciduous, Users, Leaf } from "lucide-react";
import { Layout } from "@/components/layout";
import {
  HeroSection,
  SectionHeader,
  AmenityCard,
  RatingBadge,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export default function HomePage() {
  return (
    <Layout>
      <Helmet>
        <title>{siteConfig.seo.title}</title>
        <meta name="description" content={siteConfig.seo.description} />
        <meta name="keywords" content={siteConfig.seo.keywords} />
      </Helmet>

      {/* Hero Section */}
      <HeroSection />

      {/* About Preview Section */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="space-y-5">
              <SectionHeader
                subtitle="Welcome to"
                title={siteConfig.businessName}
                align="left"
                className="mb-0"
              />

              <p className="text-base text-muted-foreground sm:text-lg">
                Nestled in the peaceful surroundings of Telangana,{" "}
                {siteConfig.businessName} is a premium resort destination designed for luxury
                stays and grand celebrations. Surrounded by lush green lawns and open spaces,
                the resort offers a perfect blend of natural beauty and modern comfort.
              </p>

              <p className="text-sm text-muted-foreground sm:text-base">
                Whether you’re planning a weekend escape, a family gathering, or a memorable
                event such as weddings, haldi, sangeet, or birthday celebrations, our
                attentive team ensures every detail is taken care of. With spacious rooms,
                hygienic facilities, and a serene ambience, Yaara Resorts promises an
                experience that’s both relaxing and unforgettable.
              </p>


              <div className="flex flex-wrap gap-4 pt-3 sm:gap-6 sm:pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 sm:h-10 sm:w-10">
                    <TreeDeciduous className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
                  </div>
                  <span className="text-sm font-medium sm:text-base">
                    Nature Retreat
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 sm:h-10 sm:w-10">
                    <Users className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
                  </div>
                  <span className="text-sm font-medium sm:text-base">
                    Family-Friendly
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 sm:h-10 sm:w-10">
                    <Leaf className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
                  </div>
                  <span className="text-sm font-medium sm:text-base">
                    Pet-Friendly
                  </span>
                </div>
              </div>

              <Button asChild className="mt-3 sm:mt-4">
                <Link to="/about">
                  Learn More About Us{" "}
                  <ArrowRight className="ml-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="/images/image-11.png"
                  alt="Resort room interior"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-5 -left-5 rounded-xl bg-card p-3 shadow-lg sm:-bottom-6 sm:-left-6 sm:p-4 md:p-6">
                <RatingBadge variant="card" size="lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Preview Section */}
      <section className="bg-gradient-section py-12 sm:py-16 md:py-24">
        <div className="container">
          <SectionHeader
            subtitle="What We Offer"
            title="Resort Amenities"
            description="Experience comfort and convenience with our carefully curated amenities designed for your perfect getaway."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.amenities.slice(0, 6).map((amenity, index) => (
              <AmenityCard
                key={amenity.id}
                title={amenity.title}
                description={amenity.description}
                icon={amenity.icon}
                variant={index === 0 ? "featured" : "default"}
              />
            ))}
          </div>

          <div className="mt-8 text-center sm:mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/amenities">
                View All Amenities{" "}
                <ArrowRight className="ml-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="container">
          <SectionHeader
            subtitle="Guest Experiences"
            title="What Our Guests Say"
            description={`Rated ${siteConfig.rating}/5 based on ${siteConfig.totalReviews} reviews on Google`}
          />

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                name: "Vijaya Lakshmi",
                text: "A beautiful resort perfect for weddings and family events. The property is fully furnished, very well maintained, and offers great space for celebrations like haldi, sangeet, and birthdays.",
                rating: 5,
              },
              {
                name: "Uma Devi",
                text: "One of the best resorts we’ve visited. Everything was taken care of perfectly — from cleanliness to hospitality. Rooms and washrooms were spotless and the overall experience was excellent.",
                rating: 5,
              },
              {
                name: "Vinay Kumar",
                text: "Stayed here for multiple events including a bachelor party and sangeet. The lawn area is outstanding and ideal for large celebrations. Highly recommended for event stays.",
                rating: 5,
              },
            ].map((review, i) => (
              <div
                key={i}
                className="rounded-xl bg-card p-4 shadow-md transition-shadow hover:shadow-lg sm:p-6"
              >
                <div className="mb-3 flex items-center gap-1 sm:mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span
                      key={j}
                      className={`text-base sm:text-lg ${j < review.rating ? "text-gold" : "text-muted"
                        }`}
                    >
                      ★
                    </span>
                  ))}
                </div>

                <p className="mb-3 text-sm text-muted-foreground sm:mb-4 sm:text-base">
                  "{review.text}"
                </p>
                <p className="text-sm font-medium text-foreground sm:text-base">
                  {review.name}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center sm:mt-10">
            <Button
              asChild
              size="lg"
              className="bg-gold text-forest-dark hover:bg-gold-light"
            >
              <Link to="/reviews">
                Read All Reviews{" "}
                <ArrowRight className="ml-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
