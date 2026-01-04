import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout";
import { SectionHeader, GalleryGrid } from "@/components/sections";
import { siteConfig } from "@/config/siteConfig";

const galleryImages = [
  { id: "img1", src: "images/image-1.png", alt: "Resort Exterior" },
  { id: "img2", src: "images/image-2.png", alt: "Resort Exterior" },
  { id: "img3", src: "images/image-3.png", alt: "Resort opening view" },
  { id: "img5", src: "images/image-4.png", alt: "Resort swimming pool" },
  { id: "img6", src: "images/image-5.png", alt: "Resort pool view" },
  { id: "img4", src: "images/image-6.png", alt: "Resort pool view" },
  { id: "img7", src: "images/image-7.png", alt: "Resort hut room" },
  { id: "img8", src: "images/image-8.png", alt: "Resort hut room" },
  { id: "img9", src: "images/image-9.png", alt: "Resort wooden hut" },
  { id: "img10", src: "images/image-10.png", alt: "Resort swimming pool view" },
  { id: "img11", src: "images/image-11.png", alt: "Resort room interior" },
];

export default function GalleryPage() {
  return (
    <Layout>
      <Helmet>
        <title>Gallery | {siteConfig.businessName}</title>
        <meta
          name="description"
          content={`Explore photos of ${siteConfig.businessName} - rooms, swimming pool, gardens, and resort views.`}
        />
      </Helmet>

      {/* Hero Banner */}
      <section className="relative bg-forest py-16 text-primary-foreground md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('images/image-10.png')" }}
        />
        <div className="container relative z-10 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gold sm:text-sm">
            Visual Tour
          </p>
          <h1 className="mb-3 font-display text-3xl font-bold sm:text-4xl md:text-6xl">
            Photo Gallery
          </h1>
          <p className="mx-auto max-w-2xl text-base text-primary-foreground/80 sm:text-lg">
            Take a visual journey through our resort and imagine your perfect stay
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 md:py-24">
        <div className="container">
          <SectionHeader
            subtitle="Explore"
            title="See Our Resort"
            description="Browse through images of our rooms, exterior, amenities, and experiences."
          />

          <GalleryGrid images={galleryImages} />
        </div>
      </section>
    </Layout>
  );
}
