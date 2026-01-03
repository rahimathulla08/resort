/**
 * Site Configuration File
 * 
 * UPDATE THIS FILE to change business details across the entire website.
 * All components read from this single source of truth.
 */

export const siteConfig = {
  // Business Name
  businessName: "Jolly Woods Resorts",

  // Business Category
  category: "3-Star Resort",
  tagline: "Your Perfect Nature Escape",

  // Logo - UPDATE THIS PATH when you have your logo
  logoUrl: "logo.jpg",

  // Google Rating & Reviews
  rating: 4.0,
  totalReviews: 387,

  // Address
  address: {
    street: "1-1-175/3A, Tholkatta Village Rd",
    area: "Tolkatta",
    state: "Telangana",
    pincode: "501504",
    plusCode: "8625+XF Tolkatta, Telangana",
    full: "1-1-175/3A, Tholkatta Village Rd, Tolkatta, Telangana 501504",
  },

  // Contact Details - UPDATE THESE with real values
  contact: {
    phone: "+91 80496 72570", // Placeholder - update with real number
    wPno: "918049672570", // Placeholder - update with real WhatsApp number
    whatsapp: "8049672570", // Placeholder - update with real number (no spaces)
    email: "info@jollywoodsresorts.com", // Placeholder - update with real email
  },

  // Social Media Links - UPDATE THESE with real URLs
  social: {
    facebook: "",
    instagram: "",
    google: "https://g.page/jollywoodsresorts",
  },

  // Google Maps Embed URL - UPDATE THIS with your actual embed URL
  // Get this from: Google Maps > Share > Embed a map
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15237.09086050467!2d78.1895936871582!3d17.302386099999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbc1f14669bd53%3A0x6809710eb6b9ea69!2sJolly%20Woods%20Resorts!5e0!3m2!1sen!2sin!4v1767445264173!5m2!1sen!2sin",

  // Amenities List
  amenities: [
    {
      id: "wifi",
      title: "Free Wi-Fi",
      description: "High-speed wireless internet throughout the resort",
      icon: "Wifi",
    },
    {
      id: "pool",
      title: "Outdoor Swimming Pool",
      description: "Refreshing pool surrounded by natural greenery",
      icon: "Waves",
    },
    {
      id: "ac",
      title: "Air-Conditioned Rooms",
      description: "Climate-controlled comfort in every room",
      icon: "Wind",
    },
    {
      id: "pet",
      title: "Pet-Friendly",
      description: "Your furry friends are welcome here",
      icon: "PawPrint",
    },
    {
      id: "room-service",
      title: "Room Service",
      description: "24/7 in-room dining and assistance",
      icon: "ConciergeBell",
    },
    {
      id: "child",
      title: "Child-Friendly",
      description: "Safe spaces and activities for kids",
      icon: "Baby",
    },
  ],

  // SEO Meta Data
  seo: {
    title: "Jolly Woods Resorts | 3-Star Resort in Telangana",
    description: "Experience nature at Jolly Woods Resorts, a family-friendly 3-star resort near Hyderabad. Outdoor pool, pet-friendly, AC rooms & more. Book your escape today!",
    keywords: "resort, hotel, Telangana, Hyderabad, family resort, pet friendly, swimming pool, nature resort",
  },
};

export type SiteConfig = typeof siteConfig;
