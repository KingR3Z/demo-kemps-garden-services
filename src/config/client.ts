export const client = {
  // Business Details
  name: "Kemps Garden Services",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Milton Keynes.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "07522 637373",
  email: "",
  website: "",

  // Location
  address: "Milton Keynes",
  city: "Milton Keynes",
  county: "",
  postcode: "",
  basedIn: "Milton Keynes",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "5",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Nidhi Dhekne", rating: 5, text: "Matt and Tyler did a really an amazing job in our garden . It looks so clean and tidy now and I’m really happy with how it turned out ! Highly recommend him to anyone looking for help with their garden or fencing - really happy with the results !", date: "7 months ago" },
    { name: "Thomas Harrison", rating: 5, text: "Matt was fantastic. Our garden had been untouched for 3+ years and he really brought it back to life. Can’t get over how much they did and too such a high standard!", date: "8 months ago", badge: "Local Guide" },
    { name: "Dee", rating: 5, text: "Excellent service. Good price. Arrived on time. Efficient work. Wonderful job done on garden.  Offered to tidy neighbours garden with fallen garden debris. Took all garden cuttings away. Would highly recommend. Maureen", date: "a year ago" },
    { name: "Bade Bademosi", rating: 5, text: "Where do I start??  It truly does not get any better than Kemp Garden Services. Truly professional from the first call to the gardening right to the continued servicies they provide. Very reasonable pricing, very thorough, patient and understanding. They provide all gardening services. Not only are they very efficient but you can also leave them to do the job with their innovation and creativity. Thanks Kemp Gardens.", date: "a year ago" },
    { name: "Dean Chapple", rating: 5, text: "love these guys - have been maintaining our garden for a number of years now, always flexible, polite, super tidy and we are always pleased with how refreshed the garden looks after every visit - really highly recommend", date: "a year ago" },
    { name: "Sabrina Shah", rating: 5, text: "We've had the pleasure of working with Kemp's Gardening for over 8 years now. Matt has been amazing in keeping our garden maintained throughout the seasons, plus he's been on hand with emergency work like fence repairs, trees and garden slab revamps. Glad to have him and his team looking after our open garden space.", date: "a year ago", badge: "Local Guide" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Kemps Garden Services | Landscaper in Milton Keynes",
    description: "Professional landscaper in Milton Keynes. 5.0-star rated on Google. Call for a free quote.",
  },
};
