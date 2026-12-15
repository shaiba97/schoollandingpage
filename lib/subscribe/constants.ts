// Catalogue choices for the self-serve subscribe wizard. Kept in step with the
// backend's public-onboarding module so the browser rejects what the API would
// reject, before a request is ever sent.

export const SCHOOL_TYPES = ["PUBLIC", "PRIVATE", "INTERNATIONAL"] as const;
export type SchoolType = (typeof SCHOOL_TYPES)[number];

export const LEVEL_KEYS = [
  "KINDERGARTEN",
  "PRIMARY",
  "PREPARATORY",
  "SECONDARY",
  "UNIVERSITY",
  "COURSE_CENTER",
] as const;
export type LevelKey = (typeof LEVEL_KEYS)[number];

export const GRADED_LEVELS = [
  "KINDERGARTEN",
  "PRIMARY",
  "PREPARATORY",
  "SECONDARY",
] as const;
export type GradedLevelKey = (typeof GRADED_LEVELS)[number];

export const SECONDARY_TYPES = [
  "ACADEMIC",
  "TECHNICAL",
  "VOCATIONAL",
  "COMMERCIAL",
  "INDUSTRIAL",
] as const;
export type SecondaryType = (typeof SECONDARY_TYPES)[number];

export const MAX_GRADES_PER_LEVEL = 12;
export const MAX_TRACKS = 10;
export const MIN_GRADES_PER_LEVEL = 1;

/** Starting grade counts offered when a graded level is first selected. */
export const DEFAULT_GRADE_COUNTS: Record<GradedLevelKey, number> = {
  KINDERGARTEN: 2,
  PRIMARY: 6,
  PREPARATORY: 3,
  SECONDARY: 3,
};

export type MarketDefinition = {
  code: string;
  name: string;
  nameAr: string;
  currency: string;
  timezone: string;
  dialCode: string;
};

/**
 * Mirrors backend/src/platform/platform-markets.ts. The backend stays the
 * source of truth for the currency/timezone a school is created with.
 */
export const MARKETS: MarketDefinition[] = [
  {
    code: "SD",
    name: "Sudan",
    nameAr: "السودان",
    currency: "SDG",
    timezone: "Africa/Khartoum",
    dialCode: "+249",
  },
  {
    code: "BH",
    name: "Bahrain",
    nameAr: "البحرين",
    currency: "BHD",
    timezone: "Asia/Bahrain",
    dialCode: "+973",
  },
  {
    code: "EG",
    name: "Egypt",
    nameAr: "مصر",
    currency: "EGP",
    timezone: "Africa/Cairo",
    dialCode: "+20",
  },
  {
    code: "IQ",
    name: "Iraq",
    nameAr: "العراق",
    currency: "IQD",
    timezone: "Asia/Baghdad",
    dialCode: "+964",
  },
  {
    code: "KW",
    name: "Kuwait",
    nameAr: "الكويت",
    currency: "KWD",
    timezone: "Asia/Kuwait",
    dialCode: "+965",
  },
  {
    code: "OM",
    name: "Oman",
    nameAr: "عُمان",
    currency: "OMR",
    timezone: "Asia/Muscat",
    dialCode: "+968",
  },
  {
    code: "QA",
    name: "Qatar",
    nameAr: "قطر",
    currency: "QAR",
    timezone: "Asia/Qatar",
    dialCode: "+974",
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    nameAr: "السعودية",
    currency: "SAR",
    timezone: "Asia/Riyadh",
    dialCode: "+966",
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    nameAr: "الإمارات",
    currency: "AED",
    timezone: "Asia/Dubai",
    dialCode: "+971",
  },
];

export function isSchoolType(value: string): value is SchoolType {
  return (SCHOOL_TYPES as readonly string[]).includes(value);
}

export function isLevelKey(value: string): value is LevelKey {
  return (LEVEL_KEYS as readonly string[]).includes(value);
}

export function isGradedLevel(value: string): value is GradedLevelKey {
  return (GRADED_LEVELS as readonly string[]).includes(value);
}

export function isSecondaryType(value: string): value is SecondaryType {
  return (SECONDARY_TYPES as readonly string[]).includes(value);
}

export function marketByCode(code: string): MarketDefinition | undefined {
  const normalized = code.trim().toUpperCase();
  return MARKETS.find((market) => market.code === normalized);
}

const ARABIC_ORDINALS = [
  "الأول",
  "الثاني",
  "الثالث",
  "الرابع",
  "الخامس",
  "السادس",
  "السابع",
  "الثامن",
  "التاسع",
  "العاشر",
  "الحادي عشر",
  "الثاني عشر",
];

/** Generic grade names matching the backend's onboarding-academic helpers. */
export function gradeName(gradeNumber: number, locale: "en" | "ar"): string {
  if (locale === "ar") {
    const ordinal = ARABIC_ORDINALS[gradeNumber - 1] ?? String(gradeNumber);
    return `الصف ${ordinal}`;
  }
  return `Grade ${gradeNumber}`;
}

export function gradeNamesFor(
  level: GradedLevelKey,
  gradeCounts: Partial<Record<GradedLevelKey, number>>,
  locale: "en" | "ar",
): string[] {
  const count = gradeCounts[level] ?? 0;
  const names: string[] = [];
  for (let grade = 1; grade <= count; grade += 1) {
    names.push(gradeName(grade, locale));
  }
  return names;
}
