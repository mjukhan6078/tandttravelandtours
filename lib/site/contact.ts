export const SITE_NAME = "T&T Travel and Tours";

export const WHATSAPP_NUMBER = "923002062324";
export const WHATSAPP_DISPLAY = "+92 300 2062324";
export const WHATSAPP_NAME = "Muhammad Irfanullah Khan";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const EMAIL = "info@tandttravelandtours.com";
export const ADDRESS =
  "Office# S-18, 2nd Floor, Sohni Shopping Mall, Main Karimabad Liaqatabad Flyover, Federal B Area Block 4, Gulberg Town, Karachi 15700, Pakistan";

export const PHONE_TEL = `tel:+${WHATSAPP_NUMBER}`;
export const WHATSAPP2_DISPLAY = "+92 315 1015950";
export const WHATSAPP2_URL = "https://wa.me/923151015950";
export const WHATSAPP2_NAME = "Muhammad Anas Khan";
export const WHATSAPP2_TEL = "tel:+923151015950";
/** The office's pin on Google Maps (Sohni Shopping Mall by the Liaqatabad Flyover). */
const OFFICE_LAT_LNG = "24.9191164,67.0535148";
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${OFFICE_LAT_LNG}&z=17&output=embed`;
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${OFFICE_LAT_LNG}`;

/** Makkah office, from its Saudi National Address proof (short address MFWA7995). */
export const MAKKAH_ADDRESS =
  "Building 7995, Al Hajj Street, Wadi Jalil District, Makkah 24238, Saudi Arabia (National Address: MFWA7995)";
export const MAKKAH_MAP_URL = "https://www.google.com/maps/search/?api=1&query=21.4567519,39.846819";

/** WhatsApp chat link with a prefilled message. */
export function waLink(text?: string) {
  return text ? `${WHATSAPP_URL}?text=${encodeURIComponent(text)}` : WHATSAPP_URL;
}

/** What the floating WhatsApp button says, by page, so the agent knows what the visitor was viewing. */
const PAGE_WHATSAPP_TOPICS: Record<string, string> = {
  "/services/umrah": "I'm interested in your Umrah packages. Please share the latest dates and prices.",
  "/services/hotels": "I'd like hotel rates in Makkah and Madinah.",
  "/services/transport": "I'd like to book transport in Saudi Arabia (airport and city transfers).",
  "/services/visa": "I'd like to ask about a Saudi visa.",
  "/services/ziaraat": "I'd like to book ziaraat in Makkah and Madinah.",
  "/services/flights": "I'd like fares for flight tickets.",
  "/umrah-planner": "I'm building an Umrah package on your website and have a question.",
  "/get-a-quote": "I'd like a quote for my trip.",
  "/services": "I'd like to know more about your services.",
  "/faq": "I have a question that isn't in your FAQ.",
};

/** Prefilled WhatsApp text for the page at `pathname`. */
export function pageWhatsAppText(pathname: string): string {
  const topic =
    PAGE_WHATSAPP_TOPICS[pathname.replace(/\/$/, "")] ??
    "I'd like to know more about your Umrah packages and travel services.";
  return `Assalam o Alaikum, ${topic}`;
}
