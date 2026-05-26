/**
 * STANDARD site — edit ONLY this file for business content.
 * Paths are relative to index.html.
 */
const SITE_CONFIG = {
  businessName: "Nexus Atelier Interiors",
  tagline:
    "Bespoke residential & commercial interiors with disciplined delivery, transparent pricing, and craft-led detailing.",

  phone: "+91 98123 45678",
  phoneTel: "+910000000000",
  whatsappDigits: "910000000000",

  address: "Unit 204, Orion Trade Tower, Sector 62, Noida — 201301, India",
  timing: "Mon–Sat · 10:00 AM – 7:00 PM  ·  Sunday by appointment",

  heroHeading: "Precision interiors that elevate everyday living",
  heroButtonText: "Book a site visit",

  about:
    "We are a full-service interior studio focused on clarity: fixed milestones, documented specifications, and on-site supervision until handover. Our process pairs spatial planning with material intelligence so your space feels considered—not crowded.\n\nFrom modular kitchens to turnkey homes and boutique retail, we coordinate vendors, timelines, and quality checks so you stay informed at every stage. Expect crisp drawings, realistic visuals, and a finish standard you can walk through with confidence.",

  services: [
    {
      title: "Turnkey homes & apartments",
      description:
        "End-to-end execution with lighting, loose furniture coordination, and snag-free handover.",
    },
    {
      title: "Modular kitchens & wardrobes",
      description:
        "Ergonomic layouts, hardware that lasts, and finishes chosen for Indian climate and daily use.",
    },
    {
      title: "Commercial & retail",
      description:
        "Brand-forward spaces with durable surfaces, services integration, and phased delivery.",
    },
    {
      title: "Design consultancy",
      description:
        "Layout optimisation, mood boards, and BOQs—ideal if you already have a contractor.",
    },
    {
      title: "Renovation & upgrades",
      description:
        "Structural-safe refreshes, services upgrades, and phased work to minimise downtime.",
    },
    {
      title: "Project management",
      description:
        "Weekly reports, bill verification, and vendor coordination until final punch list sign-off.",
    },
  ],

  testimonials: [
    {
      quote:
        "Deadlines were met, bills were explained line by line, and the finishing is visibly sharper than our previous project.",
      author: "Meera Khandelwal",
      role: "Homeowner · Greater Noida",
    },
    {
      quote:
        "They translated a vague brief into a calm, productive office. Acoustics and lighting finally match how we work.",
      author: "Rahul Verma",
      role: "Founder · B2B SaaS",
    },
    {
      quote:
        "Our store launch date was non-negotiable. The team ran night shifts without compromising joinery quality.",
      author: "Ananya Sethi",
      role: "Retail lead · Delhi",
    },
  ],

  ctaHeading: "Ready for a measured, premium build experience?",
  ctaSubtext:
    "Share floor plans or photos—we will respond with a realistic timeline and indicative scope within one business day.",
  ctaButtonText: "Request a callback",

  contactIntro:
    "Tell us about your space. We reply with next steps and a checklist so nothing gets missed early on.",

  heroDesktopImage: "images/hero-desktop.jpg",
  heroMobileImage: "images/hero-mobile.jpg",

  gallery: [
    { src: "images/img1.jpg", alt: "Living zone with layered lighting and warm wood tones" },
    { src: "images/img2.jpg", alt: "Kitchen run with tall storage and stone backsplash" },
  ],

  footerNote: "© Nexus Atelier Interiors. All rights reserved.",

  /** Section chrome — keep marketing copy here, not in script/HTML */
  labels: {
    nav: {
      services: "Services",
      about: "About",
      gallery: "Gallery",
      testimonials: "Clients",
      contact: "Contact",
      cta: "Start a project",
    },
    sections: {
      servicesTitle: "Capability matrix",
      servicesLead:
        "Structured offerings you can mix and match—each engagement starts with a clear scope document.",
      aboutTitle: "Studio philosophy",
      galleryTitle: "Selected work",
      galleryLead: "Real sites—proportion, material rhythm, and light working together.",
      testimonialsTitle: "Client perspective",
      testimonialsLead: "Feedback from recent handovers and long-term maintenance partners.",
      contactTitle: "Contact & studio hours",
    },
    contact: {
      phone: "Phone & WhatsApp",
      address: "Studio address",
      hours: "Working hours",
    },
  },
};

/** Technical: allows script.js to read config reliably */
window.SITE_CONFIG = SITE_CONFIG;
