/**
 * All marketing copy for the site. Keep T&T's real content only; components
 * map `icon` keys to lucide icons (see components/site/icons.tsx).
 */

export type IconKey =
  | "kaaba"
  | "moon"
  | "plane"
  | "visa"
  | "hotel"
  | "bus"
  | "landmark"
  | "users"
  | "globe"
  | "mountain"
  | "shield"
  | "headset"
  | "wallet"
  | "sparkles";

export const stats = [
  { value: 10, suffix: "+", label: "Years of experience" },
  { value: 10000, suffix: "+", label: "Happy pilgrims" },
  { value: 24, suffix: "/7", label: "Support on WhatsApp" },
];

export const aboutHighlights = [
  {
    title: "10+ Years Experience",
    desc: "Organising Umrah and Hajj trips for over ten years",
    icon: "shield" as IconKey,
  },
  {
    title: "10,000+ Happy Pilgrims",
    desc: "Pilgrims we have helped travel so far",
    icon: "users" as IconKey,
  },
  {
    title: "24/7 Support",
    desc: "Message us on WhatsApp at any hour",
    icon: "headset" as IconKey,
  },
];

export const aboutIntro =
  "T&T Travel and Tours plans Umrah and Hajj trips: flights, hotels, visa, ziaraat and transport.";

export const featureBullets = [
  "Umrah planning for pilgrims anywhere in the world",
  "Flight booking at good fares",
  "Visa application support",
  "Hotel booking near Haramain",
  "Guided ziaraat in Makkah and Madinah",
  "Airport transfers and city transport",
];

export const heroWords = ["Umrah", "Hajj", "Visa", "Holiday"];

export const heroQuickLinks: { label: string; href: string; icon: IconKey }[] = [
  { label: "Flight", href: "/services/flights", icon: "plane" },
  { label: "Hotel", href: "/services/hotels", icon: "hotel" },
  { label: "Visa", href: "/services/visa", icon: "visa" },
  { label: "Transport", href: "/services/transport", icon: "bus" },
  { label: "Ziaraat", href: "/services/ziaraat", icon: "landmark" },
];

export const journeys: { title: string; href: string; blurb: string; icon: IconKey }[] = [
  { title: "Umrah packages", href: "/services/umrah", blurb: "Economy to premium", icon: "kaaba" },
  { title: "Hajj", href: "/get-a-quote", blurb: "Packages & guidance", icon: "moon" },
  { title: "Visa assistance", href: "/services/visa", blurb: "We handle the paperwork", icon: "visa" },
  { title: "Flight tickets", href: "/services/flights", blurb: "Competitive fares", icon: "plane" },
  { title: "International", href: "/get-a-quote", blurb: "Tours abroad", icon: "globe" },
  { title: "Domestic tours", href: "/get-a-quote", blurb: "Explore Pakistan", icon: "mountain" },
];

export const tailoredServices = [
  {
    title: "Hajj & Umrah Services",
    text: "Flights, hotels, visa and ziaraat for your pilgrimage, all booked by us.",
    href: "/get-a-quote",
  },
  {
    title: "Group Travel",
    text: "Discounts for groups of 10 or more pilgrims.",
    href: "/get-a-quote",
  },
  {
    title: "Visa & Tickets",
    text: "Flight bookings and help with your visa application.",
    href: "/services",
  },
  {
    title: "Hotels & Transport",
    text: "Hotel bookings, plus airport and city transfers.",
    href: "/services",
  },
];

export const services: {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
  points: string[];
  /** Dedicated page for this service, when it has one. */
  page?: string;
}[] = [
  {
    id: "umrah",
    title: "Umrah Packages",
    description:
      "Flights, visa, hotels near Haramain, transport and ziaraat in one Umrah package.",
    icon: "kaaba",
    points: ["Economy to premium options", "Family & group packages", "Direct airline options"],
    page: "/services/umrah",
  },
  {
    id: "tickets",
    title: "Book Tickets",
    description: "Flight tickets for Umrah, Hajj and other travel.",
    icon: "plane",
    points: ["Domestic & international", "Group bookings", "Flexible dates"],
    page: "/services/flights",
  },
  {
    id: "visa",
    title: "Apply Visa",
    description: "We prepare and submit your visa application.",
    icon: "visa",
    points: ["Umrah visa", "Document checklist", "Status follow-up"],
    page: "/services/visa",
  },
  {
    id: "hotel",
    title: "Book Hotel",
    description: "Hotels near the Haram and in other cities.",
    icon: "hotel",
    points: ["Near Haram options", "Makkah & Madinah", "Hotels worldwide"],
    page: "/services/hotels",
  },
  {
    id: "ziaraat",
    title: "Ziaraat",
    description: "Guided visits to holy sites in Makkah and Madinah.",
    icon: "landmark",
    points: ["Makkah ziaraat", "Madinah ziaraat", "Guided by experienced staff"],
    page: "/services/ziaraat",
  },
  {
    id: "transport",
    title: "Transport",
    description: "Airport transfers and travel between cities.",
    icon: "bus",
    points: ["Airport pick & drop", "Makkah ⇄ Madinah", "Shuttle service"],
    page: "/services/transport",
  },
];

export const whyUs: { title: string; text: string; icon: IconKey }[] = [
  {
    title: "One team, end to end",
    text: "The same people book your flights, visa, hotels, transport and ziaraat.",
    icon: "sparkles",
  },
  {
    title: "Licensed & trusted",
    text: "A government-licensed agency (G.L# 5481) serving pilgrims from Pakistan and around the world for over a decade.",
    icon: "shield",
  },
  {
    title: "Packages for every budget",
    text: "Hotels at every price, with rooms for couples, families and groups.",
    icon: "wallet",
  },
  {
    title: "Free Consultation",
    text: "Message our team on WhatsApp before, during and after your trip.",
    icon: "headset",
  },
];

export const processSteps = [
  { title: "Tell us your plan", text: "Share dates, travellers and budget on WhatsApp or the form." },
  { title: "Get your package", text: "We send hotel, flight and visa options, each with its price." },
  { title: "Confirm & submit", text: "Book your package and send us your documents. We apply for the visa and make the bookings." },
  { title: "Travel", text: "We arrange your transfers and ziaraat, and stay in touch on WhatsApp." },
];

/** Package flyers in public/packages. */
export const packageFlyers = [
  { src: "/packages/up1.jpg", alt: "T&T Umrah package flyer: 13 days, Makkah Tower hotel" },
  { src: "/packages/up2.jpg", alt: "T&T 20 days Umrah package flyer: direct airline" },
  { src: "/packages/up3.jpg", alt: "T&T 20 days Umrah package flyer: quint to double sharing" },
  { src: "/packages/up4.jpg", alt: "T&T Umrah packages flyer: 15 and 20 day options" },
  { src: "/packages/up5.jpg", alt: "T&T Umrah packages flyer: 15 and 20 day shuttle service" },
];

export const testimonials = [
  {
    text: "The team took care of everything. I would recommend them to anyone planning Umrah.",
    author: "Satisfied Pilgrim",
  },
  {
    text: "Professional service from booking to return. Hotels and transfers were well arranged.",
    author: "Family Group",
  },
  {
    text: "They kept us informed and answered every question during our trip. JazakAllah khair.",
    author: "Umrah Traveler",
  },
  {
    text: "Our visa and tickets came through without any trouble.",
    author: "Returning Customer",
  },
];

export const faqs = [
  {
    q: "What is included in the packages?",
    a: "Our packages include flights, hotel, breakfast, visa processing, airport transfers and guided ziaraat.",
  },
  {
    q: "How far in advance should I book?",
    a: "Book at least 2 to 3 months ahead to get the best choice of hotels and rates.",
  },
  {
    q: "Do you provide group discounts?",
    a: "Yes, we offer special discounts for groups of 10 or more pilgrims.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept bank transfers, credit cards and digital payment apps.",
  },
  {
    q: "Is travel insurance included?",
    a: "Travel insurance is optional, but we recommend it, and we can arrange it for you.",
  },
];

export const interestOptions = [
  "Umrah",
  "Hajj",
  "Visa",
  "Tickets",
  "Hotels",
  "Transport",
  "Ziaraat",
  "Tours",
  "Other",
] as const;
