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

/** T&T's Google Business listing (place ID ChIJ85lRzClBsz4RIQ8ZOIQoTJg). Update the rating and count when new reviews come in. */
export const GOOGLE_RATING = 4.9;
export const GOOGLE_REVIEW_COUNT = 8;
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps/place/?q=place_id:ChIJ85lRzClBsz4RIQ8ZOIQoTJg";
export const GOOGLE_WRITE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJ85lRzClBsz4RIQ8ZOIQoTJg";

/** Copied word for word from the Google reviews (all 5 stars), with the photos posted on them (public/reviews/). Three more reviews are star ratings without text. */
export const testimonials: { text: string; author: string; photos?: string[] }[] = [
  {
    text: "I had an amazing Umrah experience with TNT Travel & Tours. Excellent hotels, smooth arrangements, and outstanding customer service. They provide VIP services at very economical rates, making the entire journey comfortable and worry-free. Highly recommended to everyone planning their Umrah.",
    author: "Uzma Fatima",
  },
  {
    text: "Alhamdulillah, we had a wonderful Umrah. By Allah's grace, we performed all the rituals beautifully, and we were blessed with very comfortable transport throughout the journey.",
    author: "Zeeshan Khan",
    photos: [1, 2, 3, 4, 5].map((n) => `/reviews/zeeshan-${n}.jpg`),
  },
  {
    text: "Wonderful experience, best guidance, facilities, support and advice provided which increases the pleasure of whole journey as well as gives the best value for money. Highly recommend as wide range of hotels, airlines and transport options are available which can accommodate every budget ceiling.",
    author: "shabdullah2002",
    photos: [1, 2, 3, 4].map((n) => `/reviews/shabdullah-${n}.jpg`),
  },
  {
    text: "Travel to umrah through T&T travel recently. It was really nice and affordable on urgent basis and remained cooperative throughout the travel. Jazak Allah Khair 🤲🏻😇",
    author: "All Rounder",
  },
  {
    text: "Excellent Services",
    author: "Muhammad Inaetullah Ayoob",
  },
];

/**
 * Customer video reviews, shown below the Google reviews. Put each .mp4 in public/reviews/
 * (a .jpg poster frame is optional). The section stays hidden while this list is empty.
 */
const video = (file: string, name: string, caption?: string) => ({
  src: `/reviews/${file}.mp4`,
  poster: `/reviews/${file}.jpg`,
  name,
  caption,
});

export const videoReviews: { src: string; poster?: string; name: string; caption?: string }[] = [
  video("makkah-reel", "T&T client", "Umrah in Makkah"),
  video("tayyab-khan", "Tayyab Khan", "Room with a Masjid an-Nabawi view"),
  video("masood-alam", "Masood Alam", "In Madinah"),
  video("syed-faisal-ali", "Syed Faisal Ali"),
  video("airport-1", "T&T client", "Feedback at the airport"),
  video("airport-2", "T&T client", "Feedback at the airport"),
  video("green-sofa", "T&T client"),
  ...[1, 2, 3, 4, 5].map((n) => video(`video-${n}`, "T&T client", "Feedback from the hotel room")),
];

export const FAQ_GROUPS = ["Umrah Packages", "Umrah Visa", "Flight Tickets", "Hotels, Transport and Ziyarat", "Booking, Payment and Cancellation", "Travel Tips and About Us"] as const;

export const faqs: { group: (typeof FAQ_GROUPS)[number]; q: string; a: string }[] = [
  {
    group: "Umrah Packages",
    q: "What is included in your Umrah packages?",
    a: "Our packages usually include the Umrah visa, return air tickets, hotel stay in Makkah and Madinah, and transport between Jeddah, Makkah and Madinah. Ziyarat and meals are added depending on the package. We share a written list of inclusions before you pay.",
  },
  {
    group: "Umrah Packages",
    q: "What types of packages do you offer?",
    a: "We offer economy, standard and premium packages, with 3-star to 5-star hotels. We also arrange family, group and custom packages to fit your budget and dates.",
  },
  {
    group: "Umrah Packages",
    q: "Can I customize my package?",
    a: "Yes. You can choose your travel dates, airline, hotels, number of nights in each city and room type. Use our Umrah Builder or message us on WhatsApp.",
  },
  {
    group: "Umrah Packages",
    q: "How many days are your packages?",
    a: "Our most popular packages are 13, 15, 20 and 28 days. Custom durations are also available.",
  },
  {
    group: "Umrah Packages",
    q: "What is room sharing (quad, triple, double)?",
    a: "It means how many people share one room. Quad is 4 people, triple is 3 and double is 2. Fewer people per room costs more.",
  },
  {
    group: "Umrah Packages",
    q: "How far are the hotels from the Haram?",
    a: "It depends on the package. Economy hotels are usually farther away and may include a shuttle, while premium hotels are within walking distance. We tell you the exact hotel name and distance before booking.",
  },
  {
    group: "Umrah Packages",
    q: "Do you offer Umrah packages for families and groups?",
    a: "Yes. We plan family and group trips, and we can keep your group together in flights, hotels and transport.",
  },
  {
    group: "Umrah Packages",
    q: "Do you arrange Umrah during Ramadan?",
    a: "Yes. Ramadan packages are in very high demand, so we recommend booking at least 2 to 3 months in advance.",
  },
  {
    group: "Umrah Visa",
    q: "Can I apply for the Umrah visa myself?",
    a: "Pakistani passport holders cannot apply directly. The Umrah visa must be processed through a licensed Umrah operator. As a government-licensed agency (G.L# 5481), we handle the full process for you.",
  },
  {
    group: "Umrah Visa",
    q: "What documents are required for the Umrah visa?",
    a: "A passport valid for at least 6 months, a recent passport-size photo with white background, and a copy of your CNIC. For children and families, a B-Form or Family Registration Certificate may be needed. We share the full checklist when you book.",
  },
  {
    group: "Umrah Visa",
    q: "How long does visa processing take?",
    a: "Usually a few working days after all documents are complete. During peak season, such as Ramadan, it can take longer, so apply early.",
  },
  {
    group: "Umrah Visa",
    q: "Can I get only the visa without a package?",
    a: "Under current Saudi rules, hotel and transport bookings are required before the visa is issued. We can arrange a visa with the minimum required bookings. Ask us for the latest options.",
  },
  {
    group: "Umrah Visa",
    q: "How long is the Umrah visa valid?",
    a: "Rules change each season. Under the current rules, you must enter Saudi Arabia within a limited time after the visa is issued, and you can stay for a fixed period after arrival. We confirm the exact dates when your visa is issued.",
  },
  {
    group: "Umrah Visa",
    q: "What is the Nusuk permit?",
    a: "Nusuk is the official Saudi app for Umrah. You need an Umrah permit through Nusuk to perform Umrah. We guide you on how to get and use it.",
  },
  {
    group: "Umrah Visa",
    q: "Are any vaccinations required?",
    a: "Saudi Arabia sets health requirements each season, such as the meningitis vaccine. We tell you the current requirements before you travel.",
  },
  {
    group: "Umrah Visa",
    q: "Can women travel for Umrah without a mahram?",
    a: "Women can perform Umrah, including in organized groups. Rules can change, so please ask us about the current requirements for your case.",
  },
  {
    group: "Umrah Visa",
    q: "Can my Umrah visa be rejected?",
    a: "Rejections are rare when documents are correct. Common reasons are wrong details, a poor-quality photo or a past overstay in Saudi Arabia. We check your documents before submitting.",
  },
  {
    group: "Flight Tickets",
    q: "Do you book domestic and international flights?",
    a: "Yes. We book flights within Pakistan and to destinations worldwide on all major airlines.",
  },
  {
    group: "Flight Tickets",
    q: "How do I get a fare quote?",
    a: "Send us your route, travel dates and number of passengers on WhatsApp. We will share the best available options.",
  },
  {
    group: "Flight Tickets",
    q: "Why do fares change so often?",
    a: "Airline fares depend on seat availability and demand. A quoted fare is confirmed only after the ticket is issued, so book early for the best price.",
  },
  {
    group: "Flight Tickets",
    q: "Can you hold a booking before I pay?",
    a: "Some airlines allow a short hold. The hold time depends on the airline and fare. We will tell you the deadline when we hold your seat.",
  },
  {
    group: "Flight Tickets",
    q: "What details do I need to give for booking?",
    a: "Your full name exactly as written on your passport, passport number and expiry date, and your contact number. A wrong spelling can cause problems at the airport.",
  },
  {
    group: "Flight Tickets",
    q: "How much baggage is allowed?",
    a: "It depends on the airline and fare type. Your baggage allowance is shown on your ticket, and we mention it in every quote.",
  },
  {
    group: "Flight Tickets",
    q: "Can I change or cancel my ticket?",
    a: "Yes, subject to the airline's rules. Most fares have change or cancellation charges, and some low fares are non-refundable. We explain the rules before you book.",
  },
  {
    group: "Flight Tickets",
    q: "How long does a refund take?",
    a: "Refunds are processed by the airline and usually take a few weeks. Airline and agency service charges may be deducted.",
  },
  {
    group: "Flight Tickets",
    q: "Do you offer group bookings?",
    a: "Yes. We arrange group fares for families, Umrah groups, students and companies.",
  },
  {
    group: "Flight Tickets",
    q: "Do you arrange tickets for Saudi Arabia, the UAE and other Gulf countries?",
    a: "Yes. These are among our most booked routes.",
  },
  {
    group: "Hotels, Transport and Ziyarat",
    q: "Can I book only hotels in Makkah and Madinah?",
    a: "Yes. We book hotels separately, from budget options to hotels next to the Haram.",
  },
  {
    group: "Hotels, Transport and Ziyarat",
    q: "What are check-in and check-out times?",
    a: "Most hotels in Makkah and Madinah check in around 4 PM and check out around 12 PM. Early check-in or late check-out depends on availability and may cost extra.",
  },
  {
    group: "Hotels, Transport and Ziyarat",
    q: "Is food included in the hotel?",
    a: "It depends on the package. Some include breakfast and some are room-only. We mention meals clearly in your package details.",
  },
  {
    group: "Hotels, Transport and Ziyarat",
    q: "Do you provide airport pick-up and drop-off?",
    a: "Yes. We arrange transfers from Jeddah or Madinah airport to your hotel and back, plus Makkah to Madinah travel by bus, private car or Haramain train.",
  },
  {
    group: "Hotels, Transport and Ziyarat",
    q: "What is the shuttle service?",
    a: "Some hotels that are farther from the Haram offer a free shuttle bus to and from the Haram at set times.",
  },
  {
    group: "Hotels, Transport and Ziyarat",
    q: "Do you arrange ziyarat?",
    a: "Yes. We arrange guided ziyarat of the holy sites in Makkah and Madinah, by group or private vehicle.",
  },
  {
    group: "Hotels, Transport and Ziyarat",
    q: "Can I extend my hotel stay after arrival?",
    a: "Usually yes, subject to hotel availability and your visa validity. Contact us as early as possible.",
  },
  {
    group: "Booking, Payment and Cancellation",
    q: "How far in advance should I book?",
    a: "For Umrah, book at least 1 to 2 months ahead, and 2 to 3 months ahead for Ramadan and school holidays. For flights, earlier booking usually means a lower fare.",
  },
  {
    group: "Booking, Payment and Cancellation",
    q: "How do I book with you?",
    a: "Message us on WhatsApp or visit our office. We share a quote, you confirm, submit your documents and payment, and we send your confirmation.",
  },
  {
    group: "Booking, Payment and Cancellation",
    q: "What payment methods do you accept?",
    a: "Cash at our office, and bank transfer to our Meezan Bank business account. Always pay only to the official company account and keep your receipt.",
  },
  {
    group: "Booking, Payment and Cancellation",
    q: "Do I need to pay in full at the time of booking?",
    a: "Flight tickets must be paid in full before issue. For Umrah packages, an advance payment confirms your booking, and we tell you when the balance is due before departure.",
  },
  {
    group: "Booking, Payment and Cancellation",
    q: "Do you offer group discounts?",
    a: "Yes. Special rates are available for groups and families. Contact us with your group size for a custom quote.",
  },
  {
    group: "Booking, Payment and Cancellation",
    q: "What is your cancellation policy?",
    a: "Charges depend on how close to departure you cancel. Visa fees are non-refundable once the visa is issued. Airline and hotel charges follow their own rules. We give you the full terms in writing before you pay.",
  },
  {
    group: "Booking, Payment and Cancellation",
    q: "Will I get a receipt and written confirmation?",
    a: "Yes. You receive a payment receipt and a written booking confirmation for every service.",
  },
  {
    group: "Booking, Payment and Cancellation",
    q: "Is your agency licensed?",
    a: "Yes. T&T Travel & Tours is a government-licensed travel agency, G.L# 5481.",
  },
  {
    group: "Travel Tips and About Us",
    q: "What should I carry for Umrah?",
    a: "Your passport, printed visa and tickets, hotel vouchers, ihram for men, comfortable footwear, personal medicines with prescriptions, and some Saudi riyals in cash. We share a full checklist before departure.",
  },
  {
    group: "Travel Tips and About Us",
    q: "Can I take Zamzam water back to Pakistan?",
    a: "Most airlines allow one 5-litre Zamzam bottle per passenger, bought at the airport or approved outlets. Rules depend on the airline, so we confirm this with your ticket.",
  },
  {
    group: "Travel Tips and About Us",
    q: "What if I face a problem during my trip?",
    a: "Our team is available on WhatsApp throughout your trip for help with hotels, transport or flights.",
  },
  {
    group: "Travel Tips and About Us",
    q: "Do you provide guidance on how to perform Umrah?",
    a: "Yes. We brief you before departure and can share a step-by-step Umrah guide.",
  },
  {
    group: "Travel Tips and About Us",
    q: "Where is your office?",
    a: "Office# S-18, 2nd Floor, Sohni Shopping Mall, Main Karimabad Liaqatabad Flyover, Federal B Area Block 4, Gulberg Town, Karachi 15700, Pakistan. In Makkah: Building 7995, Al Hajj Street, Wadi Jalil District, Makkah 24238 (National Address MFWA7995). You are welcome to visit us during office hours.",
  },
  {
    group: "Travel Tips and About Us",
    q: "How can I contact you?",
    a: "Call or WhatsApp us at +92 300 2062324, or email info@tandttravelandtours.com.",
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
