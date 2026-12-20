export type GoalKey = "study" | "work" | "residency" | "business";
export type DestinationKey = "uae" | "europe" | "canada" | "uk-australia";

export interface PathwayRoute {
  goal: GoalKey;
  destination: DestinationKey;
  title: string;
  summary: string;
  timeline: string;
  fee: string;
  deliverables: [string, string, string];
  serviceSlug: "education" | "work-permits" | "residency" | "business-setup";
}

export interface UaePackage {
  id: "alpha" | "titan" | "daytona";
  name: string;
  tagline: string;
  price: string;
  priceValue: number;
  processingTime: string;
  paymentPlan: string;
  scholarship: string;
  visaType: string;
  summary: string;
  featuredHighlight?: string;
  deliverables: string[];
}

export interface FeeInstalment {
  stage: string;
  amount: string;
}

export interface ProgramDetail {
  id: string;
  title: string;
  region: string;
  timeframe: string;
  feeSummary: string;
  salaryOrBenefit?: string;
  instalments?: FeeInstalment[];
  benefits: string[];
}

export interface ServicePillar {
  slug: "education" | "work-permits" | "residency" | "business-setup";
  title: string;
  shortTitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  heroLead: string;
  programs: ProgramDetail[];
}

export interface CaseOutcome {
  id: string;
  category: "student" | "work" | "refusal" | "business";
  categoryLabel: string;
  corridor: string;
  clientProfile: string;
  timeline: string;
  outcome: string;
  note: string;
}

export const UAE_PACKAGES: UaePackage[] = [
  {
    id: "alpha",
    name: "Alpha",
    tagline: "Core university admission and 1-year student residency",
    price: "AED 7,000",
    priceValue: 7000,
    processingTime: "30 days",
    paymentPlan: "1st payment AED 5,500, 2nd payment AED 1,500",
    scholarship: "Up to 25%",
    visaType: "1-year UAE student visa",
    summary:
      "Structured for students seeking direct admission to accredited Dubai institutions including GBS Dubai with merit scholarship support.",
    deliverables: [
      "Official university offer letter from GBS Dubai or partner institutions",
      "Merit scholarship assessment and filing up to 25%",
      "One-on-one academic and course selection consultation",
      "Complete 1-year university student visa processing",
      "Post-grace period guidance (24 to 59 days)",
    ],
  },
  {
    id: "titan",
    name: "Titan",
    tagline: "2-year employment residency paired with Dubai studies",
    price: "AED 10,000",
    priceValue: 10000,
    processingTime: "30 days",
    paymentPlan: "50% before arrival (AED 5,000), 50% after arrival (AED 5,000)",
    scholarship: "Up to 35%",
    visaType: "2-year employment visa",
    summary:
      "Combines higher education at GBS Dubai with a sponsored 2-year employment visa, WPS salary setup, banking support, and job placement assistance.",
    deliverables: [
      "2-year employment visa sponsored by Millennium Advisory",
      "No Objection Certificate (NOC) and complete visa processing",
      "Salary WPS assistance and UAE bank account opening support",
      "Job placement and interview preparation assistance",
      "Scholarship support up to 35% plus ISIC card registration",
      "Complimentary airport pickup, UAE SIM card, and NOL transport card",
    ],
  },
  {
    id: "daytona",
    name: "Daytona",
    tagline: "10-day fast track with arrival housing and UAE Credit Card assistance",
    price: "AED 15,000",
    priceValue: 15000,
    processingTime: "10 days (fast track)",
    paymentPlan: "40% before arrival (AED 6,000), 60% upon arrival (AED 9,000)",
    scholarship: "Up to 50%",
    visaType: "2-year employment visa",
    featuredHighlight: "UAE Credit Card assistance included",
    summary:
      "Our flagship relocation package featuring priority 10-day processing, complimentary flight and first-month accommodation, and dedicated UAE Credit Card assistance.",
    deliverables: [
      "Dedicated UAE Credit Card assistance to build local credit standing",
      "University offer letter with merit scholarship support up to 50%",
      "2-year employment visa, NOC, and complete immigration handling",
      "Complimentary air ticket and complimentary airport pickup",
      "Complimentary accommodation for your first month in Dubai",
      "Priority advisory support and continuous WhatsApp coordination",
    ],
  },
];

export const GBS_COURSES = [
  {
    category: "Accounting, finance and banking",
    items: ["Association of Chartered Certified Accountants (ACCA) Programme"],
  },
  {
    category: "Construction management",
    items: ["HND in Construction Management"],
  },
  {
    category: "Business and management",
    items: [
      "HND International in Business",
      "International Diploma in Business (Level 2)",
      "International Extended Diploma in Business (Level 3)",
    ],
  },
  {
    category: "Healthcare management",
    items: ["HND in Healthcare Practices (Healthcare Management)"],
  },
  {
    category: "Information technology",
    items: ["International Extended Diploma in IT (Level 3)"],
  },
  {
    category: "Digital technology",
    items: [
      "HND in Digital Technologies (Cyber Security)",
      "HND in Digital Technologies (AI) Solutions and Applications",
    ],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "education",
    title: "Education and student visas",
    shortTitle: "Education",
    summary:
      "Accredited Dubai admissions with GBS Dubai and ICCA Dubai, structured study-plus-residency packages, and merit scholarships up to 50%.",
    image: "/images/icca-culinary.jpg",
    imageAlt: "Students preparing culinary coursework in Dubai for UAE higher education and student visa programs",
    highlights: ["GBS Dubai & ICCA Dubai", "Alpha, Titan & Daytona packages", "Scholarships up to 50%"],
    heroLead:
      "Direct admission pathways in Dubai pairing accredited qualifications with 1-year student or 2-year employment residency, banking setup, and career placement support.",
    programs: [
      {
        id: "alpha-edu",
        title: "Alpha Package (Student Residency)",
        region: "Dubai, UAE",
        timeframe: "30 days",
        feeSummary: "AED 7,000 total (2 instalments)",
        salaryOrBenefit: "Merit scholarship up to 25%",
        instalments: [
          { stage: "First payment (admission & filing)", amount: "AED 5,500" },
          { stage: "Second payment", amount: "AED 1,500" },
        ],
        benefits: [
          "Official university offer letter (GBS Dubai or partner institution)",
          "Academic and course consultation",
          "1-year university student visa processing",
        ],
      },
      {
        id: "titan-edu",
        title: "Titan Package (Study & 2-Year Employment)",
        region: "Dubai, UAE",
        timeframe: "30 days",
        feeSummary: "AED 10,000 total (50% / 50% split)",
        salaryOrBenefit: "Merit scholarship up to 35%",
        instalments: [
          { stage: "Before arrival (50%)", amount: "AED 5,000" },
          { stage: "After arrival (50%)", amount: "AED 5,000" },
        ],
        benefits: [
          "2-year employment visa sponsored by Millennium Advisory with NOC",
          "WPS salary setup, UAE bank account, job placement assistance",
          "Airport pickup, UAE SIM, NOL card, and ISIC card",
        ],
      },
      {
        id: "daytona-edu",
        title: "Daytona Package (10-Day Fast Track)",
        region: "Dubai, UAE",
        timeframe: "10 days",
        feeSummary: "AED 15,000 total (40% / 60% split)",
        salaryOrBenefit: "UAE Credit Card assistance + scholarship up to 50%",
        instalments: [
          { stage: "Before arrival (40%)", amount: "AED 6,000" },
          { stage: "Upon arrival (60%)", amount: "AED 9,000" },
        ],
        benefits: [
          "Dedicated UAE Credit Card assistance upon arrival",
          "Complimentary air ticket and 1-month accommodation",
          "2-year employment visa, NOC, and airport pickup",
        ],
      },
      {
        id: "icca-dubai",
        title: "ICCA Dubai Culinary Programs",
        region: "Dubai, UAE",
        timeframe: "Intake-based",
        feeSummary: "Custom tuition and visa advisory",
        salaryOrBenefit: "Internationally recognized culinary training",
        benefits: [
          "Commercial cookery, patisserie, and gastronomy pathways",
          "Admissions documentation and UAE visa filing coordination",
          "Career placement guidance in Dubai hospitality",
        ],
      },
    ],
  },
  {
    slug: "work-permits",
    title: "Work permits and career placement",
    shortTitle: "Work permits",
    summary:
      "Structured European work permit filings across Portugal, Poland, and Albania with milestone-based fee schedules and local legal representation.",
    image: "/images/service-work.jpg",
    imageAlt: "Warsaw business district skyline representing European work permit programs in Poland, Portugal, and Albania",
    highlights: ["Portugal 1-yr & 2-yr contracts", "Poland Type-D Schengen", "Albania 5-star hospitality"],
    heroLead:
      "Employer-backed European work permit routes with transparent milestone instalments, official contracts, embassy filing assistance, and arrival coordination.",
    programs: [
      {
        id: "portugal-1yr",
        title: "Portugal Work Permit (1-Year Contract)",
        region: "Portugal (Schengen)",
        timeframe: "5 to 6 months",
        feeSummary: "AED 22,000 (one-time AED 17,500)",
        salaryOrBenefit: "Salary range: €1,000 to €1,800 per month",
        instalments: [
          { stage: "Registration and profile reframing", amount: "Free" },
          { stage: "Documents assessment and agreement sign-up", amount: "AED 4,210" },
          { stage: "Job offer letter", amount: "AED 4,780" },
          { stage: "Work permit", amount: "AED 5,990" },
          { stage: "Visa appointments", amount: "AED 7,020" },
        ],
        benefits: [
          "Vacancies in construction, hospitality, kitchen, and warehouse operations",
          "Temporary Residence Card (TRC) valid for 1 year, non-renewable",
          "Full documentation and appointment coordination",
        ],
      },
      {
        id: "portugal-2yr",
        title: "Portugal Work Permit (2-Year Contract)",
        region: "Portugal (Schengen)",
        timeframe: "6 to 8 months",
        feeSummary: "AED 40,000 (2-instalment option available)",
        salaryOrBenefit: "Salary range: €2,000 to €3,000 per month",
        instalments: [
          { stage: "Registration and profile reframing", amount: "Free" },
          { stage: "Assessment and agreement sign-up", amount: "AED 6,350" },
          { stage: "Job offer letter", amount: "AED 6,200" },
          { stage: "Work permit", amount: "AED 8,000" },
          { stage: "Visa appointment", amount: "AED 8,950" },
          { stage: "Visa stamping", amount: "AED 10,500" },
        ],
        benefits: [
          "Construction, IT, hospitality supervisors, chefs, managers, logistics, caregivers",
          "Renewable 2-year TRC and pathway toward 3-year renewable PR",
          "AIMA approval, lawyer, fiscal representative, and biometrics support in Portugal",
        ],
      },
      {
        id: "poland-work",
        title: "Poland Work Permit (Type-D Schengen)",
        region: "Poland (Schengen)",
        timeframe: "4 to 6 months",
        feeSummary: "€3,500 total (3 instalments)",
        salaryOrBenefit: "Salary range: €1,200 to €2,000 per month",
        instalments: [
          { stage: "Registration and assessment", amount: "Free" },
          { stage: "First instalment (agreement sign-up)", amount: "€1,200" },
          { stage: "Second instalment (on work permit)", amount: "€500" },
          { stage: "Last instalment (on visa stamping)", amount: "€1,800" },
        ],
        benefits: [
          "1-year renewable contract across logistics, manufacturing, construction, hospitality",
          "National Type-D work visa with Schengen travel access",
          "TRC eligibility after arrival and full embassy filing support",
        ],
      },
      {
        id: "albania-work",
        title: "Albania Work Permit (5-Star Hospitality)",
        region: "Albania",
        timeframe: "3 to 4 weeks",
        feeSummary: "€3,800 total (4 instalments)",
        salaryOrBenefit: "Accommodation plus 3 meals daily at work",
        instalments: [
          { stage: "Registration and assessment", amount: "Free" },
          { stage: "Offer letter", amount: "€975" },
          { stage: "Job offer approval and work permit", amount: "€1,475" },
          { stage: "Visa approval (e-Visa)", amount: "€975" },
          { stage: "Post arrival (airport pickup)", amount: "€375" },
        ],
        benefits: [
          "5-star hotels, resorts, and restaurant placements",
          "3 to 4 week e-Visa processing timeline",
          "PR filing eligibility after 3 years and local lawyer representation",
        ],
      },
    ],
  },
  {
    slug: "residency",
    title: "Residency, Golden Visa and visit visas",
    shortTitle: "Residency",
    summary:
      "Long-term residency filings across the UAE, Portugal, and Canada, plus priority visit visa support for Schengen, UK, US, Australia, and New Zealand.",
    image: "/images/service-office.jpg",
    imageAlt: "Modern Business Bay Dubai advisory office interior for UAE Golden Visa, Portugal residency, and Canada PR consultations",
    highlights: ["UAE 10-year Golden Visa", "Portugal TRC to PR", "Canada PR (IRCC & PNP)"],
    heroLead:
      "Strategic long-term residency and priority visit visa representation managed directly through our Dubai HQ and licensed legal desks in Lisbon and Toronto.",
    programs: [
      {
        id: "uae-golden-visa",
        title: "UAE 10-Year Golden Visa",
        region: "United Arab Emirates",
        timeframe: "3 to 6 weeks",
        feeSummary: "Tailored by eligibility category",
        salaryOrBenefit: "Long-term self-sponsored UAE residency",
        benefits: [
          "Property investor, entrepreneur, executive, and specialized talent categories",
          "Family sponsorship without a local employer sponsor",
          "Document verification, nomination, and Emirates ID filing",
        ],
      },
      {
        id: "portugal-residency",
        title: "Portugal Residency Program",
        region: "Portugal (EU)",
        timeframe: "8 to 10 months",
        feeSummary: "AED 65,000 (one-time AED 58,500)",
        salaryOrBenefit: "1.5-year TRC renewable for 3 years, PR path",
        instalments: [
          { stage: "Registration amount", amount: "AED 15,500" },
          { stage: "NIF tax registration number", amount: "AED 15,500" },
          { stage: "Virtual contact number and bank account opening", amount: "AED 8,400" },
          { stage: "License approval and KYC facial verification", amount: "AED 8,400" },
          { stage: "Visa approval", amount: "AED 17,200" },
        ],
        benefits: [
          "Family sponsorship, government medical access for children, local education fees",
          "Local fiscal representative, 1-year address proof, company establishment support",
          "Dedicated lawyer in Portugal for PR application after 2 years",
        ],
      },
      {
        id: "canada-pr",
        title: "Canada Permanent Residency",
        region: "Canada",
        timeframe: "12 to 16 months",
        feeSummary: "AED 30,000 (one-time AED 28,500)",
        salaryOrBenefit: "IRCC, PNP, and Atlantic nomination streams",
        instalments: [
          { stage: "Registration and eligibility assessment", amount: "Free" },
          { stage: "Profile reframing and CRS calculations", amount: "AED 7,450" },
          { stage: "IRCC portal filing", amount: "AED 7,885" },
          { stage: "Application submission", amount: "AED 7,885" },
          { stage: "ITA nomination and visa approval", amount: "AED 6,780" },
        ],
        benefits: [
          "Toronto, Prince Edward Island, Saskatchewan, and Atlantic nomination filings",
          "Job Bank assistance and filing via local Canadian lawyer",
          "Airport pickup, accommodation search, and local courier address",
        ],
      },
      {
        id: "visit-visas",
        title: "Schengen, UK, US, AU, CA & NZ Visit Visas",
        region: "Global",
        timeframe: "15 to 25 days for appointment",
        feeSummary: "Schengen AED 1,120 | UK/AU/CA/US/NZ AED 3,550",
        salaryOrBenefit: "Priority VFS slots & refusal re-appeal support",
        benefits: [
          "Itinerary declaration, confirmed reservations, and sponsor invitation letters",
          "Staff member waiting outside during Abu Dhabi VFS appointments",
          "Bank statement review and home-country ties documentation",
        ],
      },
    ],
  },
  {
    slug: "business-setup",
    title: "Business setup and company formation",
    shortTitle: "Business setup",
    summary:
      "100% foreign-owned corporate entities in Dubai Mainland, UAE Free Zones, and Portugal (Lda / Unipessoal) with banking and residency support.",
    image: "/images/service-business.jpg",
    imageAlt: "Burj Khalifa and Downtown Dubai commercial skyline representing UAE Mainland and Free Zone company formation",
    highlights: ["Dubai Mainland & Free Zones", "Portugal Lda / Unipessoal", "Corporate banking & visas"],
    heroLead:
      "End-to-end corporate incorporation, trade licensing, bank account opening, and investor residency for founders expanding into the Gulf or European Union.",
    programs: [
      {
        id: "uae-company",
        title: "UAE Company Setup (Mainland & Free Zones)",
        region: "Dubai, UAE",
        timeframe: "2 to 4 weeks",
        feeSummary: "Custom quote by activity and visa quota",
        salaryOrBenefit: "100% foreign ownership options",
        benefits: [
          "Trade name reservation and initial government approvals",
          "Commercial, professional, and industrial licensing",
          "Establishment card, immigration file, and corporate banking support",
          "Investor and employee visa quota setup with ongoing PRO amendments",
        ],
      },
      {
        id: "portugal-company",
        title: "Portugal Company Setup (Lda / Unipessoal)",
        region: "Lisbon, Portugal",
        timeframe: "6 to 10 weeks",
        feeSummary: "Included in Portugal Residency or standalone",
        salaryOrBenefit: "Direct European entity and residency path",
        benefits: [
          "Remote or in-person Portuguese NIF tax number issuance",
          "Corporate bank account opening and fiscal representative appointment",
          "Commercial incorporation, local business address, and social security registration",
          "Investor residency and family sponsorship pathway",
        ],
      },
    ],
  },
];

export const PATHWAY_ROUTES: PathwayRoute[] = [
  // STUDY
  {
    goal: "study",
    destination: "uae",
    title: "Dubai Study and Residency Packages (Alpha, Titan, Daytona)",
    summary: "Accredited programs with GBS Dubai and ICCA Dubai paired with 1-year student or 2-year employment visas.",
    timeline: "10 to 30 days",
    fee: "AED 7,000 to AED 15,000",
    deliverables: [
      "Merit scholarship assessment up to 50%",
      "1-year student or 2-year employment visa",
      "Banking, WPS, and arrival support",
    ],
    serviceSlug: "education",
  },
  {
    goal: "study",
    destination: "europe",
    title: "European Higher Education and Schengen Student Filing",
    summary: "University selection, SOP preparation, financial documentation, and embassy interview coaching.",
    timeline: "8 to 14 weeks",
    fee: "Assessment from free",
    deliverables: [
      "Accredited program shortlisting across EU",
      "Verified sponsor and bank statement pack",
      "Embassy appointment and filing support",
    ],
    serviceSlug: "education",
  },
  {
    goal: "study",
    destination: "canada",
    title: "Canada Study Permit and Pathway Advisory",
    summary: "College placement and compliant study permit filing aligned with long-term residency goals.",
    timeline: "10 to 16 weeks",
    fee: "Tailored advisory fee",
    deliverables: [
      "DLI institution matching and admission filing",
      "Study plan and ties documentation",
      "Post-study residency roadmap",
    ],
    serviceSlug: "education",
  },
  {
    goal: "study",
    destination: "uk-australia",
    title: "UK and Australia Study Advisory",
    summary: "Structured applications, CAS/CoE documentation review, and visa filing including refusal reassessments.",
    timeline: "8 to 12 weeks",
    fee: "Tailored advisory fee",
    deliverables: [
      "University offer and tuition guidance",
      "Financial evidence compliance check",
      "Priority VFS appointment assistance",
    ],
    serviceSlug: "education",
  },

  // WORK
  {
    goal: "work",
    destination: "uae",
    title: "UAE Titan and Daytona Career-Plus-Study Pathways",
    summary: "Sponsored 2-year Dubai employment visa paired with WPS salary setup, interview support, and flexible study.",
    timeline: "10 to 30 days",
    fee: "AED 10,000 to AED 15,000",
    deliverables: [
      "2-year employment visa and NOC",
      "Job placement and interview preparation",
      "UAE bank account and arrival kit",
    ],
    serviceSlug: "education",
  },
  {
    goal: "work",
    destination: "europe",
    title: "Portugal, Poland and Albania Work Permits",
    summary: "Employer-backed European contracts with milestone-based instalments and local legal representation.",
    timeline: "3 weeks to 8 months",
    fee: "€3,500 to AED 40,000",
    deliverables: [
      "Official job offer and work permit",
      "Type-D Schengen or e-Visa filing",
      "TRC eligibility and arrival coordination",
    ],
    serviceSlug: "work-permits",
  },
  {
    goal: "work",
    destination: "canada",
    title: "Canada Skilled Migration and Job Bank Support",
    summary: "CRS scoring, profile positioning, and Job Bank guidance backed by our Toronto legal desk.",
    timeline: "12 to 16 months",
    fee: "AED 30,000 (4 instalments)",
    deliverables: [
      "Comprehensive CRS calculation",
      "Provincial and Atlantic nomination filing",
      "Local Canadian lawyer representation",
    ],
    serviceSlug: "residency",
  },
  {
    goal: "work",
    destination: "uk-australia",
    title: "UK and Australia Visit and Career Exploration Visas",
    summary: "Priority visit visa preparation, invitation letters, and home-country ties documentation via Abu Dhabi VFS.",
    timeline: "3 to 6 weeks",
    fee: "AED 3,550",
    deliverables: [
      "Priority VFS slot reservation",
      "Confirmed reservations and cover declaration",
      "Refusal re-appeal review if applicable",
    ],
    serviceSlug: "residency",
  },

  // RESIDENCY
  {
    goal: "residency",
    destination: "uae",
    title: "UAE 10-Year Golden Visa Advisory",
    summary: "Self-sponsored long-term UAE residency for investors, executives, entrepreneurs, and specialized talent.",
    timeline: "3 to 6 weeks",
    fee: "Tailored by category",
    deliverables: [
      "Eligibility and category audit",
      "Nomination and dossier submission",
      "Family sponsorship and Emirates ID support",
    ],
    serviceSlug: "residency",
  },
  {
    goal: "residency",
    destination: "europe",
    title: "Portugal Residency Program (TRC to PR)",
    summary: "European residency with NIF issuance, bank account opening, family sponsorship, and local lawyer support.",
    timeline: "8 to 10 months",
    fee: "AED 65,000 (5 instalments)",
    deliverables: [
      "1.5-year TRC renewable for 3 years",
      "Family sponsorship and medical access",
      "PR application support after 2 years",
    ],
    serviceSlug: "residency",
  },
  {
    goal: "residency",
    destination: "canada",
    title: "Canada Permanent Residency (IRCC and PNP)",
    summary: "End-to-end Express Entry, Toronto/PEI/Saskatchewan PNP, and Atlantic nomination filing.",
    timeline: "12 to 16 months",
    fee: "AED 30,000 (4 instalments)",
    deliverables: [
      "IRCC portal filing by legal team",
      "Provincial nomination submissions",
      "Airport pickup and local accommodation aid",
    ],
    serviceSlug: "residency",
  },
  {
    goal: "residency",
    destination: "uk-australia",
    title: "UK, Australia and New Zealand Long-Stay Visas",
    summary: "Compliant visitor and long-stay documentation prepared for Abu Dhabi consulate review.",
    timeline: "3 to 6 weeks",
    fee: "AED 3,550",
    deliverables: [
      "Bank statement and ties review",
      "Sponsor invitation verification",
      "Escorted VFS appointment assistance",
    ],
    serviceSlug: "residency",
  },

  // BUSINESS
  {
    goal: "business",
    destination: "uae",
    title: "Dubai Mainland and Free Zone Company Setup",
    summary: "100% foreign-owned trade licences with establishment card, corporate banking, and investor visa quotas.",
    timeline: "2 to 4 weeks",
    fee: "Custom quote by licence",
    deliverables: [
      "Commercial, professional, or industrial licence",
      "Corporate bank account opening support",
      "Investor and employee visa processing",
    ],
    serviceSlug: "business-setup",
  },
  {
    goal: "business",
    destination: "europe",
    title: "Portugal Company Formation (Lda / Unipessoal)",
    summary: "Remote or in-person EU incorporation including NIF, bank account, fiscal representative, and residency route.",
    timeline: "6 to 10 weeks",
    fee: "Structured corporate quote",
    deliverables: [
      "NIF number and corporate bank account",
      "Commercial licence and local address",
      "Investor residency and family sponsorship",
    ],
    serviceSlug: "business-setup",
  },
  {
    goal: "business",
    destination: "canada",
    title: "Canada Expansion and Business Visitor Visas",
    summary: "Cross-border advisory connecting your Dubai headquarters with Canadian corporate and legal specialists.",
    timeline: "4 to 8 weeks",
    fee: "Tailored advisory fee",
    deliverables: [
      "Business visitor visa filing via VFS",
      "Partner corporate structure briefing",
      "Long-term founder residency assessment",
    ],
    serviceSlug: "business-setup",
  },
  {
    goal: "business",
    destination: "uk-australia",
    title: "UK and Australia Business Visitor Representation",
    summary: "Priority business travel visas and international meeting documentation for founders and executives.",
    timeline: "3 to 6 weeks",
    fee: "AED 3,550",
    deliverables: [
      "Corporate invitation and itinerary filing",
      "Financial ties compliance dossier",
      "Priority appointment coordination",
    ],
    serviceSlug: "business-setup",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Eligibility assessment",
    duration: "Day 1 to 3",
    summary:
      "We audit your academic history, career background, travel record, or business structure to confirm viable corridors before any fee is committed.",
    clientProvides: ["Passport copy and current visa status", "Updated CV or academic transcripts", "Preferred destination and timeline"],
    advisorDelivers: ["Written pathway comparison", "Milestone instalment fee sheet", "Clear risk and refusal-history check"],
  },
  {
    number: "02",
    title: "Documentation and verification",
    duration: "Week 1 to 3",
    summary:
      "Our Dubai and regional desks reframe your profile, verify translations and attestations, and assemble a consulate-ready dossier.",
    clientProvides: ["Attested certificates and references", "Bank statements or sponsor letters", "Signed advisory agreement"],
    advisorDelivers: ["Compliance audit of every document", "Profile reframing and cover declaration", "Job offer, NIF, or admission coordination"],
  },
  {
    number: "03",
    title: "Filing and representation",
    duration: "Varies by corridor",
    summary:
      "Applications are submitted through official government portals, VFS priority slots, AIMA, or licensed legal partners in Lisbon and Toronto.",
    clientProvides: ["Biometrics attendance when scheduled", "Original passport for stamping", "Timely response to embassy requests"],
    advisorDelivers: ["Portal filing and fee remittance", "Priority slot booking and on-site escort", "Direct tracking with local lawyers"],
  },
  {
    number: "04",
    title: "Approval and relocation",
    duration: "Pre-arrival to Week 4",
    summary:
      "After approval, we coordinate airport pickup, accommodation, SIM and transport cards, bank account opening, and TRC or Emirates ID registration.",
    clientProvides: ["Flight confirmation details", "Local contact preference", "Arrival check-in with advisor"],
    advisorDelivers: ["Airport pickup and housing guidance", "Banking, WPS, or credit card setup", "Ongoing residency renewal calendar"],
  },
];

export const CASE_OUTCOMES: CaseOutcome[] = [
  {
    id: "out-1",
    category: "student",
    categoryLabel: "Student visas",
    corridor: "New Delhi to Dubai",
    clientProfile: "Graduate seeking applied business qualification and UAE work authorization",
    timeline: "10 days (Daytona fast track)",
    outcome: "Approved 2-year employment visa, GBS Dubai offer letter, 40% scholarship, and credit card onboarding.",
    note: "First-month accommodation and airport pickup coordinated directly from Business Bay HQ.",
  },
  {
    id: "out-2",
    category: "refusal",
    categoryLabel: "Refusal reapplication",
    corridor: "Dubai to Schengen (Portugal)",
    clientProfile: "Applicant with two prior short-stay refusals citing weak travel ties",
    timeline: "21 days to approval",
    outcome: "Approved multi-entry Schengen visa on reapplication after documentation rebuild.",
    note: "Rebuilt financial evidence, verified bookings, and drafted a structured cover declaration.",
  },
  {
    id: "out-3",
    category: "work",
    categoryLabel: "Work permits",
    corridor: "Kerala to Tirana, Albania",
    clientProfile: "Hospitality supervisor transitioning from Gulf hotel operations",
    timeline: "26 days",
    outcome: "Issued Albania e-Visa and 5-star resort contract with accommodation and three daily meals.",
    note: "Local Tirana desk handled airport pickup and employer onboarding upon arrival.",
  },
  {
    id: "out-4",
    category: "business",
    categoryLabel: "Business setup",
    corridor: "Mumbai to Lisbon, Portugal",
    clientProfile: "Consulting founder expanding services into the European Union",
    timeline: "8 weeks to entity incorporation",
    outcome: "Issued NIF, Portuguese corporate bank account, and active Lda commercial licence.",
    note: "Structured alongside fiscal representation for subsequent residency filing.",
  },
  {
    id: "out-5",
    category: "work",
    categoryLabel: "Work permits",
    corridor: "Manila to Warsaw, Poland",
    clientProfile: "Warehouse and logistics coordinator relocating under a renewable contract",
    timeline: "5 months",
    outcome: "Approved National Type-D work visa with Schengen travel access and TRC eligibility.",
    note: "Three-stage milestone payment aligned with permit and visa stamping dates.",
  },
  {
    id: "out-6",
    category: "student",
    categoryLabel: "Student visas",
    corridor: "Chennai to Dubai",
    clientProfile: "Accounting candidate pursuing ACCA pathway while building UAE experience",
    timeline: "28 days (Titan package)",
    outcome: "Approved 2-year residency, WPS payroll setup, bank account, and 35% merit scholarship.",
    note: "Ongoing WhatsApp check-ins continued through course registration and job interviews.",
  },
];
