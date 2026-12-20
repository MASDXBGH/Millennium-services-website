export type Locale = "en" | "hi" | "ml" | "ta" | "fil";

export interface LocaleOption {
  code: Locale;
  label: string;
  nativeLabel: string;
}

export const LOCALES: LocaleOption[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "ml", label: "Malayalam", nativeLabel: "മലയാളം" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்" },
  { code: "fil", label: "Filipino", nativeLabel: "Filipino" },
];

export interface Dictionary {
  nav: {
    education: string;
    workPermits: string;
    residency: string;
    businessSetup: string;
    offices: string;
    bookConsultation: string;
  };
  officeBar: {
    open: string;
    closed: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    trustLine: string;
    primaryCta: string;
    secondaryCta: string;
    cred1Label: string;
    cred1Value: string;
    cred2Label: string;
    cred2Value: string;
  };
  finder: {
    title: string;
    step1: string;
    step2: string;
    step3: string;
    goals: {
      study: string;
      work: string;
      residency: string;
      business: string;
    };
    destinations: {
      uae: string;
      europe: string;
      canada: string;
      "uk-australia": string;
    };
    timelineLabel: string;
    feeLabel: string;
    whatsappCta: string;
    bookCta: string;
  };
  sections: {
    servicesTitle: string;
    servicesLead: string;
    packagesTitle: string;
    packagesLead: string;
    mapTitle: string;
    mapLead: string;
    processTitle: string;
    processLead: string;
    leadershipTitle: string;
    leadershipLead: string;
    outcomesTitle: string;
    outcomesLead: string;
  };
  modal: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    goalLabel: string;
    destinationLabel: string;
    notesLabel: string;
    submit: string;
    submitting: string;
    whatsappDirect: string;
    successTitle: string;
    successBody: string;
    close: string;
  };
  footer: {
    summary: string;
    servicesHeading: string;
    officesHeading: string;
    contactHeading: string;
    rights: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    nav: {
      education: "Education",
      workPermits: "Work permits",
      residency: "Residency",
      businessSetup: "Business setup",
      offices: "Offices",
      bookConsultation: "Book consultation",
    },
    officeBar: { open: "Open", closed: "Closed" },
    hero: {
      headline: "Immigration, study, and business advisory in Dubai",
      subtitle:
        "Accredited UAE study packages, European work permits, 10-year Golden Visa filings, Canada PR, and Dubai company formation managed from Sheikh Zayed Road across five global offices.",
      trustLine: "Operating in Dubai since 2011 · 1,000+ Placements · Hilal Bin Taraf Building, Business Bay",
      primaryCta: "Book consultation",
      secondaryCta: "Find your pathway",
      cred1Label: "UAE Golden Visa",
      cred1Value: "10-year residency advisory",
      cred2Label: "Five global offices",
      cred2Value: "Dubai, New Delhi, Lisbon, Toronto, Tirana",
    },
    finder: {
      title: "Find your pathway",
      step1: "Select your goal",
      step2: "Choose destination",
      step3: "Recommended route",
      goals: {
        study: "Study",
        work: "Work",
        residency: "Residency",
        business: "Business setup",
      },
      destinations: {
        uae: "UAE",
        europe: "Europe",
        canada: "Canada",
        "uk-australia": "UK and Australia",
      },
      timelineLabel: "Estimated timeline",
      feeLabel: "Program fee",
      whatsappCta: "Chat on WhatsApp",
      bookCta: "Book this route",
    },
    sections: {
      servicesTitle: "Dubai immigration, education, and corporate services",
      servicesLead:
        "Four core advisory pillars with documented milestone fee schedules for students, skilled professionals, residents, and business founders.",
      packagesTitle: "UAE study and career visa packages",
      packagesLead:
        "Compare Alpha, Titan, and Daytona options with GBS Dubai admissions, sponsored UAE residency visas, and arrival support.",
      mapTitle: "Five global offices led from Dubai HQ",
      mapLead:
        "Select Dubai, New Delhi, Lisbon, Toronto, or Tirana to view local office addresses, filing timelines, and active visa pathways.",
      processTitle: "Four stages from eligibility review to relocation",
      processLead:
        "Every visa, admission, and company formation file follows documented compliance checkpoints with clear milestone tracking.",
      leadershipTitle: "Leadership and Business Bay Dubai headquarters",
      leadershipLead:
        "Direct partner oversight from our Sheikh Zayed Road office backed by local legal and filing desks in India, Europe, and Canada.",
      outcomesTitle: "Verified client visa and relocation outcomes",
      outcomesLead:
        "Representative UAE student visas, European work permits, refusal reapplications, and Dubai or Portugal company setups completed by our team.",
    },
    modal: {
      title: "Book a consultation",
      subtitle: "Share your details and our Business Bay advisors will respond with an eligibility summary.",
      nameLabel: "Full name",
      emailLabel: "Email address",
      phoneLabel: "Phone or WhatsApp number",
      goalLabel: "Primary goal",
      destinationLabel: "Preferred destination",
      notesLabel: "Background or questions",
      submit: "Request assessment",
      submitting: "Submitting...",
      whatsappDirect: "Send via WhatsApp instead",
      successTitle: "Assessment request received",
      successBody: "Reference recorded. An advisor from our Dubai HQ will contact you within one business day.",
      close: "Close",
    },
    footer: {
      summary:
        "Dubai immigration consultants and corporate advisors operating since 2011 from Sheikh Zayed Road across five global offices.",
      servicesHeading: "Services",
      officesHeading: "Global offices",
      contactHeading: "Headquarters",
      rights: "Millennium Advisory Services. All rights reserved.",
    },
  },
  hi: {
    nav: {
      education: "शिक्षा",
      workPermits: "वर्क परमिट",
      residency: "रेजीडेंसी",
      businessSetup: "बिजनेस सेटअप",
      offices: "कार्यालय",
      bookConsultation: "परामर्श बुक करें",
    },
    officeBar: { open: "खुला", closed: "बंद" },
    hero: {
      headline: "कानूनी सटीकता के साथ वैश्विक गतिशीलता",
      subtitle:
        "दुबई से पांच वैश्विक कार्यालयों के माध्यम से शिक्षा प्रवेश, यूरोपीय वर्क परमिट, दीर्घकालिक रेजीडेंसी और कंपनी गठन।",
      trustLine: "2011 से कार्यरत · 1,000+ प्लेसमेंट · शेख जायद रोड, दुबई",
      primaryCta: "परामर्श बुक करें",
      secondaryCta: "अपना मार्ग चुनें",
      cred1Label: "यूएई गोल्डन वीजा",
      cred1Value: "10-वर्षीय रेजीडेंसी सलाह",
      cred2Label: "पांच वैश्विक कार्यालय",
      cred2Value: "दुबई, नई दिल्ली, लिस्बन, टोरंटो, तिराना",
    },
    finder: {
      title: "अपना मार्ग चुनें",
      step1: "अपना लक्ष्य चुनें",
      step2: "गंतव्य चुनें",
      step3: "अनुशंसित मार्ग",
      goals: {
        study: "पढ़ाई",
        work: "कार्य",
        residency: "रेजीडेंसी",
        business: "बिजनेस सेटअप",
      },
      destinations: {
        uae: "यूएई",
        europe: "यूरोप",
        canada: "कनाडा",
        "uk-australia": "यूके और ऑस्ट्रेलिया",
      },
      timelineLabel: "अनुमानित समय",
      feeLabel: "प्रोग्राम शुल्क",
      whatsappCta: "व्हाट्सएप पर बात करें",
      bookCta: "इस मार्ग को बुक करें",
    },
    sections: {
      servicesTitle: "चार मुख्य सलाहकार सेवाएं",
      servicesLead: "स्पष्ट शुल्क संरचना के साथ इमिग्रेशन, शिक्षा और कंपनी गठन कार्यक्रम।",
      packagesTitle: "यूएई अध्ययन और करियर पैकेज",
      packagesLead: "GBS दुबई प्रवेश, वीजा और आगमन सहायता के साथ Alpha, Titan और Daytona की तुलना करें।",
      mapTitle: "प्रमुख कॉरिडोर से जुड़े पांच कार्यालय",
      mapLead: "सक्रिय वीजा मार्ग और स्थानीय कार्यालय विवरण देखने के लिए किसी भी शहर को चुनें।",
      processTitle: "मूल्यांकन से आगमन तक चार चरण",
      processLead: "हर आवेदन स्पष्ट और पारदर्शी चरणों के माध्यम से आगे बढ़ता है।",
      leadershipTitle: "नेतृत्व और बिजनेस बे मुख्यालय",
      leadershipLead: "हमारे शेख जायद रोड मुख्यालय से सीधा मार्गदर्शन।",
      outcomesTitle: "सत्यापित ग्राहक परिणाम",
      outcomesLead: "हमारी टीम द्वारा पूरे किए गए प्रमुख छात्र, कार्य और व्यापार मामले।",
    },
    modal: {
      title: "परामर्श बुक करें",
      subtitle: "अपना विवरण साझा करें और हमारे दुबई सलाहकार आपसे संपर्क करेंगे।",
      nameLabel: "पूरा नाम",
      emailLabel: "ईमेल पता",
      phoneLabel: "फोन या व्हाट्सएप नंबर",
      goalLabel: "मुख्य लक्ष्य",
      destinationLabel: "पसंदीदा गंतव्य",
      notesLabel: "अतिरिक्त जानकारी",
      submit: "मूल्यांकन अनुरोध भेजें",
      submitting: "भेजा जा रहा है...",
      whatsappDirect: "व्हाट्सएप के माध्यम से भेजें",
      successTitle: "अनुरोध प्राप्त हुआ",
      successBody: "हमारा दुबई सलाहकार एक कार्य दिवस के भीतर संपर्क करेगा।",
      close: "बंद करें",
    },
    footer: {
      summary: "2011 से दुबई में संचालित इमिग्रेशन, शिक्षा और कंपनी गठन सलाहकार।",
      servicesHeading: "सेवाएं",
      officesHeading: "वैश्विक कार्यालय",
      contactHeading: "मुख्यालय",
      rights: "Millennium Advisory Services. सर्वाधिकार सुरक्षित।",
    },
  },
  ml: {
    nav: {
      education: "വിദ്യാഭ്യാസം",
      workPermits: "വർക്ക് പെർമിറ്റ്",
      residency: "റെസിഡൻസി",
      businessSetup: "ബിസിനസ് സെറ്റപ്പ്",
      offices: "ഓഫീസുകൾ",
      bookConsultation: "കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യുക",
    },
    officeBar: { open: "തുറന്നു", closed: "അടച്ചു" },
    hero: {
      headline: "നിയമപരമായ കൃത്യതയോടെ ആഗോള യാത്ര",
      subtitle:
        "ദുബായിൽ നിന്നും അഞ്ച് ആഗോള ഓഫീസുകളിലൂടെ വിദ്യാഭ്യാസ പ്രവേശനം, യൂറോപ്യൻ വർക്ക് പെർമിറ്റുകൾ, റെസിഡൻസി, കമ്പനി രൂപീകരണം.",
      trustLine: "2011 മുതൽ · 1,000+ പ്ലേസ്മെന്റുകൾ · ഷെയ്ഖ് സായിദ് റോഡ്, ദുബായ്",
      primaryCta: "കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യുക",
      secondaryCta: "മാർഗം കണ്ടെത്തുക",
      cred1Label: "യുഎഇ ഗോൾഡൻ വിസ",
      cred1Value: "10 വർഷത്തെ റെസിഡൻസി സേവനം",
      cred2Label: "അഞ്ച് ആഗോള ഓഫീസുകൾ",
      cred2Value: "ദുബായ്, ന്യൂഡൽഹി, ലിസ്ബൺ, ടൊറന്റോ, ടിറാന",
    },
    finder: {
      title: "നിങ്ങളുടെ മാർഗം കണ്ടെത്തുക",
      step1: "ലക്ഷ്യം തിരഞ്ഞെടുക്കുക",
      step2: "രാജ്യം തിരഞ്ഞെടുക്കുക",
      step3: "ശുപാർശ ചെയ്യുന്ന മാർഗം",
      goals: {
        study: "പഠനം",
        work: "ജോലി",
        residency: "റെസിഡൻസി",
        business: "ബിസിനസ് സെറ്റപ്പ്",
      },
      destinations: {
        uae: "യുഎഇ",
        europe: "യൂറോപ്പ്",
        canada: "കാനഡ",
        "uk-australia": "യുകെ & ഓസ്ട്രേലിയ",
      },
      timelineLabel: "സമയപരിധി",
      feeLabel: "ഫീസ്",
      whatsappCta: "വാട്ട്‌സ്ആപ്പിൽ ബന്ധപ്പെടുക",
      bookCta: "ഈ മാർഗം ബുക്ക് ചെയ്യുക",
    },
    sections: {
      servicesTitle: "നാല് പ്രധാന സേവന മേഖലകൾ",
      servicesLead: "വ്യക്തമായ ഘട്ടങ്ങളിലൂടെയുള്ള വിസ, വിദ്യാഭ്യാസം, കമ്പനി രൂപീകരണ സേവനങ്ങൾ.",
      packagesTitle: "യുഎഇ പഠന-കരിയർ പാക്കേജുകൾ",
      packagesLead: "GBS ദുബായ് പ്രവേശനവും വിസ പിന്തുണയും ഉൾപ്പെടുന്ന Alpha, Titan, Daytona പാക്കേജുകൾ താരതമ്യം ചെയ്യുക.",
      mapTitle: "അഞ്ച് ഓഫീസുകൾ, ആഗോള കോറിഡോറുകൾ",
      mapLead: "വിസ മാർഗങ്ങളും സമയപരിധിയും കാണാൻ ഏതെങ്കിലും നഗരം തിരഞ്ഞെടുക്കുക.",
      processTitle: "നാല് ഘട്ടങ്ങളിലുള്ള പ്രക്രിയ",
      processLead: "ആദ്യ വിലയിരുത്തൽ മുതൽ വിമാനത്താവള സ്വീകരണം വരെ വ്യക്തമായ മാർഗനിർദേശം.",
      leadershipTitle: "നേതൃത്വവും ബിസിനസ് ബേ ആസ്ഥാനവും",
      leadershipLead: "ഷെയ്ഖ് സായിദ് റോഡ് ആസ്ഥാനത്ത് നിന്നുള്ള നേരിട്ടുള്ള മേൽനോട്ടം.",
      outcomesTitle: "വിജയകരമായ ക്ലയന്റ് ഫലങ്ങൾ",
      outcomesLead: "ഞങ്ങളുടെ ടീം പൂർത്തിയാക്കിയ പ്രധാന വിസ, വർക്ക് പെർമിറ്റ്, ബിസിനസ് കേസ് ഫലങ്ങൾ.",
    },
    modal: {
      title: "കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യുക",
      subtitle: "വിശദാംശങ്ങൾ നൽകുക, ഞങ്ങളുടെ ദുബായ് ടീം ഉടൻ ബന്ധപ്പെടും.",
      nameLabel: "പൂർണ്ണ നാമം",
      emailLabel: "ഇമെയിൽ വിലാസം",
      phoneLabel: "ഫോൺ / വാട്ട്‌സ്ആപ്പ് നമ്പർ",
      goalLabel: "ലക്ഷ്യം",
      destinationLabel: "രാജ്യം",
      notesLabel: "കൂടുതൽ വിവരങ്ങൾ",
      submit: "അപേക്ഷ അയക്കുക",
      submitting: "അയക്കുന്നു...",
      whatsappDirect: "വാട്ട്‌സ്ആപ്പിൽ അയക്കുക",
      successTitle: "അപേക്ഷ ലഭിച്ചു",
      successBody: "ഒരു പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ ഞങ്ങളുടെ ഉപദേഷ്ടാവ് ബന്ധപ്പെടും.",
      close: "അടയ്ക്കുക",
    },
    footer: {
      summary: "2011 മുതൽ ദുബായിൽ പ്രവർത്തിക്കുന്ന ഇമിഗ്രേഷൻ, വിദ്യാഭ്യാസ, ബിസിനസ് ഉപദേശക സ്ഥാപനം.",
      servicesHeading: "സേവനങ്ങൾ",
      officesHeading: "ഓഫീസുകൾ",
      contactHeading: "ആസ്ഥാനം",
      rights: "Millennium Advisory Services. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.",
    },
  },
  ta: {
    nav: {
      education: "கல்வி",
      workPermits: "பணி அனுமதி",
      residency: "வசிப்பிடம்",
      businessSetup: "வணிக அமைப்பு",
      offices: "அலுவலகங்கள்",
      bookConsultation: "ஆலோசனை பதிவு",
    },
    officeBar: { open: "திறந்துள்ளது", closed: "மூடப்பட்டுள்ளது" },
    hero: {
      headline: "சட்டத் துல்லியத்துடன் உலகளாவிய பயணம்",
      subtitle:
        "துபாயில் உள்ள ஐந்து உலகளாவிய அலுவலகங்கள் மூலம் கல்விச் சேர்க்கை, ஐரோப்பிய பணி அனுமதிகள், நிரந்தர வசிப்பிடம் மற்றும் நிறுவனப் பதிவு.",
      trustLine: "2011 முதல் · 1,000+ வேலைவாய்ப்புகள் · ஷேக் சையத் சாலை, துபாய்",
      primaryCta: "ஆலோசனை பதிவு",
      secondaryCta: "வழியைக் கண்டறியவும்",
      cred1Label: "யுஏஇ கோல்டன் விசா",
      cred1Value: "10 ஆண்டு வசிப்பிட ஆலோசனை",
      cred2Label: "ஐந்து உலகளாவிய அலுவலகங்கள்",
      cred2Value: "துபாய், புதுடெல்லி, லிஸ்பன், டொராண்டோ, டிரானா",
    },
    finder: {
      title: "உங்கள் வழியைக் கண்டறியவும்",
      step1: "இலக்கைத் தேர்ந்தெடுக்கவும்",
      step2: "நாட்டைத் தேர்ந்தெடுக்கவும்",
      step3: "பரிந்துரைக்கப்பட்ட வழி",
      goals: {
        study: "கல்வி",
        work: "பணி",
        residency: "வசிப்பிடம்",
        business: "வணிக அமைப்பு",
      },
      destinations: {
        uae: "யுஏஇ",
        europe: "ஐரோப்பா",
        canada: "கனடா",
        "uk-australia": "யுகே & ஆஸ்திரேலியா",
      },
      timelineLabel: "கால அளவு",
      feeLabel: "கட்டணம்",
      whatsappCta: "வாட்ஸ்அப்பில் தொடர்பு",
      bookCta: "இந்த வழியைப் பதிவு செய்",
    },
    sections: {
      servicesTitle: "நான்கு முக்கிய ஆலோசனை சேவைகள்",
      servicesLead: "தெளிவான கட்டண அட்டவணையுடன் குடியேற்றம், கல்வி மற்றும் நிறுவனப் பதிவு சேவைகள்.",
      packagesTitle: "யுஏஇ கல்வி மற்றும் தொழில் தொகுப்புகள்",
      packagesLead: "GBS துபாய் சேர்க்கை மற்றும் விசா ஆதரவுடன் Alpha, Titan, Daytona தொகுப்புகளை ஒப்பிடவும்.",
      mapTitle: "ஐந்து அலுவலகங்கள், உலகளாவிய இணைப்பு",
      mapLead: "விசா வழிகள் மற்றும் அலுவலக விவரங்களைக் காண நகரத்தைத் தேர்ந்தெடுக்கவும்.",
      processTitle: "மதிப்பீடு முதல் வருகை வரை நான்கு நிலைகள்",
      processLead: "ஒவ்வொரு விண்ணப்பமும் வெளிப்படையான நிலைகளில் நகர்கிறது.",
      leadershipTitle: "தலைமை மற்றும் பிசினஸ் பே தலைமையகம்",
      leadershipLead: "எமது துபாய் தலைமையகத்திலிருந்து நேரடி வழிகாட்டல்.",
      outcomesTitle: "சரிபார்க்கப்பட்ட வாடிக்கையாளர் முடிவுகள்",
      outcomesLead: "எங்கள் குழு நிறைவு செய்த மாணவர், பணி மற்றும் வணிக விண்ணப்பங்கள்.",
    },
    modal: {
      title: "ஆலோசனை பதிவு செய்க",
      subtitle: "உங்கள் விவரங்களைப் பகிருங்கள்; எங்கள் துபாய் ஆலோசகர்கள் தொடர்பு கொள்வர்.",
      nameLabel: "முழு பெயர்",
      emailLabel: "மின்னஞ்சல் முகவரி",
      phoneLabel: "தொலைபேசி / வாட்ஸ்அப் எண்",
      goalLabel: "முக்கிய இலக்கு",
      destinationLabel: "நாடு",
      notesLabel: "கூடுதல் விவரங்கள்",
      submit: "மதிப்பீடு கோரவும்",
      submitting: "அனுப்பப்படுகிறது...",
      whatsappDirect: "வாட்ஸ்அப்பில் அனுப்பவும்",
      successTitle: "கோரிக்கை பெறப்பட்டது",
      successBody: "ஒரு வேலை நாளுக்குள் எங்கள் ஆலோசகர் தொடர்பு கொள்வார்.",
      close: "மூடுக",
    },
    footer: {
      summary: "2011 முதல் துபாயில் செயல்படும் குடியேற்றம், கல்வி மற்றும் வணிக ஆலோசனை நிறுவனம்.",
      servicesHeading: "சேவைகள்",
      officesHeading: "அலுவலகங்கள்",
      contactHeading: "தலைமையகம்",
      rights: "Millennium Advisory Services. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    },
  },
  fil: {
    nav: {
      education: "Edukasyon",
      workPermits: "Work permits",
      residency: "Residency",
      businessSetup: "Business setup",
      offices: "Mga opisina",
      bookConsultation: "Mag-book ng konsultasyon",
    },
    officeBar: { open: "Bukas", closed: "Sarado" },
    hero: {
      headline: "Global mobility na nakabatay sa malinaw na proseso",
      subtitle:
        "Admissions sa pag-aaral, European work permits, residency, at pagtatayo ng kumpanya mula sa Dubai at limang pandaigdigang opisina.",
      trustLine: "Nag-ooperate mula 2011 · 1,000+ Placements · Sheikh Zayed Road, Dubai",
      primaryCta: "Mag-book ng konsultasyon",
      secondaryCta: "Hanapin ang pathway",
      cred1Label: "UAE Golden Visa",
      cred1Value: "10-taong residency advisory",
      cred2Label: "Limang global office",
      cred2Value: "Dubai, New Delhi, Lisbon, Toronto, Tirana",
    },
    finder: {
      title: "Hanapin ang iyong pathway",
      step1: "Piliin ang layunin",
      step2: "Piliin ang destinasyon",
      step3: "Inirerekomendang ruta",
      goals: {
        study: "Mag-aral",
        work: "Magtrabaho",
        residency: "Residency",
        business: "Business setup",
      },
      destinations: {
        uae: "UAE",
        europe: "Europe",
        canada: "Canada",
        "uk-australia": "UK at Australia",
      },
      timelineLabel: "Tinatayang tagal",
      feeLabel: "Bayad sa programa",
      whatsappCta: "Mag-message sa WhatsApp",
      bookCta: "I-book ang rutang ito",
    },
    sections: {
      servicesTitle: "Apat na pangunahing serbisyo",
      servicesLead: "Malinaw na milestone fee schedules para sa visa, pag-aaral, at pagtatayo ng negosyo.",
      packagesTitle: "Mga UAE study at career package",
      packagesLead: "Ihambing ang Alpha, Titan, at Daytona na may GBS Dubai admission at arrival support.",
      mapTitle: "Limang opisina sa mga pangunahing koridor",
      mapLead: "Pumili ng lungsod upang makita ang mga visa pathway at lokal na iskedyul.",
      processTitle: "Apat na hakbang mula assessment hanggang pagdating",
      processLead: "Malinaw ang bawat yugto ng iyong aplikasyon mula simula hanggang paglipat.",
      leadershipTitle: "Pamunuan at Business Bay headquarters",
      leadershipLead: "Direktang gabay mula sa aming tanggapan sa Sheikh Zayed Road.",
      outcomesTitle: "Mga beripikadong resulta ng kliyente",
      outcomesLead: "Mga matagumpay na student visa, work permit, reapplication, at business setup.",
    },
    modal: {
      title: "Mag-book ng konsultasyon",
      subtitle: "Ibahagi ang iyong detalye at babalikan ka ng aming Dubai advisor.",
      nameLabel: "Buong pangalan",
      emailLabel: "Email address",
      phoneLabel: "Numero sa telepono o WhatsApp",
      goalLabel: "Pangunahing layunin",
      destinationLabel: "Destinasyon",
      notesLabel: "Karagdagang tanong o detalye",
      submit: "Humiling ng assessment",
      submitting: "Ipinapadala...",
      whatsappDirect: "Ipadala sa WhatsApp",
      successTitle: "Natanggap ang kahilingan",
      successBody: "Makikipag-ugnayan ang aming Dubai advisor sa loob ng isang araw ng trabaho.",
      close: "Isara",
    },
    footer: {
      summary: "Advisory sa immigration, edukasyon, work permits, at business setup mula 2011.",
      servicesHeading: "Mga serbisyo",
      officesHeading: "Mga opisina",
      contactHeading: "Headquarters",
      rights: "Millennium Advisory Services. Nakalaan ang lahat ng karapatan.",
    },
  },
};
