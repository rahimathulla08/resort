import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Calendar,
  Users,
  Phone,
  MessageCircle,
  BedDouble,
  Sparkles,
} from "lucide-react";
import { Layout } from "@/components/layout";
import { SectionHeader, RatingBadge } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

const roomTypes = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    description:
      "Comfortable room with modern amenities, perfect for couples or solo travelers.",
    capacity: "2 Adults",
    features: ["Air Conditioning", "Free Wi-Fi", "Room Service", "TV"],
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "family",
    name: "Family Suite",
    description:
      "Spacious suite ideal for families, with extra beds and kid-friendly amenities.",
    capacity: "4 Adults + 2 Kids",
    features: [
      "Air Conditioning",
      "Free Wi-Fi",
      "Room Service",
      "TV",
      "Mini Fridge",
    ],
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "premium",
    name: "Premium Cottage",
    description:
      "Private cottage with garden views, perfect for a luxurious retreat.",
    capacity: "2 Adults",
    features: [
      "Air Conditioning",
      "Free Wi-Fi",
      "Room Service",
      "TV",
      "Private Garden",
      "Jacuzzi",
    ],
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
  },
];

export default function CheckAvailabilityPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=Hi! I'd like to check availability and book a room at ${siteConfig.businessName}.`;

  return (
    <Layout>
      <Helmet>
        <title>Check Availability | {siteConfig.businessName}</title>
        <meta
          name="description"
          content={`Check room availability and book your stay at ${siteConfig.businessName}.`}
        />
      </Helmet>

      {/* Hero */}
      <section className="relative bg-forest py-16 text-primary-foreground md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2070&q=80')",
          }}
        />
        <div className="container relative z-10 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gold sm:text-sm">
            Book Your Stay
          </p>
          <h1 className="mb-3 font-display text-3xl font-bold sm:text-4xl md:text-6xl">
            Check Availability
          </h1>
          <p className="mx-auto max-w-2xl text-base text-primary-foreground/80 sm:text-lg">
            Find the perfect room for your getaway at {siteConfig.businessName}
          </p>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="border-b border-border py-10 md:py-16">
        <div className="container">
          <div className="mx-auto max-w-3xl rounded-2xl bg-card p-6 text-center shadow-lg md:p-12">
            <div className="mb-5 flex justify-center">
              <RatingBadge variant="card" size="md" />
            </div>
            <h2 className="mb-3 font-display text-xl font-bold sm:text-2xl md:text-3xl">
              Ready to Book?
            </h2>
            <p className="mb-6 text-sm text-muted-foreground sm:text-base">
              Contact us directly via phone or WhatsApp for the best rates and
              personalized service.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-gold text-forest-dark hover:bg-gold-light"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  WhatsApp Us
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`tel:${siteConfig.contact.phone}`}>
                  <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Call Now
                </a>
              </Button>
            </div>

            <p className="mt-4 text-xs text-muted-foreground sm:text-sm">
              📞 Available 24/7 for bookings and inquiries
            </p>
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="py-14 md:py-24">
        <div className="container">
          <SectionHeader
            subtitle="Our Accommodations"
            title="Room Types"
            description="Comfortable rooms and suites designed for your perfect stay."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {roomTypes.map((room) => (
              <div
                key={room.id}
                className="group overflow-hidden rounded-xl bg-card shadow-lg transition-shadow hover:shadow-xl"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="mb-1 font-display text-lg font-semibold sm:text-xl">
                    {room.name}
                  </h3>
                  <p className="mb-3 text-sm text-muted-foreground">
                    {room.description}
                  </p>

                  <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
                    <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span>{room.capacity}</span>
                  </div>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {room.features.slice(0, 4).map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full bg-muted px-2 py-0.5 text-[11px] sm:text-xs text-muted-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Button asChild className="w-full bg-primary hover:bg-primary/90">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      Inquire Now
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Info */}
      <section className="bg-gradient-section py-14 md:py-24">
        <div className="container">
          <SectionHeader subtitle="Good to Know" title="Booking Information" />

          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            {[
              {
                icon: Calendar,
                title: "Check-in / Check-out",
                description: "Check-in: 12:00 PM\nCheck-out: 11:00 AM",
              },
              {
                icon: Users,
                title: "Guest Policies",
                description:
                  "Children of all ages welcome. Pets allowed with prior notice.",
              },
              {
                icon: BedDouble,
                title: "Extra Beds",
                description:
                  "Extra beds available on request for an additional charge.",
              },
              {
                icon: Sparkles,
                title: "Special Requests",
                description:
                  "Birthday celebrations and special occasions can be arranged.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl bg-card p-5 shadow-md"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="mb-1 text-sm font-medium sm:text-base">
                    {item.title}
                  </h3>
                  <p className="whitespace-pre-line text-xs text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
