export interface OfficeLocation {
  id: "dubai" | "new-delhi" | "lisbon" | "toronto" | "tirana";
  city: string;
  country: string;
  label: string;
  role: string;
  address: string;
  phone?: string;
  timezone: string;
  openDays: number[]; // 0 = Sun, 1 = Mon, ..., 6 = Sat
  openHour: number; // 24h decimal, e.g. 9.5 = 09:30
  closeHour: number;
  hoursLabel: string;
  coordinates: { lon: number; lat: number };
  primaryServices: string[];
  isHQ?: boolean;
}

export interface CorridorNode {
  id: string;
  city: string;
  country: string;
  label: string;
  kind: "office" | "corridor";
  coordinates: { lon: number; lat: number };
  timezone: string;
  role: string;
  address: string;
  pathways: string[];
  timeline: string;
  officeId?: OfficeLocation["id"];
}

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  focus: string[];
  /** Drop portrait into public/images/leadership/ and set path here to swap seamlessly. */
  portraitSrc: string | null;
  initials: string;
}

export const SITE_CONFIG = {
  brandName: "Millennium Advisory Services",
  shortName: "Millennium Advisory",
  domain: "www.millenniumadvisoryservices.com",
  url: "https://www.millenniumadvisoryservices.com",
  email: "info@millenniumadvisoryservices.com",
  phone: "+971 4 263 9065",
  phoneHref: "tel:+97142639065",
  /** Replace with mobile WhatsApp Business digits (no + or spaces) before launch if different. */
  whatsappNumber: "97142639065",
  foundedYear: 2011,
  hqAddress: "Office 205, Hilal Bin Taraf Building, Sheikh Zayed Road (Al Wasl / Business Bay area), Dubai, U.A.E.",
  hqMapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=55.2520%2C25.1840%2C55.2800%2C25.2060&layer=mapnik&marker=25.1950%2C55.2660",
  hqGoogleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hilal+Bin+Taraf+Building+Al+Wasl+Dubai+UAE",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hello Millennium Advisory Services, I would like to book a consultation regarding immigration, education, or company formation.";
  const text = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export const OFFICES: OfficeLocation[] = [
  {
    id: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    label: "Dubai HQ",
    role: "Global Headquarters & Middle East Filing",
    address: "Office 205, Hilal Bin Taraf Building, Sheikh Zayed Road (Al Wasl / Business Bay area), Dubai, U.A.E.",
    phone: "+971 4 263 9065",
    timezone: "Asia/Dubai",
    openDays: [1, 2, 3, 4, 5, 6],
    openHour: 10,
    closeHour: 19,
    hoursLabel: "Mon to Sat, 10:00 to 19:00 GST",
    coordinates: { lon: 55.27, lat: 25.2 },
    primaryServices: ["UAE Golden Visa", "GBS Dubai Admissions", "Mainland & Free Zone Setup", "Work Permits"],
    isHQ: true,
  },
  {
    id: "new-delhi",
    city: "New Delhi",
    country: "India",
    label: "New Delhi",
    role: "South Asia Admissions & Documentation Desk",
    address: "Tiwari House, Pusa Road (Old Rajendra Nagar), New Delhi, India",
    timezone: "Asia/Kolkata",
    openDays: [1, 2, 3, 4, 5, 6],
    openHour: 9.5,
    closeHour: 18.5,
    hoursLabel: "Mon to Sat, 09:30 to 18:30 IST",
    coordinates: { lon: 77.21, lat: 28.61 },
    primaryServices: ["Student Visa Screening", "Document Attestation", "Pre-departure Briefings", "Refusal Reapplications"],
  },
  {
    id: "lisbon",
    city: "Lisbon",
    country: "Portugal",
    label: "Lisbon",
    role: "Portugal AIMA, NIF & EU Corporate Desk",
    address: "Av. Fontes Pereira de Melo, 21, Lisbon, Portugal",
    timezone: "Europe/Lisbon",
    openDays: [1, 2, 3, 4, 5],
    openHour: 9,
    closeHour: 18,
    hoursLabel: "Mon to Fri, 09:00 to 18:00 WET",
    coordinates: { lon: -9.14, lat: 38.72 },
    primaryServices: ["Portugal Work Permits", "NIF & Bank Account", "Lda Company Formation", "AIMA Residency Filing"],
  },
  {
    id: "toronto",
    city: "Toronto",
    country: "Canada",
    label: "Toronto",
    role: "Canada IRCC & Provincial Nomination Desk",
    address: "30 Humberline Drive, Etobicoke, Toronto, Canada",
    timezone: "America/Toronto",
    openDays: [1, 2, 3, 4, 5],
    openHour: 9,
    closeHour: 17.5,
    hoursLabel: "Mon to Fri, 09:00 to 17:30 EST",
    coordinates: { lon: -79.38, lat: 43.65 },
    primaryServices: ["Express Entry & CRS", "PNP & Atlantic Programs", "Canadian Lawyer Filing", "Settlement Support"],
  },
  {
    id: "tirana",
    city: "Tirana",
    country: "Albania",
    label: "Tirana",
    role: "Albania Hospitality & Work Permit Desk",
    address: "Rr. Reshit Petrela, Kompleksi Usluga, Tirana, Albania",
    timezone: "Europe/Tirane",
    openDays: [1, 2, 3, 4, 5],
    openHour: 9,
    closeHour: 17.5,
    hoursLabel: "Mon to Fri, 09:00 to 17:30 CET",
    coordinates: { lon: 19.82, lat: 41.33 },
    primaryServices: ["5-Star Hospitality Permits", "e-Visa Fast Track", "Airport Pickup", "Local Legal Representation"],
  },
];

export const CORRIDOR_NODES: CorridorNode[] = [
  {
    id: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    label: "Dubai HQ",
    kind: "office",
    coordinates: { lon: 55.27, lat: 25.2 },
    timezone: "Asia/Dubai",
    role: "Global Headquarters",
    address: "Office 205, Hilal Bin Taraf Building, Sheikh Zayed Road (Al Wasl / Business Bay area), Dubai, U.A.E.",
    pathways: ["UAE Golden Visa (10-Year)", "Alpha, Titan & Daytona Study Packages", "Mainland & Free Zone Company Setup"],
    timeline: "10 to 30 days",
    officeId: "dubai",
  },
  {
    id: "new-delhi",
    city: "New Delhi",
    country: "India",
    label: "New Delhi",
    kind: "office",
    coordinates: { lon: 77.21, lat: 28.61 },
    timezone: "Asia/Kolkata",
    role: "South Asia Filing Desk",
    address: "Tiwari House, Pusa Road (Old Rajendra Nagar), New Delhi, India",
    pathways: ["Dubai University Admissions", "European Work Permit Onboarding", "Refusal Case Reassessment"],
    timeline: "2 to 6 weeks",
    officeId: "new-delhi",
  },
  {
    id: "lisbon",
    city: "Lisbon",
    country: "Portugal",
    label: "Lisbon",
    kind: "office",
    coordinates: { lon: -9.14, lat: 38.72 },
    timezone: "Europe/Lisbon",
    role: "European Residency & Corporate Desk",
    address: "Av. Fontes Pereira de Melo, 21, Lisbon, Portugal",
    pathways: ["Portugal 1-Year & 2-Year Work Permits", "Portugal Residency (TRC to PR)", "Lda / Unipessoal Company Setup"],
    timeline: "5 to 10 months",
    officeId: "lisbon",
  },
  {
    id: "toronto",
    city: "Toronto",
    country: "Canada",
    label: "Toronto",
    kind: "office",
    coordinates: { lon: -79.38, lat: 43.65 },
    timezone: "America/Toronto",
    role: "North America Legal Desk",
    address: "30 Humberline Drive, Etobicoke, Toronto, Canada",
    pathways: ["Canada Permanent Residency (IRCC)", "Provincial & Atlantic Nominations", "Visitor & Business Visas"],
    timeline: "12 to 16 months",
    officeId: "toronto",
  },
  {
    id: "tirana",
    city: "Tirana",
    country: "Albania",
    label: "Tirana",
    kind: "office",
    coordinates: { lon: 19.82, lat: 41.33 },
    timezone: "Europe/Tirane",
    role: "Balkans Hospitality Desk",
    address: "Rr. Reshit Petrela, Kompleksi Usluga, Tirana, Albania",
    pathways: ["5-Star Hospitality Work Permits", "Fast-Track e-Visa Filing", "3-Year PR Eligibility Pathway"],
    timeline: "3 to 4 weeks",
    officeId: "tirana",
  },
];

export const LEADERSHIP: LeaderProfile[] = [
  {
    id: "kusum-sharma",
    name: "Kusum Sharma",
    role: "Founder and Chief Executive Officer",
    location: "Dubai HQ, Business Bay",
    bio: "Founded Millennium Advisory Services in 2011 to give students, skilled professionals, and business owners a transparent, lawyer-backed route across the UAE, Europe, and North America.",
    focus: ["Cross-border advisory strategy", "Higher education partnerships", "Complex refusal reapplications"],
    portraitSrc: "/images/leadership/kusum-sharma.jpg",
    initials: "KS",
  },
  {
    id: "jeet-varma",
    name: "Jeet Varma",
    role: "Managing Director",
    location: "Dubai HQ, Business Bay",
    bio: "Oversees global corridor operations across Dubai, New Delhi, Lisbon, Toronto, and Tirana, ensuring every work permit, residency filing, and corporate licence meets statutory timelines.",
    focus: ["European work permit operations", "UAE & Portugal company formation", "Client relocation & post-arrival care"],
    portraitSrc: "/images/leadership/jeet-varma.jpg",
    initials: "JV",
  },
];
