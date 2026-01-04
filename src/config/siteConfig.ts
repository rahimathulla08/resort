/**
 * Site Configuration File
 * 
 * UPDATE THIS FILE to change business details across the entire website.
 * All components read from this single source of truth.
 */

export const siteConfig = {
  // Business Name
  businessName: "Yaara Resorts",

  // Business Category
  category: "Premium Resort",
  tagline: "Luxury Stays & Grand Celebrations",

  // Logo
  logoUrl: "logo.jpg",

  // Google Rating & Reviews
  rating: 4.9,
  totalReviews: 155,

  // Address
  address: {
    street: "PHCV+H5",
    area: "Tuniki Bollaram",
    state: "Telangana",
    pincode: "502279",
    plusCode: "PHCV+H5 Tuniki Bollaram, Telangana",
    full: "PHCV+H5, Tuniki Bollaram, Telangana 502279",
  },

  // Contact Details
  contact: {
    phone: "+91 99482 22619",
    wPno: "919948222619",
    whatsapp: "9948222619",
    email: "info@yaararesorts.com", // can be updated if official email exists
  },

  // Social Media Links
  social: {
    facebook: "",
    instagram: "",
    google: "", // add Google business link if available
  },

  // Google Maps Embed URL
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.491687910372!2d78.59298296118158!3d17.72145700116806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcc7f00273cc195%3A0xbc9c1a1609418f37!2sYaara%20Resorts!5e0!3m2!1sen!2sin!4v1767534205424!5m2!1sen!2sin",

  // Amenities List
  amenities: [
    {
      id: "wifi",
      title: "Free Wi-Fi",
      description: "High-speed wireless internet across the property",
      icon: "Wifi",
    },
    {
      id: "breakfast",
      title: "Breakfast Available",
      description: "Freshly prepared meals to start your day",
      icon: "Coffee",
    },
    {
      id: "parking",
      title: "Free Parking",
      description: "Spacious and secure on-site parking",
      icon: "ParkingCircle",
    },
    {
      id: "pool",
      title: "Swimming Pool",
      description: "Well-maintained pool for relaxation and fun",
      icon: "Waves",
    },
    {
      id: "ac",
      title: "Air-Conditioned Rooms",
      description: "Comfortable climate-controlled rooms",
      icon: "Wind",
    },
    {
      id: "events",
      title: "Events & Celebrations",
      description: "Perfect venue for weddings, parties & get-togethers",
      icon: "PartyPopper",
    },
  ],

  // SEO Meta Data
  seo: {
    title: "Yaara Resorts | Luxury Resort & Event Venue in Telangana",
    description:
      "Experience luxury stays and unforgettable celebrations at Yaara Resorts, Telangana. Rated 4.9★, perfect for weddings, events, family getaways & weekend stays.",
    keywords:
      "Yaara Resorts, luxury resort Telangana, wedding resort, event venue, farmhouse resort, family resort, pool resort",
  },

  // Check-in / Check-out
  timings: {
    checkIn: "1:00 PM",
    checkOut: "11:00 AM",
  },
};

export type SiteConfig = typeof siteConfig;
