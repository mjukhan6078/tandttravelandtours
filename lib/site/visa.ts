/**
 * Visa types, document checklists and steps shown on /services/visa: the Umrah
 * visa and visas for other countries. Requirements are a general guide for
 * Pakistani passport holders.
 */

import type { Hotel } from "./hotels";
import { SAR_TO_PKR } from "./transport";

export const VISA_IS_PLACEHOLDER = false;

export type Traveller = "adult" | "child" | "infant";

export const TRAVELLERS: { id: Traveller; label: string; hint: string }[] = [
  { id: "adult", label: "Adult", hint: "18 years and over" },
  { id: "child", label: "Child", hint: "2 to 17 years" },
  { id: "infant", label: "Infant", hint: "Under 2 years" },
];

export type VisaDocument = {
  id: string;
  title: string;
  detail: string;
  for: Traveller[];
  /** T&T arranges this as part of a package. */
  weArrange?: boolean;
  /** Helps the application but isn't required. */
  optional?: boolean;
};

/** A visa product within a destination, shown as its own card (like the UAE's 30-day and transit visas). */
export type VisaOption = {
  id: string;
  group: string;
  /** Big number on the card, with its unit: "30" + "Days". */
  length: string;
  unit: "Days" | "Hours";
  name: string;
  processing: string;
  requirements: string[];
  /** PKR per adult. */
  pkr: number;
  /** Extra PKR per child, when charged. */
  childPkr?: number;
};

/** One destination under the international visa, with its own facts and checklist. */
export type VisaCountry = {
  id: string;
  name: string;
  flag: string;
  /** Hero background for this destination (falls back to the Makkah photo). */
  image?: string;
  photoCredit?: Hotel["photoCredit"];
  /** Starting fee in PKR per adult; unset means price on request. */
  fee?: number;
  feeNote?: string;
  /** Separate visa products, shown as cards instead of the document checklist. */
  options?: VisaOption[];
  facts: { label: string; value: string }[];
  documents: VisaDocument[];
  notes: string[];
};

export type VisaType = {
  id: "umrah" | "international" | "schengen";
  name: string;
  /** Hero background for this visa (falls back to the Makkah photo). */
  image?: string;
  photoCredit?: Hotel["photoCredit"];
  tagline: string;
  eligibility: string;
  facts: { label: string; value: string }[];
  /** Heading over the fee, when it isn't the visa fee itself (e.g. our service fee). */
  feeLabel?: string;
  /** Paid on top of the PKR fee, shown after it: "PKR 10,000 + EUR 90". */
  feePlus?: string;
  /** PKR per person; unset means the fee depends on the country (price on request). */
  fee?: number;
  /** SAR per person, when the fee is set in riyals (fee is then feeSar × SAR_TO_PKR). */
  feeSar?: number;
  feeNote: string;
  documents: VisaDocument[];
  notes: string[];
  /** Destinations with their own checklist (international visa only). */
  countries?: VisaCountry[];
};

const ALL: Traveller[] = ["adult", "child", "infant"];

/* ---------- International visa destinations ---------- */

const ADULT: Traveller[] = ["adult"];

const doc = {
  passport: (months: number, pages = "first and second pages"): VisaDocument => ({
    id: "passport",
    title: "Passport scan",
    detail: `Clear scan of the ${pages}, valid for at least ${months} months from your travel date.`,
    for: ALL,
  }),
  cnic: {
    id: "cnic",
    title: "Smart CNIC or B-Form",
    detail: "Front and back. Children can use a Juvenile card or NADRA B-Form.",
    for: ALL,
  } as VisaDocument,
  photo: (detail = "One recent photo with a white background."): VisaDocument => ({
    id: "photo",
    title: "Passport-size photo",
    detail,
    for: ALL,
  }),
  embassyPhoto: (extra = ""): VisaDocument => ({
    id: "photo",
    title: "Photo, 35 × 45 mm",
    detail: `Recent, non-glossy, white background, not used on an earlier visa. Women's photos must be without a head covering.${extra}`,
    for: ALL,
  }),
  contacts: {
    id: "contacts",
    title: "Contact details",
    detail: "Your phone number, email address and an emergency contact number.",
    for: ADULT,
  } as VisaDocument,
  coverLetter: {
    id: "cover",
    title: "Cover letter",
    detail: "A short letter stating the purpose of your visit.",
    for: ADULT,
  } as VisaDocument,
  income: (period: string): VisaDocument => ({
    id: "income",
    title: "Proof of income",
    detail: `Your ${period} income: salary slips, employment letter or business documents.`,
    for: ADULT,
  }),
  history: {
    id: "history",
    title: "Travel history",
    detail: "Copies of earlier visas and travel stamps, if you have any.",
    for: ADULT,
  } as VisaDocument,
  hotel: {
    id: "hotel",
    title: "Hotel reservation",
    detail: "Booked for your travel dates.",
    for: ALL,
    weArrange: true,
  } as VisaDocument,
  hotelAndTicket: {
    id: "booking",
    title: "Return ticket & hotel booking",
    detail: "Confirmed round-trip flight and hotel for the same dates.",
    for: ALL,
    weArrange: true,
  } as VisaDocument,
};

const visitFacts = (processing: string, stay: string, validity?: string) => [
  { label: "Processing", value: processing },
  validity ? { label: "Validity", value: validity } : { label: "Visa type", value: "Visit visa" },
  { label: "Stay", value: stay },
  { label: "Entry", value: "Single entry" },
];

const UAE_BASE = [
  "Passport scan of the first, second and third pages, valid for more than 6 months",
  "Smart CNIC for every traveller (adult, child or infant)",
  "One passport-size photo with a white background",
  "Your mother's and father's names",
  "Contact details",
];

const UAE_OPTIONS: VisaOption[] = [
  {
    id: "emirates-30",
    group: "General visa",
    length: "30",
    unit: "Days",
    name: "Emirates 30-day e-visa",
    processing: "5 working days",
    requirements: [
      ...UAE_BASE,
      "6-month bank statement with bank certificate, keeping a balance of PKR 3 million",
      "Confirmed Emirates return ticket, flying within 30 days",
      "Hotel booking matching the flights",
    ],
    pkr: 37000,
    childPkr: 17000,
  },
  {
    id: "normal-30",
    group: "General visa",
    length: "30",
    unit: "Days",
    name: "Normal 30-day e-visa",
    processing: "5 working days",
    requirements: [...UAE_BASE, "6-month bank statement with bank certificate", "Confirmed ticket and hotel booking"],
    pkr: 26400,
    childPkr: 9000,
  },
  {
    id: "normal-60",
    group: "General visa",
    length: "60",
    unit: "Days",
    name: "Normal 60-day e-visa",
    processing: "5 working days",
    requirements: [...UAE_BASE, "6-month bank statement with bank certificate", "Confirmed ticket and hotel booking"],
    pkr: 42500,
    childPkr: 14500,
  },
  ...(["48", "96"] as const).map(
    (h): VisaOption => ({
      id: `transit-${h}`,
      group: "Transit visa",
      length: h,
      unit: "Hours",
      name: `${h}-hour transit visa`,
      processing: "5 working days",
      requirements: [
        ...UAE_BASE,
        `Confirmed Emirates return ticket, flying within ${h} hours`,
        "Hotel reservation",
        "Valid visa for your onward destination",
        "6-month bank statement with bank certificate, keeping a balance of USD 10,000",
      ],
      pkr: h === "48" ? 10500 : 28300,
    })
  ),
];

const EMBASSY_NOTE = "The embassy can ask for more documents or information at any stage.";

const VISA_COUNTRIES: VisaCountry[] = [
  {
    id: "uae",
    fee: 26400,
    feeNote: "per adult for a 30-day e-visa.",
    options: UAE_OPTIONS,
    image: "/visa/uae.jpg",
    photoCredit: {
      author: "imran shahabuddin",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Burj_Khalifa_(worlds_tallest_building)_and_the_Dubai_skyline_(25781049892).jpg",
    },
    name: "UAE (Dubai)",
    flag: "🇦🇪",
    facts: visitFacts("3–5 working days", "30 or 60 days"),
    documents: [
      doc.passport(6, "first, second and third pages"),
      doc.cnic,
      doc.photo(),
      {
        id: "parents",
        title: "Parents' names & emergency contact",
        detail: "Your mother's and father's full names, plus an emergency contact number.",
        for: ALL,
      },
      {
        id: "bank",
        title: "Bank statement",
        detail: "Last 6 months, with a bank stamp and bank certificate.",
        for: ADULT,
      },
      doc.hotelAndTicket,
      {
        id: "job",
        title: "Visiting card or employee ID",
        detail: "If you have one.",
        for: ADULT,
      },
      {
        id: "exit",
        title: "UAE exit stamp",
        detail: "A clear scan of your last UAE exit stamp, if you left the UAE recently.",
        for: ALL,
      },
    ],
    notes: [
      "Transit visas are single entry and can't be extended or changed to a longer visa.",
      "Children under 18 travelling without both parents need a consent letter (NOC) from the parents.",
      "Women under 25 travelling alone need a guardian's consent letter (NOC) and the guardian's CNIC copy.",
      "Overstaying is fined by the UAE for every extra day, so leave or extend before the visa ends.",
    ],
  },
  {
    id: "uae-5-year",
    fee: 22000,
    feeNote: "per person, consultancy with travel insurance included.",
    image: "/visa/uae-5-year.jpg",
    photoCredit: {
      author: "Francisco Anzola",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Burj_Khalifa_2021.jpg",
    },
    name: "UAE 5-year visa",
    flag: "🇦🇪",
    facts: [
      { label: "Processing", value: "7–10 working days" },
      { label: "Validity", value: "5 years" },
      { label: "Stay", value: "Set by UAE immigration" },
      { label: "Entry", value: "Multiple entry" },
    ],
    documents: [
      doc.passport(6),
      doc.photo("Coloured passport-size photos."),
      {
        id: "bank",
        title: "Bank statement",
        detail: "Last 6 months.",
        for: ADULT,
      },
      {
        id: "job",
        title: "Job or business proof",
        detail: "Employment letter, or business registration documents.",
        for: ADULT,
      },
      {
        id: "insurance",
        title: "Travel insurance",
        detail: "Required for the 5-year visa.",
        for: ALL,
        weArrange: true,
      },
    ],
    notes: ["A long-term multiple-entry tourist visa for regular visitors to the UAE."],
  },
  {
    id: "azerbaijan",
    fee: 11300,
    feeNote: "per person for a 30-day e-visa.",
    image: "/visa/azerbaijan.jpg",
    photoCredit: {
      author: "Presidential Press and Information Office",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Baku_city_at_night.jpg",
    },
    name: "Azerbaijan (Baku)",
    flag: "🇦🇿",
    facts: visitFacts("About 7 working days", "30 days"),
    documents: [
      doc.passport(6, "first and last pages"),
      doc.photo("One passport-size photo."),
      doc.cnic,
      doc.contacts,
      {
        id: "hotel",
        title: "First hotel in Azerbaijan",
        detail: "The name of the hotel where you stay first.",
        for: ALL,
        weArrange: true,
      },
    ],
    notes: [
      "Travel insurance isn't required, but we recommend it.",
      "Visa fees aren't refunded if the visa is refused. You receive the official refusal letter.",
    ],
  },
  {
    id: "malaysia",
    fee: 18000,
    feeNote: "per person.",
    image: "/visa/malaysia.jpg",
    photoCredit: {
      author: "James Kerwin from Tbilisi",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:The_Twins_SE_Asia_2019_(49171985716).jpg",
    },
    name: "Malaysia",
    flag: "🇲🇾",
    facts: visitFacts("4–5 working days", "30 days", "3 months"),
    documents: [doc.passport(8), doc.embassyPhoto(), doc.cnic, doc.contacts],
    notes: ["Tell us your travel date when you apply.", EMBASSY_NOTE],
  },
  {
    id: "thailand",
    fee: 15000,
    feeNote: "per person when applying from Karachi (PKR 17,000 from Islamabad).",
    image: "/visa/thailand.jpg",
    photoCredit: {
      author: "Mastertongapollo",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg",
    },
    name: "Thailand",
    flag: "🇹🇭",
    facts: visitFacts("10–12 working days", "30 days", "3 months"),
    documents: [
      doc.passport(8),
      doc.embassyPhoto(),
      doc.coverLetter,
      doc.cnic,
      doc.contacts,
      doc.income("yearly"),
      {
        id: "bank",
        title: "Bank statement",
        detail: "Last 6 months, with a bank certificate showing at least PKR 300,000 per person.",
        for: ADULT,
      },
      doc.history,
      doc.hotel,
    ],
    notes: ["The embassy may call you in person for an interview.", EMBASSY_NOTE],
  },
  {
    id: "singapore",
    fee: 16000,
    feeNote: "per person.",
    image: "/visa/singapore.jpg",
    photoCredit: {
      author: "Supanut Arunoprayote",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Marina_Bay_Sands_(I).jpg",
    },
    name: "Singapore",
    flag: "🇸🇬",
    facts: visitFacts("10–12 working days", "Up to 30 days"),
    documents: [
      doc.passport(8),
      doc.embassyPhoto(" Face clearly visible with ears showing, dark clothes, mouth closed and no glasses."),
      doc.coverLetter,
      doc.cnic,
      doc.contacts,
      doc.income("monthly"),
      doc.hotel,
    ],
    notes: ["Tell us your travel date when you apply.", EMBASSY_NOTE],
  },
  {
    id: "indonesia",
    fee: 35000,
    feeNote: "per person.",
    image: "/visa/indonesia.jpg",
    photoCredit: {
      author: "LukeTriton",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Pura_Ulun_Danu_Bratan,_2022.jpg",
    },
    name: "Indonesia",
    flag: "🇮🇩",
    facts: visitFacts("8–10 working days", "30 days", "3 months"),
    documents: [
      doc.passport(8),
      doc.embassyPhoto(),
      doc.coverLetter,
      doc.cnic,
      doc.contacts,
      doc.income("yearly"),
      doc.history,
      doc.hotel,
    ],
    notes: ["Tell us your travel date when you apply.", EMBASSY_NOTE],
  },
  {
    id: "sri-lanka",
    fee: 9500,
    feeNote: "per person.",
    image: "/visa/sri-lanka.jpg",
    photoCredit: {
      author: "Wrobell",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Sigiriya_(141688197).jpeg",
    },
    name: "Sri Lanka",
    flag: "🇱🇰",
    facts: visitFacts("4–5 working days", "30 days", "3 months"),
    documents: [doc.passport(8), doc.cnic, doc.contacts, doc.hotel],
    notes: ["Tell us your travel date when you apply.", EMBASSY_NOTE],
  },
];

export const visaTypes: VisaType[] = [
  {
    id: "umrah",
    name: "Umrah visa",
    tagline: "For pilgrims travelling to perform Umrah",
    eligibility: "Pakistani passport holders travelling for Umrah, alone, with family or in a group.",
    facts: [
      { label: "Processing", value: "24 hours" },
      { label: "Validity", value: "1 year" },
      { label: "Stay", value: "Up to 90 days (except Hajj period)" },
      { label: "Entry", value: "Multiple entry" },
    ],
    feeSar: 500,
    fee: 500 * SAR_TO_PKR,
    feeNote: "per person, includes Saudi medical insurance",
    documents: [
      {
        id: "passport",
        title: "Original passport",
        detail: "Valid for at least 6 months from travel date, with 2 blank pages.",
        for: ALL,
      },
      {
        id: "cnic",
        title: "CNIC copy",
        detail: "Clear copy of the front and back.",
        for: ["adult"],
        optional: true,
      },
      {
        id: "bform",
        title: "B-Form or birth certificate",
        detail: "NADRA B-Form, or birth certificate for newborns.",
        for: ["child", "infant"],
      },
      {
        id: "frc",
        title: "Family Registration Certificate (FRC)",
        detail: "From NADRA, to show the relation to the parent travelling.",
        for: ["child", "infant"],
      },
      {
        id: "photo",
        title: "Passport-size photo",
        detail: "Recent photo with a white background.",
        for: ALL,
        optional: true,
      },
      {
        id: "polio",
        title: "Polio vaccination certificate",
        detail: "NIMS polio certificate, checked at departure from Pakistan.",
        for: ALL,
        optional: true,
      },
      {
        id: "meningitis",
        title: "Meningitis (ACYW) vaccination certificate",
        detail: "Taken at least 10 days before travel.",
        for: ["adult", "child"],
        optional: true,
      },
      {
        id: "booking",
        title: "Return ticket & hotel booking",
        detail: "Confirmed flights and stay for the whole trip.",
        for: ALL,
        weArrange: true,
      },
      {
        id: "transport",
        title: "Transport voucher",
        detail: "Confirmed transport in Saudi Arabia for the trip.",
        for: ALL,
        weArrange: true,
      },
    ],
    notes: [
      "An Umrah visa can't be used to perform Hajj, and you can't stay in Saudi Arabia during the Hajj period on it.",
      "The visa is valid for a year and allows multiple entries, with up to 90 days in the country.",
      "Visiting the Rawdah in Madinah needs a separate permit on the Nusuk app.",
    ],
  },
  {
    id: "international",
    name: "International visa",
    tagline: "Visit, tourist and business visas for other countries",
    eligibility:
      "Pakistani passport holders travelling abroad for tourism, family visits or business. Tell us the country and we send the exact requirements.",
    facts: [
      { label: "Processing", value: "Depends on the country" },
      { label: "Visa type", value: "Visit, tourist or business" },
      { label: "Stay & entry", value: "Set by the embassy" },
      { label: "We help with", value: "Checklist, bookings & file" },
    ],
    feeNote: "Embassy fees differ by country. We quote after checking your case.",
    countries: VISA_COUNTRIES,
    documents: [
      {
        id: "passport",
        title: "Original passport",
        detail: "Valid for at least 6 months from travel date, with blank pages, plus old passports if you have them.",
        for: ALL,
      },
      {
        id: "cnic",
        title: "CNIC copy",
        detail: "Clear copy of the front and back.",
        for: ["adult"],
      },
      {
        id: "bform",
        title: "B-Form or birth certificate",
        detail: "NADRA B-Form, or birth certificate for newborns.",
        for: ["child", "infant"],
      },
      {
        id: "frc",
        title: "Family Registration Certificate (FRC)",
        detail: "From NADRA, to show the relation to the parent travelling.",
        for: ["child", "infant"],
      },
      {
        id: "photo",
        title: "Passport-size photos",
        detail: "Recent photos in the size the embassy asks for.",
        for: ALL,
      },
      {
        id: "bank",
        title: "Bank statement",
        detail: "Usually the last 6 months, with a bank maintenance letter.",
        for: ["adult"],
      },
      {
        id: "job",
        title: "Job or business proof",
        detail: "Employment letter and salary slips, or business registration and tax returns.",
        for: ["adult"],
      },
      {
        id: "booking",
        title: "Flight reservation & hotel booking",
        detail: "Reservations for the dates you apply for.",
        for: ALL,
        weArrange: true,
      },
    ],
    notes: [
      "Every country has its own list. We send you the exact documents once you tell us where you're going.",
      "Apply well before your travel date. Some embassies take several weeks.",
    ],
  },
  {
    id: "schengen",
    name: "Schengen visa",
    image: "/visa/schengen.jpg",
    photoCredit: {
      author: "Diliff",
      license: "CC BY-SA 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5",
      source: "https://commons.wikimedia.org/wiki/File:Colosseum_in_Rome-April_2007-1-_copie_2B.jpg",
    },
    tagline: "Visit visas for Europe's Schengen countries",
    eligibility:
      "Pakistani passport holders visiting Schengen countries in Europe for tourism, family visits or business.",
    facts: [
      { label: "Service fee", value: "PKR 10,000 per applicant" },
      { label: "Embassy fee", value: "EUR 90, paid at the VAC" },
      { label: "Appointment", value: "Charged as per availability" },
      { label: "Stay", value: "Up to 90 days in any 180" },
    ],
    feeLabel: "Service fee + embassy fee",
    fee: 10000,
    feePlus: "EUR 90",
    feeNote:
      "per applicant. The EUR 90 embassy fee is paid at the visa application centre (VAC). Appointment charges depend on availability.",
    documents: [
      {
        id: "passport",
        title: "Passport copies",
        detail: "First four pages and every used page of all your valid and previous passports.",
        for: ALL,
      },
      {
        id: "cnic",
        title: "CNIC or B-Form copy",
        detail: "Clear copy of the front and back.",
        for: ALL,
      },
      {
        id: "frc",
        title: "Family Registration Certificate (FRC)",
        detail: "From NADRA.",
        for: ALL,
      },
      {
        id: "bank",
        title: "Bank statement",
        detail: "Last 6 months, stamped by the bank, with a bank certificate.",
        for: ["adult"],
      },
      {
        id: "job",
        title: "Job or business proof",
        detail:
          "Private job: job letter, last 3 months' salary slips and visiting card. Self-employed: letterhead, tax documents, NTN certificate and visiting card. Government officer: job letter if possible, and an NOC from your department.",
        for: ["adult"],
      },
      {
        id: "trip",
        title: "Travel dates & purpose of travel",
        detail: "When you plan to travel and why, plus your email address and contact number.",
        for: ["adult"],
      },
      {
        id: "investments",
        title: "Investment documents",
        detail: "Property papers or other investments, if you have any.",
        for: ["adult"],
        optional: true,
      },
      {
        id: "invitation",
        title: "Invitation letter",
        detail: "If someone in Europe is inviting you.",
        for: ALL,
        optional: true,
      },
    ],
    notes: [
      "Full payment is needed to start the visa process.",
      "Once the process starts, the service fee can't be refunded.",
      "We aren't responsible for delays or refusals by the embassy.",
      "The embassy can ask for more documents than the ones listed.",
      "Affidavit fees aren't included. The embassy visa fee doesn't include bank charges or taxes.",
    ],
  },
];

/** Shown first in every visa's "Good to know". */
export const VISA_DECISION_NOTE =
  "Visa approval or rejection is completely subject to immigration or embassy approval.";

export const visaSteps: { title: string; text: string }[] = [
  {
    title: "Share your documents",
    text: "Send clear photos on WhatsApp or drop them at our Karachi office.",
  },
  {
    title: "We check & apply",
    text: "Our team checks every document and submits your application.",
  },
  {
    title: "Track your status",
    text: "We keep you updated until a decision comes through.",
  },
  {
    title: "Visa delivered",
    text: "Your visa is sent to you on WhatsApp and email, ready to print.",
  },
];

