import type {
  GradedLevelKey,
  LevelKey,
  SchoolType,
  SecondaryType,
} from "./constants";

export type TrackInput = {
  nameEn: string;
  nameAr: string;
};

/** Everything the three wizard steps collect, before trimming/omission. */
export type SubscribeFormState = {
  name: string;
  nameAr: string;
  slug: string;
  schoolType: SchoolType | "";
  countryCode: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  registrationNo: string;
  logoUrl: string;
  websiteUrl: string;
  levels: LevelKey[];
  secondaryTypes: SecondaryType[];
  gradeCounts: Partial<Record<GradedLevelKey, number>>;
  trackStartGrade: number;
  tracks: TrackInput[];
  adminName: string;
  adminEmail: string;
  adminPhone: string;
  adminPassword: string;
  confirmPassword: string;
};

export const INITIAL_SUBSCRIBE_FORM: SubscribeFormState = {
  name: "",
  nameAr: "",
  slug: "",
  schoolType: "",
  countryCode: "",
  email: "",
  phone: "",
  addressLine: "",
  city: "",
  registrationNo: "",
  logoUrl: "",
  websiteUrl: "",
  levels: [],
  secondaryTypes: [],
  gradeCounts: {},
  trackStartGrade: 1,
  tracks: [],
  adminName: "",
  adminEmail: "",
  adminPhone: "",
  adminPassword: "",
  confirmPassword: "",
};

/** The exact contract of POST /api/public/onboarding. */
export type OnboardingPayload = {
  name: string;
  nameAr?: string;
  slug: string;
  schoolType: string;
  countryCode: string;
  email: string;
  phone?: string;
  addressLine?: string;
  city?: string;
  registrationNo?: string;
  logoUrl?: string;
  websiteUrl?: string;
  levels: string[];
  secondaryTypes?: string[];
  gradeCounts?: Record<string, number>;
  trackStartGrade?: number;
  tracks?: TrackInput[];
  adminName: string;
  adminEmail: string;
  adminPhone?: string;
  adminPassword: string;
  confirmPassword: string;
};

export type OnboardingResult = {
  ok: true;
  tenantId: string;
  tenantSlug: string;
  adminEmail: string | null;
  adminPhone: string | null;
};

/** Field path -> either a SubscribeErrorCode or a server-provided message. */
export type FieldErrors = Record<string, string>;

export const SUBSCRIBE_STEPS = ["school", "academic", "admin"] as const;
export type SubscribeStepKey = (typeof SUBSCRIBE_STEPS)[number];
export type SubscribeStepIndex = 0 | 1 | 2;

export type StepChangeHandler = (
  patch: Partial<SubscribeFormState>,
) => void;
