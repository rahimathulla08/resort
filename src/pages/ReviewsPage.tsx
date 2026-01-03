import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Star, ExternalLink } from "lucide-react";
import { Layout } from "@/components/layout";
import { SectionHeader } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

// Sample reviews
const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    date: "2 weeks ago",
    text:
      "Absolutely loved our stay! The rooms were clean, staff was friendly, and the pool was a hit with the kids. The location is serene and perfect for a family getaway. We'll definitely be back!",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    rating: 5,
    date: "1 month ago",
    text:
      "Beautiful location surrounded by nature. We brought our dog along and they made him feel so welcome. The food was delicious and the service was excellent. Highly recommended for pet owners!",
  },
  {
    id: 3,
    name: "Anjali Reddy",
    rating: 4,
    date: "1 month ago",
    text:
      "Great value for money. The room service was excellent and the overall ambiance was very peaceful. Just what we needed for a relaxing weekend.",
  },
  {
    id: 4,
    name: "Venkat Rao",
    rating: 5,
    date: "2 months ago",
    text:
      "Celebrated our anniversary here and it was magical! The staff arranged a small surprise for us. The pool area is beautiful and the rooms are comfortable.",
  },
  {
    id: 5,
    name: "Meena Iyer",
    rating: 4,
    date: "2 months ago",
    text:
      "Nice resort with good facilities. Kids loved the swimming pool. AC worked perfectly. Food was tasty.",
  },
  {
    id: 6,
    name: "Suresh Naidu",
    rating: 5,
    date: "3 months ago",
    text:
      "One of the best resorts I've stayed at in Telangana. Clean rooms, helpful staff, and great food. Will come again!",
  },
];

export default function ReviewsPage() {
  const fullStars = Math.floor(siteConfig.rating);
  const hasHalfStar = siteConfig.rating % 1 >= 0.5;

  return (
    <Layout>
      <Helmet>
        <title>Reviews | {siteConfig.businessName}</title>
        <meta
          name="description"
          content={`Read guest reviews for ${siteConfig.businessName}. Rated ${siteConfig.rating}/5 based on ${siteConfig.totalReviews} Google reviews.`}
        />
      </Helmet>

      {/* Hero Banner */}
      <section className="relative bg-forest py-16 sm:py-20 md:py-32 text-primary-foreground">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('images/image-2.jpg')" }}
        />
        <div className="container relative z-10 text-center">
          <p className="mb-3 text-xs sm:text-sm font-medium uppercase tracking-wider text-gold">
            Guest Feedback
          </p>
          <h1 className="mb-3 font-display text-3xl font-bold sm:text-4xl md:text-6xl">
            What Our Guests Say
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base md:text-lg text-primary-foreground/80">
            Real experiences from real guests — your trust is our greatest reward
          </p>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="border-b border-border py-10 sm:py-12 md:py-16">
        <div className="container">
          <div className="mx-auto max-w-3xl rounded-2xl bg-card p-6 sm:p-8 md:p-12 text-center shadow-lg">
            <p className="mb-3 text-xs sm:text-sm font-medium uppercase tracking-wider text-gold">
              Google Reviews
            </p>

            <div className="mb-3 flex items-center justify-center gap-2">
              <span className="font-display text-4xl sm:text-5xl md:text-7xl font-bold">
                {siteConfig.rating}
              </span>
              <span className="text-2xl sm:text-3xl text-muted-foreground">
                /5
              </span>
            </div>

            <div className="mb-3 flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 ${i < fullStars
                      ? "fill-gold text-gold"
                      : i === fullStars && hasHalfStar
                        ? "fill-gold/50 text-gold"
                        : "text-muted"
                    }`}
                />
              ))}
            </div>

            <p className="mb-5 text-sm sm:text-base text-muted-foreground">
              Based on{" "}
              <span className="font-semibold text-foreground">
                {siteConfig.totalReviews}
              </span>{" "}
              reviews
            </p>

            <Button asChild variant="outline" className="gap-2">
              <a
                href={siteConfig.social.google}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Google{" "}
                <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="container">
          <SectionHeader
            subtitle="Recent Reviews"
            title="Guest Experiences"
            description="Here's what some of our recent guests had to say about their stay."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex flex-col rounded-xl bg-card p-4 sm:p-6 shadow-md transition-shadow hover:shadow-lg"
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${i < review.rating
                            ? "fill-gold text-gold"
                            : "text-muted"
                          }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {review.date}
                  </span>
                </div>

                <p className="mb-3 flex-1 text-sm sm:text-base text-muted-foreground">
                  "{review.text}"
                </p>

                <p className="text-sm sm:text-base font-medium text-foreground">
                  {review.name}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="mb-3 text-sm sm:text-base text-muted-foreground">
              Stayed with us? We'd love to hear from you!
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gold text-forest-dark hover:bg-gold-light"
            >
              <a
                href={siteConfig.social.google}
                target="_blank"
                rel="noopener noreferrer"
              >
                Leave a Review on Google
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
