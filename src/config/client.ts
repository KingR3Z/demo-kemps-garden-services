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
    { name: "Thomas Harrison", rating: 5, text: "Matt was fantastic. Our garden had been untouched for 3+ years and he really brought it back to life. Can’t get over how much they did and too such a high standard! ", date: "8 months ago" },
    { name: "Nidhi Dhekne", rating: 5, text: "Matt and Tyler did a really an amazing job in our garden . It looks so clean and tidy now and I’m really happy with how it turned out ! Highly recommend him to anyone looking for help with their garden or fencing - really happy with the results ! ", date: "7 months ago" },
    { name: "Humberto Mogetti", rating: 5, text: "Brilliant work done in my property by these guys, they went above and beyond and made the front porch look amazing. Strongly recommend.  ", date: "3 years ago" },
    { name: "Ivy lives life", rating: 5, text: "Mat delivered a well trimmed cherry laurel that was causing chaos in our front garden. It was amazing the amount of work he completed before the given time I need to leave for work. Everything was cleared away and he tidied up some the old …  ", date: "Edited 7 years ago" },
    { name: "Phil Milton", rating: 5, text: "Mat and his team were asked to clear parts of our garden for an extension to our house.  They have done an excellent job, listening carefully to the spec, and totally exceeding expectations in their delivery.  It was a tough job - a well …  ", date: "8 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Kemps Garden Services | Landscaper in Milton Keynes",
    description: "Professional landscaper in Milton Keynes. 5.0-star rated on Google. Call for a free quote.",
  },
};
