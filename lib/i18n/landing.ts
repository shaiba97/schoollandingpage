// Bilingual copy for the landing page. Every visible string lives here so
// the client component stays layout-only: `t` decides text, `dir` decides
// orientation, and nothing depends on translating inside JSX.

export type LandingLocale = "en" | "ar";

const en = {
  brandName: "Madar",
  tagline: "Multi-tenant School ERP",
  nav: [
    { label: "Features", href: "#hero" },
    { label: "Portals", href: "#portals" },
    { label: "Pricing", href: "#pricing" },
    { label: "Why Us", href: "#why" },
    { label: "Contact", href: "#contact" },
  ],
  langToggleLabel: "العربية",
  langToggleAria: "Switch to Arabic",
  requestDemo: "Request Demo",
  subscribeCta: "Start free trial",
  hero: {
    badge: "Bilingual, built for Sudan, Egypt & the GCC",
    titleStart: "The Next-Generation Multi-Tenant ERP Suite for",
    titleHighlight: "Modern Schools",
    sub: "Centralized tenant governance, Gulf-region compliance, real-time examination center wizards, automated financial ledgers, and role-gated access for every stakeholder.",
    primaryCta: "View Pricing Plans",
    secondaryCta: "Explore the Portals",
    mockUrl: "admin.madar.example / dashboard",
    metrics: [
      { label: "Collections", value: "SAR 406k", delta: "+12.4% MoM" },
      { label: "Active exams", value: "42", delta: "8 grading now" },
      { label: "Teaching staff", value: "98", delta: "96% present" },
    ],
    caption: "Admin Dashboard & Examination Results Matrix preview",
    stats: [
      { label: "Schools onboarded", value: "500+" },
      { label: "Regions served", value: "Sudan · Egypt · GCC" },
      { label: "Role-gated portals", value: "7" },
    ],
  },
  portals: {
    eyebrow: "What's included",
    title: "One platform. Every portal your school needs.",
    description:
      "A complete ecosystem of role-gated portals and administrative tools, unified under multi-tenant isolation.",
    cards: [
      {
        name: "Administrative Workspace",
        description:
          "Where school leadership governs daily operations, staff, and subscription settings.",
      },
      {
        name: "Academic & Examination Affairs",
        description:
          "Everything a school needs to plan classes and run examinations end to end.",
      },
      {
        name: "Financial & Fee Management",
        description:
          "A transparent home for tuition, payments, and operational finance.",
      },
      {
        name: "Teacher & Faculty Portal",
        description:
          "A dedicated workspace for teachers to manage classes and day-to-day duties.",
      },
      {
        name: "Student & Parent Workspace",
        description:
          "A family workspace to follow academic progress and school life.",
      },
      {
        name: "Transport & Fleet Management",
        description:
          "Coordination of routes, vehicles, and student transportation, day to day.",
      },
      {
        name: "Receptionist & Front Desk",
        description:
          "The front-office home for visitors, gate passes, and admissions inquiries.",
      },
    ],
  },
  pricing: {
    eyebrow: "Transparent pricing",
    title: "Flat yearly plans. No hidden fees.",
    description:
      "Every tier shows the flat yearly commitment plus the system-calculated monthly equivalent — full transparency, always.",
    yearly: "Yearly",
    monthly: "Monthly",
    perYear: "/ year",
    perMonth: "/ mo",
    equivalent: "Equivalent to",
    billedAnnually: "billed annually",
    billedMonthly: "billed monthly",
    popular: "Most popular",
    selectPlan: "Select Plan",
    emptyTitle: "Plans are being updated.",
    emptyDescription:
      "Our tier catalogue is loaded live from the platform. Check back shortly, or reach out to the contact form below and our team will share current pricing.",
  },
  why: {
    eyebrow: "Why us",
    title: "Engineered for the region, built for classroom reality.",
    description:
      "Enterprise-grade architecture with first-class localization for schools across Sudan, Egypt, and the GCC.",
    items: [
      {
        name: "Native Bilingual Support",
        description:
          "One system in two directions: full Arabic RTL and English LTR across every portal, record, and printed transcript.",
      },
      {
        name: "Regional Currency & Fees",
        description:
          "Fee structures and payment flows aligned with Sudan, Egypt, and the Gulf — installment plans, registration fees, and localized billing practice.",
      },
      {
        name: "Local Academic & Exam Compliance",
        description:
          "Grading scales, examination standards, and transcript formats shaped to national ministry requirements across the regions we serve.",
      },
      {
        name: "Strict Multi-Tenant Isolation",
        description:
          "Database-level and dynamic access-tier protection ensure every school's data lives in its own walled garden.",
      },
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Talk to our school success team.",
    description:
      "Onboarding, data migration, plan selection — we respond within one business day.",
    fullName: "Full Name",
    fullNamePh: "Jane Al-Rashid",
    schoolName: "School Name",
    schoolNamePh: "Riyadh International Academy",
    email: "Email Address",
    emailPh: "jane@school.edu.sa",
    phone: "Phone Number / WhatsApp",
    phonePh: "+249 512 345 678",
    region: "Target Region",
    message: "Message / Request Details",
    messagePh: "Tell us about your institution and what you need…",
    submit: "Submit Inquiry",
    submitting: "Submitting…",
    errors: {
      fullName: "Full name is required",
      schoolName: "School name is required",
      email: "Email address is required",
      emailFormat: "Enter a valid email",
      phone: "Phone or WhatsApp number is required",
      phoneFormat: "Enter digits with an optional country code, e.g. +249…",
      region: "Select your target region",
      message: "Tell us a bit more (10+ characters)",
      generic:
        "We could not submit your request just now. Please try again or email us directly.",
    },
    toasts: {
      successTitle: "Inquiry received",
      successDescription: "Our team will contact you within one working day.",
      errorTitle: "Submission failed",
      errorDescription: "Something went wrong on our side. Please try again in a moment.",
    },
    thanksTitle: "Inquiry received",
    thanksLead: (name: string, email: string) =>
      `Thank you, ${name}. We will reach you at ${email} shortly.`,
    sendAnother: "Send another inquiry",
    whatsappLabel: "WhatsApp",
    emailLabel: "Email",
    ctaChat: "Start chat",
    ctaEmail: "Send email",
    contactsFallbackNote:
      "Reach our support team directly — we answer within one working day.",
    regionCardTitle: "Region-ready deployment",
    regionCardBody:
      "Localized fee rules, bilingual records, and enrollment journeys for schools in Sudan, Egypt, and the GCC (KSA, Qatar, Kuwait, Oman, Bahrain) out of the box.",
  },
  footer: {
    blurb:
      "Unified administration, examinations, finance, and transport for schools across Sudan, Egypt, and the GCC — bilingual by design.",
    columns: [
      { title: "Platform", items: ["Features", "Portals", "Pricing", "Why Us"] },
      {
        title: "Legal",
        items: ["Terms of Service", "Privacy Policy", "Cookie Policy", "License"],
      },
    ],
    copyright: (year: number | null) =>
      `© ${year ?? ""} Madar. All rights reserved.`,
    status: "All Systems Operational",
  },
  subscribe: {
    backToSite: "Back to website",
    eyebrow: "Self-serve subscription",
    title: "Launch your school in three steps.",
    description:
      "Set up your school, academic structure, and first administrator. Every new school starts with a 14-day free trial — no card required.",
    trialBadge: "14-day free trial",
    secureNote: "Secure onboarding · About 3 minutes",
    footerRights: "© Madar. All rights reserved.",
    stepperLabel: "Subscription progress",
    stepOf: (current: number, total: number) => `Step ${current} of ${total}`,
    completedStep: "Completed",
    steps: {
      school: {
        label: "School",
        title: "School details",
        description: "Tell us about your school and choose its unique address.",
      },
      academic: {
        label: "Academics",
        title: "Academic structure",
        description:
          "Choose the levels you teach, how many grades, and any secondary tracks.",
      },
      admin: {
        label: "Administrator",
        title: "Administrator & review",
        description:
          "Create the first administrator account and review everything before launch.",
      },
    },
    school: {
      identity: "School identity",
      webAddress: "Web address",
      contact: "Contact & location",
      online: "Online presence",
      name: "School name (English)",
      namePh: "Al Noor Academy",
      nameAr: "School name (Arabic)",
      nameArPh: "أكاديمية النور",
      optional: "optional",
      slug: "School address",
      slugHint:
        "Lowercase letters, numbers, and single hyphens. 3–60 characters.",
      slugChecking: "Checking availability…",
      slugAvailable: "Available",
      slugTaken: "This address is already taken",
      slugReserved: "This address is reserved. Pick another one",
      slugInvalid: "Use 3–60 lowercase letters, numbers and single hyphens",
      slugCheckFailed:
        "Couldn't verify availability right now — we'll check again when you submit.",
      schoolType: "School type",
      schoolTypes: {
        PUBLIC: "Public",
        PRIVATE: "Private",
        INTERNATIONAL: "International",
      },
      schoolTypesHint: {
        PUBLIC: "Government-funded school",
        PRIVATE: "Independently funded school",
        INTERNATIONAL: "International curriculum",
      },
      country: "Country",
      countryPh: "Choose a country",
      currencyHint: (name: string, code: string) => `Billing currency: ${name} (${code})`,
      city: "City",
      cityPh: "Khartoum",
      addressLine: "Address",
      addressLinePh: "Street, district",
      registrationNo: "Registration number",
      registrationNoPh: "Ministry or license number",
      email: "School email",
      emailPh: "info@school.edu",
      emailHint: "One phone number or one email is enough.",
      phone: "Phone number",
      phonePh: "+249 512 345 678",
      phoneHint: "Use this instead of an email if you prefer.",
      websiteUrl: "Website",
      websiteUrlPh: "https://school.edu",
      logoUrl: "Logo URL",
      logoUrlPh: "https://school.edu/logo.png",
    },
    academic: {
      levelsTitle: "What does your school teach?",
      levelsHint: "Select every stage your school teaches.",
      levels: {
        KINDERGARTEN: "Kindergarten",
        PRIMARY: "Primary",
        PREPARATORY: "Preparatory",
        SECONDARY: "Secondary",
        UNIVERSITY: "University",
        COURSE_CENTER: "Course center",
      },
      levelDescriptions: {
        KINDERGARTEN: "Early childhood education",
        PRIMARY: "Foundation years",
        PREPARATORY: "Lower secondary years",
        SECONDARY: "Upper secondary and tracks",
        UNIVERSITY: "Higher education programs",
        COURSE_CENTER: "Vocational and short courses",
      },
      gradesTitle: "Grades per level",
      gradesHint:
        "Each level gets numbered grades. You can rename them later.",
      gradesPreview: "Grades created",
      gradeCount: (count: number) =>
        `${count} ${count === 1 ? "grade" : "grades"}`,
      decrease: (level: string) => `Decrease grades for ${level}`,
      increase: (level: string) => `Increase grades for ${level}`,
      nonGradedNote:
        "University and course center levels don't need grade counts.",
      secondaryTitle: "Secondary configuration",
      secondaryTypes: "Secondary school types",
      secondaryTypesHint:
        "Select every type your secondary stage offers.",
      secondaryTypesLabels: {
        ACADEMIC: "Academic",
        TECHNICAL: "Technical",
        VOCATIONAL: "Vocational",
        COMMERCIAL: "Commercial",
        INDUSTRIAL: "Industrial",
      },
      tracks: "Study tracks",
      tracksHint:
        "Add the tracks students choose from, with names in English and Arabic.",
      trackStartGrade: "Tracks start in",
      trackNumber: (index: number) => `Track ${index + 1}`,
      trackEn: "Name (English)",
      trackEnPh: "Scientific",
      trackAr: "Name (Arabic)",
      trackArPh: "العلمي",
      addTrack: "Add track",
      removeTrack: "Remove track",
      trackLimit: "Up to 10 tracks.",
      selectSecondaryForTracks:
        "Select Secondary above to configure its types and tracks.",
    },
    admin: {
      accountTitle: "Administrator account",
      accountHint: "This account can manage every portal for your school.",
      name: "Full name",
      namePh: "Sara Ahmed",
      email: "Work email",
      emailPh: "sara@school.edu",
      emailHint: "One phone number or one email is enough for sign-in.",
      phone: "Phone number",
      phonePh: "+249 512 345 678",
      phoneHint: "Use this instead of an email if you prefer.",
      password: "Password",
      passwordPh: "Create a strong password",
      confirmPassword: "Confirm password",
      confirmPasswordPh: "Re-enter your password",
      showPassword: "Show password",
      hidePassword: "Hide password",
      rulesTitle: "Password checklist",
      rules: {
        length: "At least 8 characters",
        mixed: "One letter and one number",
        noSpaces: "No leading or trailing spaces",
        match: "Passwords match",
      },
    },
    review: {
      title: "Review & launch",
      description: "Check everything below before we create your school.",
      edit: (section: string) => `Edit ${section}`,
      editLabel: "Edit",
      school: "School",
      academic: "Academics",
      admin: "Administrator",
      gradesBreakdown: (level: string, count: number) =>
        `${level}: ${count} ${count === 1 ? "grade" : "grades"}`,
      tracksLabel: "Tracks",
      trackStartLabel: "Tracks start in",
      passwordHidden: "••••••••",
      trialTitle: "14-day free trial",
      trialDescription:
        "Your school starts on a free trial with every portal and feature enabled. No payment details are needed today.",
      trialBullets: [
        "All portals enabled from day one",
        "Your data stays private and exportable",
        "Upgrade any time as your school grows",
      ],
      nextTitle: "What happens next",
      nextSteps: [
        "Your school workspace is created instantly.",
        "You sign in to the admin portal with this email and password.",
        "Finish setting up and invite your team.",
      ],
      noValue: "Not provided",
    },
    actions: {
      next: "Continue",
      back: "Back",
      submit: "Start 14-day free trial",
      submitting: "Creating your school…",
    },
    success: {
      title: "Your school is ready",
      description: (schoolName: string) =>
        `${schoolName} has been created. Taking you to the admin portal to sign in…`,
      manual: "Continue to sign in",
      redirecting: "Redirecting to sign in…",
      fallbackHint:
        "If you aren't redirected automatically, use the button above.",
    },
    errors: {
      required: "This field is required",
      name: "Enter your school's name (2–200 characters)",
      nameArMax: "Use at most 200 characters",
      slug: "Use 3–60 lowercase letters, numbers and single hyphens",
      slugReserved: "This address is reserved. Pick another one",
      slugTaken: "This address is already taken",
      schoolType: "Choose the school type",
      country: "Choose a country",
      cityMax: "Use at most 100 characters",
      addressMax: "Use at most 200 characters",
      registrationMax: "Use at most 60 characters",
      email: "Enter a valid email address",
      phone: "Use digits with an optional leading + (6–30 characters)",
      url: "Enter a valid URL starting with http:// or https://",
      levels: "Select at least one education level",
      secondaryTypes: "Select at least one secondary school type",
      gradeCount: "Choose between 1 and 12 grades",
      tracks: "Add between 1 and 10 tracks",
      trackFields:
        "Every track needs a name in English and Arabic (2–80 characters)",
      tracksUnique: "Track names must be unique",
      trackStartGrade: "Tracks must start within the secondary grades",
      adminName: "Enter the administrator's name (2–150 characters)",
      adminEmail: "Enter a valid email address",
      adminEmailTaken: "This email is already registered",
      adminPhone: "Use digits with an optional leading + (6–30 characters)",
      passwordSpaces: "The password cannot start or end with spaces",
      passwordLength: "Use at least 8 characters",
      passwordMax: "Use at most 100 characters",
      passwordMixed: "Include at least one letter and one number",
      confirmPassword: "Passwords do not match",
      generic: "We couldn't create your school just now. Please try again.",
      network: "We couldn't reach the server. Check your connection and try again.",
      rateLimited: "Too many attempts. Please wait a minute and try again.",
      idempotencyMismatch:
        "Your details changed since the last attempt. Please review and submit again.",
      pending:
        "Your school is still being created. Please wait a moment and try again.",
    },
  },
};

type Messages = typeof en;

const ar: Messages = {
  brandName: "مدار",
  tagline: "نظام متعدد المنشآت لإدارة المدارس",
  nav: [
    { label: "المميزات", href: "#hero" },
    { label: "البوابات", href: "#portals" },
    { label: "الأسعار", href: "#pricing" },
    { label: "لماذا نحن", href: "#why" },
    { label: "تواصل معنا", href: "#contact" },
  ],
  langToggleLabel: "English",
  langToggleAria: "التبديل إلى الإنجليزية",
  requestDemo: "طلب تجربة",
  subscribeCta: "ابدأ التجربة المجانية",
  hero: {
    badge: "ثنائي اللغة، مبني للسودان ومصر ودول الخليج",
    titleStart: "النظام المتكامل والأحدث",
    titleHighlight: "لإدارة المدارس متعددة المنشآت",
    sub: "إدارة مركزية شاملة، توافق إقليمي للخليج العربي، مراكز امتحانات تفاعلية، دفاتر مالية مؤتمنة، وصلاحيات مخصصة لكل مستخدم.",
    primaryCta: "استعرض خطط الأسعار",
    secondaryCta: "استكشف البوابات",
    mockUrl: "admin.madar.example / dashboard",
    metrics: [
      { label: "التحصيلات", value: "376,545 USD", delta: "+12.4% شهرياً" },
      { label: "الامتحانات الجارية", value: "42", delta: "8 قيد التصحيح" },
      { label: "الهيئة التدريسية", value: "98", delta: "الانضباط 96%" },
    ],
    caption: "معاينة لوحة الإدارة ومصفوفة نتائج الامتحانات",
    stats: [
      { label: "مدارس مشتركة", value: "+500" },
      { label: "المناطق المخدومة", value: "السودان · مصر · الخليج" },
      { label: "بوابات بدور ومسؤوليات", value: "7" },
    ],
  },
  portals: {
    eyebrow: "ماذا تتضمن",
    title: "منصة واحدة. كل بوابات مدرستك.",
    description: "منظومة كاملة من البوابات وأدوات الإدارة بأدوار محكمة، موحدة تحت عزل متعدد المنشآت.",
    cards: [
      {
        name: "بوابة الإدارة العامة",
        description: "حيث تدير إدارة المدرسة أعمالها اليومية وكوادرها وإعدادات الاشتراك.",
      },
      {
        name: "بوابة الشؤون الأكاديمية والامتحانات",
        description: "كل ما تحتاجه المدرسة لتخطيط الصفوف وإدارة الامتحانات من البداية إلى النهاية.",
      },
      {
        name: "الشؤون المالية والرسوم",
        description: "مكان شفاف لإدارة الرسوم والمدفوعات والشؤون التشغيلية المالية.",
      },
      {
        name: "بوابة المعلمين",
        description: "مساحة مخصصة للمعلمين لإدارة الصفوف ومهامهم اليومية.",
      },
      {
        name: "بوابات الطلاب وأولياء الأمور",
        description: "مساحة للأسر لمتابعة التقدم الدراسي والحياة المدرسية.",
      },
      {
        name: "بوابة النقل والمواصلات",
        description: "تنسيق المسارات والمركبات ونقل الطلاب، يوماً بيوم.",
      },
      {
        name: "بوابة الاستقبال",
        description: "واجهة الاستقبال للزوار وتصاريح الدخول واستفسارات القبول.",
      },
    ],
  },
  pricing: {
    eyebrow: "أسعار واضحة",
    title: "خطط سنوية ثابتة. بدون رسوم خفية.",
    description:
      "كل خطة تعرض المبلغ السنوي الثابت وما يعادله شهرياً كما يحسبه النظام — شفافية كاملة دائماً.",
    yearly: "سنوياً",
    monthly: "شهرياً",
    perYear: "/ سنوياً",
    perMonth: "/ شهرياً",
    equivalent: "ما يعادل",
    billedAnnually: "يُدفع سنوياً",
    billedMonthly: "يُدفع شهرياً",
    popular: "الأكثر طلباً",
    selectPlan: "اختر الخطة",
    emptyTitle: "يجري تحديث الخطط.",
    emptyDescription:
      "تُحمَّل قائمة الخطط مباشرة من المنصة. تفضّل قريباً، أو تواصل معنا عبر نموذج التواصل بالأسفل وسيشاركك فريقنا الأسعار الحالية.",
  },
  why: {
    eyebrow: "لماذا نحن",
    title: "مصمم للمنطقة، ومبني لواقع الفصل.",
    description:
      "بنية مؤسسية عالية الجودة مع عربية وإنجليزية أولاً للمدارس عبر السودان ومصر والخليج.",
    items: [
      {
        name: "دعم ثنائي اللغة أصيل",
        description:
          "نظام واحد باتجاهين: عربي كامل (RTL) وإنجليزي كامل (LTR) في كل البوابات والسجلات والكشوف المطبوعة.",
      },
      {
        name: "عملة ورسوم إقليمية",
        description:
          "هياكل رسوم ومسارات دفع متوافقة مع السودان ومصر والخليج — خطط تقسيط ورسوم اشتراك ومعاملات محلية.",
      },
      {
        name: "امتثال أكاديمي وامتحاني محلي",
        description:
          "مقاييس التنقيط ومعايير الامتحانات وصيغ الشهادات مطابقة لأنظمة الوزارات في المناطق التي نخدمها.",
      },
      {
        name: "عزل صارم متعدد المنشآت",
        description:
          "حماية على مستوى قاعدة البيانات وشرائح وصول ديناميكية تضمن أن بيانات كل مدرسة في حصنها الخاص.",
      },
    ],
  },
  contact: {
    eyebrow: "تواصل معنا",
    title: "تواصل مع فريق نجاح المدارس.",
    description: "إنشاء البيانات، ترحيل السجلات، اختيار الخطة — نرد خلال يوم عمل واحد.",
    fullName: "الاسم الكامل",
    fullNamePh: "جين الرشيد",
    schoolName: "اسم المدرسة",
    schoolNamePh: "أكاديمية الرياض الدولية",
    email: "البريد الإلكتروني للمدرسة",
    emailPh: "jane@school.edu.sa",
    phone: "رقم الهاتف / واتساب",
    phonePh: "+249 512 345 678",
    region: "المنطقة المستهدفة",
    message: "الرسالة / تفاصيل الطلب",
    messagePh: "أخبرنا عن مؤسستك وما تحتاجه…",
    submit: "إرسال الطلب",
    submitting: "جارٍ الإرسال…",
    errors: {
      fullName: "الاسم الكامل مطلوب",
      schoolName: "اسم المدرسة مطلوب",
      email: "البريد الإلكتروني مطلوب",
      emailFormat: "أدخل بريداً إلكترونياً صالحاً",
      phone: "رقم الهاتف أو واتساب مطلوب",
      phoneFormat: "أدخل رقماً مع مفتاح الدولة عند الحاجة، مثل +249…",
      region: "اختر المنطقة المستهدفة",
      message: "أضف تفاصيل أكثر (10 أحرف على الأقل)",
      generic: "لم نتمكن من إرسال طلبك الآن. حاول مجدداً أو راسلنا مباشرة.",
    },
    toasts: {
      successTitle: "تم استلام طلبك",
      successDescription: "سيتواصل معك فريقنا خلال يوم عمل واحد.",
      errorTitle: "تعذر الإرسال",
      errorDescription: "حدث خطأ من جهتنا. حاول مرة أخرى بعد قليل.",
    },
    thanksTitle: "تم استلام طلبك",
    thanksLead: (name: string, email: string) =>
      `شكراً ${name}، سنتواصل معك على ${email} قريباً.`,
    sendAnother: "إرسال طلب آخر",
    whatsappLabel: "واتساب",
    emailLabel: "البريد الإلكتروني",
    ctaChat: "ابدأ المحادثة",
    ctaEmail: "أرسل رسالة",
    contactsFallbackNote:
      "تواصل مباشرة مع فريق الدعم — نرد خلال يوم عمل واحد.",
    regionCardTitle: "جاهز للمنطقة منذ اليوم الأول",
    regionCardBody:
      "قواعد رسوم محلية، سجلات ثنائية اللغة، ورحلات تسجيل مخصصة للمدارس في السودان ومصر ودول الخليج (السعودية، قطر، الكويت، عُمان، البحرين) بدون إضافات.",
  },
  footer: {
    blurb:
      "إدارة وامتحانات ومالية ونقل بشكل موحد للمدارس عبر السودان ومصر والخليج — ثنائية اللغة بالتصميم.",
    columns: [
      { title: "المنصة", items: ["المميزات", "البوابات", "الأسعار", "لماذا نحن"] },
      {
        title: "الشؤون القانونية",
        items: ["شروط الخدمة", "سياسة الخصوصية", "سياسة الملفات", "اتفاقية الترخيص"],
      },
    ],
    copyright: (year: number | null) => `جميع الحقوق محفوظة. مدار © ${year ?? ""}`,
    status: "جميع الأنظمة تعمل",
  },
  subscribe: {
    backToSite: "العودة إلى الموقع",
    eyebrow: "اشتراك ذاتي الخدمة",
    title: "أطلق مدرستك في ثلاث خطوات.",
    description:
      "جهّز مدرستك وهيكلها الأكاديمي وأول مسؤول. تبدأ كل مدرسة جديدة بتجربة مجانية لمدة 14 يوماً — دون الحاجة إلى بطاقة.",
    trialBadge: "تجربة مجانية 14 يوماً",
    secureNote: "اشتراك آمن · يستغرق نحو 3 دقائق",
    footerRights: "© مدار. جميع الحقوق محفوظة.",
    stepperLabel: "خطوات الاشتراك",
    stepOf: (current: number, total: number) => `الخطوة ${current} من ${total}`,
    completedStep: "مكتملة",
    steps: {
      school: {
        label: "المدرسة",
        title: "بيانات المدرسة",
        description: "أخبرنا عن مدرستك واختر عنوانها الفريد.",
      },
      academic: {
        label: "المراحل الدراسية",
        title: "الهيكل الأكاديمي",
        description:
          "اختر المراحل التي تدرّسها وعدد الصفوف والمسارات الثانوية إن وجدت.",
      },
      admin: {
        label: "المسؤول",
        title: "المسؤول والمراجعة",
        description:
          "أنشئ حساب المسؤول الأول وراجع كل البيانات قبل الإطلاق.",
      },
    },
    school: {
      identity: "هوية المدرسة",
      webAddress: "العنوان الإلكتروني",
      contact: "بيانات التواصل والموقع",
      online: "الحضور الإلكتروني",
      name: "اسم المدرسة (بالإنجليزية)",
      namePh: "Al Noor Academy",
      nameAr: "اسم المدرسة (بالعربية)",
      nameArPh: "أكاديمية النور",
      optional: "اختياري",
      slug: "عنوان المدرسة",
      slugHint: "أحرف إنجليزية صغيرة وأرقام وشرطات مفردة، من 3 إلى 60 حرفاً.",
      slugChecking: "جارٍ التحقق من الإتاحة…",
      slugAvailable: "متاح",
      slugTaken: "هذا العنوان مستخدم بالفعل",
      slugReserved: "هذا العنوان محجوز. اختر عنواناً آخر",
      slugInvalid: "استخدم من 3 إلى 60 حرفاً إنجليزياً صغيراً أو رقماً أو شرطة مفردة",
      slugCheckFailed:
        "تعذّر التحقق من الإتاحة الآن — سنتحقق مرة أخرى عند الإرسال.",
      schoolType: "نوع المدرسة",
      schoolTypes: {
        PUBLIC: "حكومية",
        PRIVATE: "خاصة",
        INTERNATIONAL: "دولية",
      },
      schoolTypesHint: {
        PUBLIC: "مدرسة ممولة حكومياً",
        PRIVATE: "مدرسة بتمويل مستقل",
        INTERNATIONAL: "منهج دولي",
      },
      country: "الدولة",
      countryPh: "اختر الدولة",
      currencyHint: (name: string, code: string) => `عملة الفوترة: ${name} (${code})`,
      city: "المدينة",
      cityPh: "الخرطوم",
      addressLine: "العنوان",
      addressLinePh: "الشارع، الحي",
      registrationNo: "رقم التسجيل",
      registrationNoPh: "رقم الوزارة أو الترخيص",
      email: "البريد الإلكتروني للمدرسة",
      emailPh: "info@school.edu",
      emailHint: "رقم هاتف أو بريد إلكتروني واحد على الأقل.",
      phone: "رقم الهاتف",
      phonePh: "+249 512 345 678",
      phoneHint: "استخدم هذا بدلاً من البريد إن كنت تفضّل ذلك.",
      websiteUrl: "الموقع الإلكتروني",
      websiteUrlPh: "https://school.edu",
      logoUrl: "رابط الشعار",
      logoUrlPh: "https://school.edu/logo.png",
    },
    academic: {
      levelsTitle: "ماذا تدرّس مدرستك؟",
      levelsHint: "اختر جميع المراحل التي تقدمها مدرستك.",
      levels: {
        KINDERGARTEN: "رياض الأطفال",
        PRIMARY: "المرحلة الابتدائية",
        PREPARATORY: "المرحلة المتوسطة",
        SECONDARY: "المرحلة الثانوية",
        UNIVERSITY: "الجامعة",
        COURSE_CENTER: "مركز الدورات",
      },
      levelDescriptions: {
        KINDERGARTEN: "التعليم المبكر",
        PRIMARY: "السنوات التأسيسية",
        PREPARATORY: "المرحلة الإعدادية",
        SECONDARY: "الثانوية العليا والمسارات",
        UNIVERSITY: "برامج التعليم العالي",
        COURSE_CENTER: "دورات مهنية وقصيرة",
      },
      gradesTitle: "الصفوف لكل مرحلة",
      gradesHint: "تحصل كل مرحلة على صفوف مرقّمة، ويمكنك إعادة تسميتها لاحقاً.",
      gradesPreview: "الصفوف التي ستُنشأ",
      gradeCount: (count: number) =>
        count === 1
          ? "صف واحد"
          : count === 2
            ? "صفان"
            : count <= 10
              ? `${count} صفوف`
              : `${count} صفاً`,
      decrease: (level: string) => `تقليل الصفوف لـ ${level}`,
      increase: (level: string) => `زيادة الصفوف لـ ${level}`,
      nonGradedNote:
        "لا تحتاج مراحل الجامعة ومركز الدورات إلى تحديد عدد الصفوف.",
      secondaryTitle: "إعداد المرحلة الثانوية",
      secondaryTypes: "أنواع التعليم الثانوي",
      secondaryTypesHint: "اختر كل نوع تقدمه مرحلتك الثانوية.",
      secondaryTypesLabels: {
        ACADEMIC: "أكاديمي",
        TECHNICAL: "تقني",
        VOCATIONAL: "مهني",
        COMMERCIAL: "تجاري",
        INDUSTRIAL: "صناعي",
      },
      tracks: "المسارات الدراسية",
      tracksHint:
        "أضف المسارات التي يختار منها الطلاب بأسمائها بالإنجليزية والعربية.",
      trackStartGrade: "تبدأ المسارات في",
      trackNumber: (index: number) => `المسار ${index + 1}`,
      trackEn: "الاسم (بالإنجليزية)",
      trackEnPh: "Scientific",
      trackAr: "الاسم (بالعربية)",
      trackArPh: "العلمي",
      addTrack: "إضافة مسار",
      removeTrack: "حذف المسار",
      trackLimit: "حتى 10 مسارات.",
      selectSecondaryForTracks:
        "اختر المرحلة الثانوية أعلاه لإعداد أنواعها ومساراتها.",
    },
    admin: {
      accountTitle: "حساب المسؤول",
      accountHint: "يمكن لهذا الحساب إدارة جميع بوابات مدرستك.",
      name: "الاسم الكامل",
      namePh: "سارة أحمد",
      email: "بريد العمل الإلكتروني",
      emailPh: "sara@school.edu",
      emailHint: "رقم هاتف أو بريد إلكتروني واحد على الأقل لتسجيل الدخول.",
      phone: "رقم الهاتف",
      phonePh: "+249 512 345 678",
      phoneHint: "استخدم هذا بدلاً من البريد إن كنت تفضّل ذلك.",
      password: "كلمة المرور",
      passwordPh: "أنشئ كلمة مرور قوية",
      confirmPassword: "تأكيد كلمة المرور",
      confirmPasswordPh: "أعد إدخال كلمة المرور",
      showPassword: "إظهار كلمة المرور",
      hidePassword: "إخفاء كلمة المرور",
      rulesTitle: "متطلبات كلمة المرور",
      rules: {
        length: "8 أحرف على الأقل",
        mixed: "حرف واحد ورقم واحد على الأقل",
        noSpaces: "بدون مسافات في البداية أو النهاية",
        match: "كلمتا المرور متطابقتان",
      },
    },
    review: {
      title: "المراجعة والإطلاق",
      description: "تحقق من كل ما يلي قبل إنشاء مدرستك.",
      edit: (section: string) => `تعديل ${section}`,
      editLabel: "تعديل",
      school: "المدرسة",
      academic: "المراحل الدراسية",
      admin: "المسؤول",
      gradesBreakdown: (level: string, count: number) =>
        `${level}: ${
          count === 1
            ? "صف واحد"
            : count === 2
              ? "صفان"
              : count <= 10
                ? `${count} صفوف`
                : `${count} صفاً`
        }`,
      tracksLabel: "المسارات",
      trackStartLabel: "تبدأ المسارات في",
      passwordHidden: "••••••••",
      trialTitle: "تجربة مجانية لمدة 14 يوماً",
      trialDescription:
        "تبدأ مدرستك بتجربة مجانية مع تفعيل جميع البوابات والمميزات، ولا نحتاج إلى أي بيانات دفع اليوم.",
      trialBullets: [
        "جميع البوابات مفعّلة من اليوم الأول",
        "بياناتك تبقى خاصة وقابلة للتصدير",
        "يمكنك الترقية في أي وقت مع نمو مدرستك",
      ],
      nextTitle: "ماذا يحدث بعد ذلك",
      nextSteps: [
        "يُنشأ مساحة عمل مدرستك فوراً.",
        "تسجّل الدخول إلى بوابة الإدارة بهذا البريد وكلمة المرور.",
        "أكمل الإعداد وادعُ فريقك.",
      ],
      noValue: "غير مُدخل",
    },
    actions: {
      next: "متابعة",
      back: "رجوع",
      submit: "ابدأ التجربة المجانية 14 يوماً",
      submitting: "جارٍ إنشاء مدرستك…",
    },
    success: {
      title: "مدرستك جاهزة",
      description: (schoolName: string) =>
        `تم إنشاء ${schoolName}. سيتم نقلك إلى بوابة الإدارة لتسجيل الدخول…`,
      manual: "المتابعة لتسجيل الدخول",
      redirecting: "جارٍ التحويل لتسجيل الدخول…",
      fallbackHint: "إن لم يتم تحويلك تلقائياً فاستخدم الزر أعلاه.",
    },
    errors: {
      required: "هذا الحقل مطلوب",
      name: "أدخل اسم المدرسة (2–200 حرف)",
      nameArMax: "استخدم 200 حرف كحد أقصى",
      slug: "استخدم من 3 إلى 60 حرفاً إنجليزياً صغيراً أو رقماً أو شرطة مفردة",
      slugReserved: "هذا العنوان محجوز. اختر عنواناً آخر",
      slugTaken: "هذا العنوان مستخدم بالفعل",
      schoolType: "اختر نوع المدرسة",
      country: "اختر الدولة",
      cityMax: "استخدم 100 حرف كحد أقصى",
      addressMax: "استخدم 200 حرف كحد أقصى",
      registrationMax: "استخدم 60 حرفاً كحد أقصى",
      email: "أدخل بريداً إلكترونياً صالحاً",
      phone: "استخدم أرقاماً مع + اختيارية في البداية (6–30 خانة)",
      url: "أدخل رابطاً صالحاً يبدأ بـ http:// أو https://",
      levels: "اختر مرحلة دراسية واحدة على الأقل",
      secondaryTypes: "اختر نوعاً واحداً على الأقل للتعليم الثانوي",
      gradeCount: "اختر بين 1 و12 صفاً",
      tracks: "أضف من مسار واحد إلى 10 مسارات",
      trackFields:
        "كل مسار يحتاج إلى اسم بالإنجليزية والعربية (2–80 حرفاً)",
      tracksUnique: "يجب أن تكون أسماء المسارات فريدة",
      trackStartGrade: "يجب أن تبدأ المسارات ضمن صفوف المرحلة الثانوية",
      adminName: "أدخل اسم المسؤول (2–150 حرفاً)",
      adminEmail: "أدخل بريداً إلكترونياً صالحاً",
      adminEmailTaken: "هذا البريد مسجّل بالفعل",
      adminPhone: "استخدم أرقاماً مع + اختيارية في البداية (6–30 خانة)",
      passwordSpaces: "لا يمكن أن تبدأ كلمة المرور أو تنتهي بمسافات",
      passwordLength: "استخدم 8 أحرف على الأقل",
      passwordMax: "استخدم 100 حرف كحد أقصى",
      passwordMixed: "أضف حرفاً واحداً ورقماً واحداً على الأقل",
      confirmPassword: "كلمتا المرور غير متطابقتين",
      generic: "تعذّر إنشاء مدرستك الآن. يرجى المحاولة مرة أخرى.",
      network: "تعذّر الوصول إلى الخادم. تحقق من اتصالك وحاول مجدداً.",
      rateLimited: "محاولات كثيرة جداً. يرجى الانتظار دقيقة ثم المحاولة مجدداً.",
      idempotencyMismatch:
        "تغيّرت بياناتك منذ المحاولة الأخيرة. يرجى المراجعة والإرسال مجدداً.",
      pending:
        "ما زال إنشاء مدرستك قيد التنفيذ. يرجى الانتظار قليلاً والمحاولة مجدداً.",
    },
  },
};

export const MESSAGES: Record<LandingLocale, Messages> = { en, ar };

export type LandingMessages = Messages;
export type SubscribeMessages = LandingMessages["subscribe"];
export type SubscribeErrorCode = keyof SubscribeMessages["errors"];

/** Target-region values + per-locale labels for the inquiry form select. */
export const REGIONS: Array<{ value: string; en: string; ar: string }> = [
  { value: "", en: "Select a region", ar: "اختر المنطقة" },
  { value: "SUDAN", en: "Sudan", ar: "السودان" },
  { value: "EGYPT", en: "Egypt", ar: "مصر" },
  { value: "GCC_KSA", en: "KSA (Saudi Arabia)", ar: "السعودية" },
  { value: "GCC_KUWAIT", en: "Kuwait", ar: "الكويت" },
  { value: "GCC_QATAR", en: "Qatar", ar: "قطر" },
  { value: "GCC_OMAN", en: "Oman", ar: "عُمان" },
  { value: "GCC_BAHRAIN", en: "Bahrain", ar: "البحرين" },
];

/**
 * Arabic tier display names, keyed by the English display name after the
 * redundant "Plan" suffix is stripped. Unknown names fall back to English.
 */
export const AR_TIER_NAMES: Record<string, string> = {
  Primary: "الأساسي",
  Intermediate: "المتوسط",
  Advanced: "المتقدم",
  Customized: "مخصص",
};

/**
 * Arabic checklist labels for the pricing cards. Keys are the exact English
 * labels the backend's public pricing catalogue emits (PORTAL_MODULE_LABELS
 * and FEATURE_LABELS); unknown labels stay English rather than blanking out.
 */
export const AR_CHECKLIST_LABELS: Record<string, string> = {
  "Central Admin Portal": "بوابة الإدارة المركزية",
  "Academic & Examination Center": "مركز الشؤون الأكاديمية والامتحانات",
  "Financial & Student Payments": "الشؤون المالية ومدفوعات الطلاب",
  "Teacher Portal": "بوابة المعلمين",
  "Parent Portal": "بوابة أولياء الأمور",
  "Student Portal": "بوابة الطلاب",
  "Transport & Fleet Management": "إدارة النقل والمواصلات",
  "Receptionist Portal": "بوابة الاستقبال",
  "Standard attendance": "الحضور اليومي",
  Timetable: "الجدول الدراسي",
  Examinations: "الامتحانات",
  "Basic report cards": "كشوف النتائج الأساسية",
  "Guardian web & mobile portal": "بوابة أولياء الأمور (ويب وجوال)",
  "WhatsApp attendance triggers": "تنبيهات الحضور عبر واتساب",
  "SMS attendance triggers": "تنبيهات الحضور عبر الرسائل النصية",
  "Financial installments": "تقسيط الرسوم المالية",
  Payroll: "كشوف الرواتب",
  "Real-time bus tracking": "تتبع الحافلات مباشرة",
  "ZATCA / GCC tax receipts": "الفواتير الضريبية (ZATCA / الخليج)",
  "Bespoke portal configuration": "تهيئة مخصصة للبوابات",
  "Custom database isolation": "عزل مخصص لقاعدة البيانات",
  "Dedicated SLA": "اتفاقية مستوى خدمة مخصصة",
};
