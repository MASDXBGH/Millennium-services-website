import type { ServicePillar } from "@/data/programs";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  keywords: string[];
  canonicalPath: string;
}

export const HOME_SEO: PageSeoMeta = {
  title: "Immigration Consultants in Dubai | Millennium Advisory Services",
  description:
    "Trusted immigration consultants in Dubai since 2011. UAE Golden Visa, GBS Dubai study packages, European work permits, Canada PR, and Dubai company formation.",
  keywords: [
    "immigration consultants in Dubai",
    "visa consultants Business Bay Dubai",
    "UAE Golden Visa Dubai",
    "study in Dubai GBS Dubai",
    "Dubai company formation",
    "European work permit from Dubai",
    "Portugal work permit Dubai",
    "Poland work permit Dubai",
    "Canada PR consultants Dubai",
    "Millennium Advisory Services Dubai",
  ],
  canonicalPath: "/",
};

export const CONTACT_SEO: PageSeoMeta = {
  title: "Dubai Office & Global Desks | Immigration Consultants Business Bay",
  description:
    "Visit Millennium Advisory Services at Hilal Bin Taraf Building, Sheikh Zayed Road, Dubai (Mon to Sat, 10 AM to 7 PM) or contact our New Delhi, Lisbon, Toronto, and Tirana desks.",
  keywords: [
    "Millennium Advisory Services Dubai address",
    "immigration office Sheikh Zayed Road Dubai",
    "visa consultants Hilal Bin Taraf Building",
    "immigration consultants Business Bay Dubai",
    "Millennium Advisory New Delhi Lisbon Toronto Tirana",
  ],
  canonicalPath: "/contact",
};

export const SERVICE_SEO: Record<ServicePillar["slug"], PageSeoMeta> = {
  education: {
    title: "Study in Dubai & UAE Student Visas | Alpha, Titan & Daytona",
    description:
      "Accredited Dubai admissions with GBS Dubai and ICCA Dubai. Compare Alpha (AED 7,000), Titan (AED 10,000), and Daytona (AED 15,000) UAE study and visa packages.",
    keywords: [
      "study in Dubai student visa",
      "GBS Dubai admission consultants",
      "UAE student visa packages Dubai",
      "Alpha Titan Daytona package Dubai",
      "ICCA Dubai culinary admissions",
      "Dubai study and work visa",
    ],
    canonicalPath: "/services/education",
  },
  "work-permits": {
    title: "European Work Permits from Dubai | Portugal, Poland & Albania",
    description:
      "Apply for employer-backed Portugal, Poland Type-D Schengen, and Albania 5-star hospitality work permits from Dubai with transparent milestone instalments.",
    keywords: [
      "Europe work permit from Dubai",
      "Portugal work permit consultants Dubai",
      "Poland Type-D work visa Dubai",
      "Albania hospitality work permit Dubai",
      "Schengen work permit agency UAE",
    ],
    canonicalPath: "/services/work-permits",
  },
  residency: {
    title: "UAE Golden Visa, Portugal Residency & Canada PR Consultants Dubai",
    description:
      "Structured residency filings from Dubai: UAE 10-year Golden Visa, Portugal TRC to PR, Canada Permanent Residency (IRCC & PNP), and Schengen/UK/US visit visas.",
    keywords: [
      "UAE Golden Visa consultants Dubai",
      "10 year Golden Visa UAE",
      "Portugal residency from Dubai",
      "Canada PR consultants in Dubai",
      "Schengen visit visa Dubai VFS",
      "visa refusal reapplication Dubai",
    ],
    canonicalPath: "/services/residency",
  },
  "business-setup": {
    title: "Dubai Company Formation & Portugal Business Setup | 100% Ownership",
    description:
      "Launch a 100% foreign-owned Dubai Mainland, UAE Free Zone, or Portugal Lda company with trade licensing, corporate banking, and investor residency visas.",
    keywords: [
      "Dubai company formation consultants",
      "UAE mainland and free zone setup",
      "business setup Business Bay Dubai",
      "Portugal company formation Lda NIF",
      "Dubai investor visa company setup",
    ],
    canonicalPath: "/services/business-setup",
  },
};

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Where is Millennium Advisory Services located in Dubai and what are your office hours?",
    answer:
      "Our headquarters is at Office 205, Hilal Bin Taraf Building, Sheikh Zayed Road (Al Wasl / Business Bay area), Dubai, U.A.E. We are open Monday to Saturday from 10:00 AM to 7:00 PM GST, and also operate desks in New Delhi, Lisbon, Toronto, and Tirana.",
  },
  {
    question: "What is the difference between the Alpha, Titan, and Daytona UAE study packages?",
    answer:
      "Alpha (AED 7,000, 30-day processing) covers university admission, up to 25% scholarship support, and a 1-year student visa. Titan (AED 10,000) upgrades to a sponsored 2-year employment visa, WPS salary setup, UAE bank account support, job placement assistance, and up to 35% scholarship. Daytona (AED 15,000) adds 10-day fast-track processing, a complimentary air ticket, 1-month accommodation, up to 50% scholarship, and UAE Credit Card assistance.",
  },
  {
    question: "Who is eligible to apply for the UAE 10-year Golden Visa in Dubai?",
    answer:
      "Eligibility covers qualifying UAE property investors, entrepreneurs, senior executives, and specialized professionals who meet current Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) or GDRFA Dubai criteria. Our advisors audit your documentation before submission.",
  },
  {
    question: "How do milestone fee instalments work for Portugal, Poland, and Albania work permits?",
    answer:
      "Every European work permit program begins with a free eligibility assessment and document review. Program fees are split across verified milestones such as agreement sign-up, job offer letter, work permit issuance, and visa appointment or stamping, with all figures listed in writing beforehand.",
  },
  {
    question: "Can foreign founders register a 100% foreign-owned company in Dubai Mainland or a Free Zone?",
    answer:
      "Yes. Most commercial, professional, and consultancy activities in Dubai Mainland and UAE Free Zones allow 100% foreign ownership. We handle trade name reservation, initial approvals, licensing, establishment cards, corporate banking introductions, and investor or employee visa quotas.",
  },
  {
    question: "Can Millennium Advisory assist after a prior Schengen, UK, or Canada visa refusal?",
    answer:
      "Yes. Our team reviews the refusal notice, identifies gaps in financial proof, travel history, or home-country ties, and rebuilds the complete submission package with a structured cover declaration. Final visa decisions always rest with the respective embassy or immigration authority.",
  },
];

export const SERVICE_FAQS: Record<ServicePillar["slug"], FaqItem[]> = {
  education: [
    {
      question: "Which Dubai institutions does Millennium Advisory work with for student admissions?",
      answer:
        "We coordinate direct admissions with accredited Dubai institutions including GBS Dubai (Global Applied Knowledge) for business, IT, cyber security, AI, healthcare, construction, and ACCA programs, as well as ICCA Dubai for professional culinary pathways.",
    },
    {
      question: "How fast can a UAE study and residency package be processed?",
      answer:
        "Alpha and Titan packages typically process in 30 days. Our flagship Daytona package offers 10-day fast-track processing along with airport pickup, complimentary flight, and first-month accommodation.",
    },
    {
      question: "Do Titan and Daytona students receive work authorization in the UAE?",
      answer:
        "Yes. Both Titan and Daytona include a 2-year UAE employment visa sponsored by Millennium Advisory along with a No Objection Certificate (NOC), WPS salary setup, and interview preparation support.",
    },
  ],
  "work-permits": [
    {
      question: "What salary ranges are offered under Portugal and Poland work permit contracts?",
      answer:
        "Indicative salaries in our active employer contracts range from €1,000 to €1,800 per month for Portugal 1-year roles, €2,000 to €3,000 per month for Portugal 2-year contracts, and €1,200 to €2,000 per month for Poland Type-D roles, depending on experience and qualifications.",
    },
    {
      question: "Does the Albania 5-star hospitality work permit include accommodation?",
      answer:
        "Yes. Placements in 5-star hotels, resorts, and restaurants in Albania include accommodation and three meals per day at work, with 3 to 4 week e-Visa processing and airport pickup arranged by our Tirana desk.",
    },
    {
      question: "Are local lawyers involved in European work permit filings?",
      answer:
        "Yes. Our Lisbon and Tirana desks coordinate with local legal and fiscal representatives for work permits, AIMA appointments, biometrics, and Temporary Residence Card (TRC) filings.",
    },
  ],
  residency: [
    {
      question: "How long does the Canada Permanent Residency process take through IRCC and PNP?",
      answer:
        "Typical processing ranges from 12 to 16 months depending on CRS score, provincial nomination stream (including Ontario, Prince Edward Island, Saskatchewan, or Atlantic streams), and IRCC draw timelines. Filings are handled with our local Canadian legal partner.",
    },
    {
      question: "What is included in the Portugal Residency Program?",
      answer:
        "The AED 65,000 program (split across 5 instalments, or AED 58,500 one-time) covers NIF tax registration, Portuguese bank account opening, local fiscal representation, 1-year address proof, family sponsorship eligibility, and lawyer-assisted PR filing after 2 years of stay.",
    },
    {
      question: "Do you assist with Abu Dhabi VFS appointments for Schengen, UK, US, and Australia visit visas?",
      answer:
        "Yes. We prepare verified itineraries, hotel and flight reservations, sponsor invitations, and bank statement reviews, reserve VFS slots, and provide on-site staff assistance outside the appointment center.",
    },
  ],
  "business-setup": [
    {
      question: "How long does Dubai Mainland or Free Zone company formation take?",
      answer:
        "Most UAE company formations are completed within 2 to 4 weeks depending on business activity, external approvals, and visa quota requirements.",
    },
    {
      question: "Can I incorporate a Portuguese Lda or Unipessoal company remotely from Dubai?",
      answer:
        "Yes. Our Dubai HQ and Lisbon desk coordinate remote or in-person Portuguese NIF tax registration, corporate bank account opening, fiscal representation, and commercial incorporation.",
    },
    {
      question: "Does company formation include corporate bank account and investor visa support?",
      answer:
        "Yes. Both our UAE and Portugal corporate setup packages include establishment cards or tax registration, corporate banking documentation support, and investor or employee residency visa coordination.",
    },
  ],
};

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
