import {
  GRADED_LEVELS,
  LEVEL_KEYS,
  MAX_GRADES_PER_LEVEL,
  MAX_TRACKS,
  MIN_GRADES_PER_LEVEL,
  SECONDARY_TYPES,
  isGradedLevel,
  isLevelKey,
  isSchoolType,
  isSecondaryType,
  marketByIso,
  type GradedLevelKey,
} from "./constants";
import { isReservedSlug, isValidSlugFormat, normalizeSlug } from "./slug";
import type {
  FieldErrors,
  OnboardingPayload,
  SubscribeFormState,
} from "./types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Same shape as the API DTO: optional leading +, 6–30 digits/space/hyphen.
const PHONE_PATTERN = /^\+?[0-9][0-9\s-]{5,29}$/;
const MAX_URL_LENGTH = 500;

function isHttpUrl(value: string): boolean {
  if (value.length > MAX_URL_LENGTH) return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidGradeCount(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= MIN_GRADES_PER_LEVEL &&
    value <= MAX_GRADES_PER_LEVEL
  );
}

function uniqueUpper(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const value of values) {
    const key = value.trim().toUpperCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(key);
  }
  return result;
}

function orderKnown(values: string[], catalog: readonly string[]): string[] {
  const set = new Set(values);
  const known = catalog.filter((key) => set.has(key));
  const unknown = values.filter((key) => !catalog.includes(key));
  return [...known, ...unknown];
}

/** Step 1: school identity, address, and contact. */
export function validateSchoolInfo(state: SubscribeFormState): FieldErrors {
  const errors: FieldErrors = {};

  const name = state.name.trim();
  if (name.length < 2 || name.length > 200) errors.name = "name";

  if (state.nameAr.trim().length > 200) errors.nameAr = "nameArMax";

  const slug = normalizeSlug(state.slug);
  if (!isValidSlugFormat(slug)) errors.slug = "slug";
  else if (isReservedSlug(slug)) errors.slug = "slugReserved";

  if (!isSchoolType(state.schoolType)) errors.schoolType = "schoolType";

  if (!marketByIso(state.countryCode)) errors.country = "country";

  const email = state.email.trim().toLowerCase();
  if (email.length > 320 || (email && !EMAIL_PATTERN.test(email))) {
    errors.email = "email";
  }

  const phone = state.phone.trim();
  if (phone && !PHONE_PATTERN.test(phone)) errors.phone = "phone";

  // One contact channel is enough for the school: a phone or an email.
  if (!email && !phone) {
    errors.email = "email";
  }

  if (state.addressLine.trim().length > 200) {
    errors.addressLine = "addressMax";
  }
  if (state.city.trim().length > 100) errors.city = "cityMax";
  if (state.registrationNo.trim().length > 60) {
    errors.registrationNo = "registrationMax";
  }

  const websiteUrl = state.websiteUrl.trim();
  if (websiteUrl && !isHttpUrl(websiteUrl)) errors.websiteUrl = "url";
  const logoUrl = state.logoUrl.trim();
  if (logoUrl && !isHttpUrl(logoUrl)) errors.logoUrl = "url";

  return errors;
}

/** Step 2: levels, grades, and (when SECONDARY is selected) tracks. */
export function validateAcademic(state: SubscribeFormState): FieldErrors {
  const errors: FieldErrors = {};

  const levels = orderKnown(
    uniqueUpper(state.levels),
    LEVEL_KEYS as readonly string[],
  );
  if (levels.length === 0 || levels.some((level) => !isLevelKey(level))) {
    errors.levels = "levels";
  }

  const selectedGraded = levels.filter((level): level is GradedLevelKey =>
    isGradedLevel(level),
  );
  for (const level of selectedGraded) {
    if (!isValidGradeCount(state.gradeCounts[level])) {
      errors[`gradeCounts.${level}`] = "gradeCount";
    }
  }

  const hasSecondary = levels.includes("SECONDARY");
  if (hasSecondary) {
    const secondaryTypes = orderKnown(
      uniqueUpper(state.secondaryTypes),
      SECONDARY_TYPES as readonly string[],
    );
    if (
      secondaryTypes.length === 0 ||
      secondaryTypes.some((type) => !isSecondaryType(type))
    ) {
      errors.secondaryTypes = "secondaryTypes";
    }

    const tracks = state.tracks.map((track) => ({
      nameEn: track.nameEn.trim(),
      nameAr: track.nameAr.trim(),
    }));
    if (tracks.length === 0 || tracks.length > MAX_TRACKS) {
      errors.tracks = "tracks";
    } else if (
      tracks.some(
        (track) =>
          track.nameEn.length < 2 ||
          track.nameEn.length > 80 ||
          track.nameAr.length < 2 ||
          track.nameAr.length > 80,
      )
    ) {
      errors.tracks = "trackFields";
    } else {
      const englishNames = tracks.map((track) => track.nameEn.toLowerCase());
      const arabicNames = tracks.map((track) => track.nameAr);
      if (
        new Set(englishNames).size !== englishNames.length ||
        new Set(arabicNames).size !== arabicNames.length
      ) {
        errors.tracks = "tracksUnique";
      }
    }

    const secondaryCount = state.gradeCounts.SECONDARY;
    if (
      !Number.isInteger(state.trackStartGrade) ||
      state.trackStartGrade < 1 ||
      (isValidGradeCount(secondaryCount) &&
        state.trackStartGrade > secondaryCount)
    ) {
      errors.trackStartGrade = "trackStartGrade";
    }
  }

  return errors;
}

/** Step 3: the first administrator account. */
export function validateAdmin(state: SubscribeFormState): FieldErrors {
  const errors: FieldErrors = {};

  const adminName = state.adminName.trim();
  if (adminName.length < 2 || adminName.length > 150) {
    errors.adminName = "adminName";
  }

  const adminEmail = state.adminEmail.trim().toLowerCase();
  if (adminEmail.length > 320 || (adminEmail && !EMAIL_PATTERN.test(adminEmail))) {
    errors.adminEmail = "adminEmail";
  }

  const adminPhone = state.adminPhone.trim();
  if (adminPhone && !PHONE_PATTERN.test(adminPhone)) {
    errors.adminPhone = "adminPhone";
  }

  // One contact channel is enough for the administrator: a phone or an email.
  if (!adminEmail && !adminPhone) {
    errors.adminEmail = "adminEmail";
  }

  const password = state.adminPassword;
  if (password !== password.trim()) {
    errors.adminPassword = "passwordSpaces";
  } else if (password.length < 8) {
    errors.adminPassword = "passwordLength";
  } else if (password.length > 100) {
    errors.adminPassword = "passwordMax";
  } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    errors.adminPassword = "passwordMixed";
  }

  if (state.confirmPassword !== password) {
    errors.confirmPassword = "confirmPassword";
  }

  return errors;
}

export function validateStep(
  step: number,
  state: SubscribeFormState,
): FieldErrors {
  if (step === 0) return validateSchoolInfo(state);
  if (step === 1) return validateAcademic(state);
  return validateAdmin(state);
}

/**
 * Builds the canonical API payload: trims text, lowercases emails and slugs,
 * orders catalogue choices like the backend, drops empty optional fields and
 * omits secondary-only fields when SECONDARY is not selected.
 */
export function buildOnboardingPayload(
  state: SubscribeFormState,
): OnboardingPayload {
  const levels = orderKnown(
    uniqueUpper(state.levels),
    LEVEL_KEYS as readonly string[],
  );
  const hasSecondary = levels.includes("SECONDARY");

  const gradeCounts: Record<string, number> = {};
  for (const level of GRADED_LEVELS) {
    if (!levels.includes(level)) continue;
    const count = state.gradeCounts[level];
    if (typeof count === "number" && Number.isFinite(count)) {
      gradeCounts[level] = count;
    }
  }

  const payload: OnboardingPayload = {
    name: state.name.trim(),
    slug: normalizeSlug(state.slug),
    schoolType: state.schoolType.trim().toUpperCase(),
    countryCode: state.countryCode.trim().toUpperCase(),
    email: state.email.trim().toLowerCase(),
    levels,
    adminName: state.adminName.trim(),
    adminEmail: state.adminEmail.trim().toLowerCase(),
    adminPassword: state.adminPassword,
    confirmPassword: state.confirmPassword,
  };

  const nameAr = state.nameAr.trim();
  if (nameAr) payload.nameAr = nameAr;
  const phone = state.phone.trim();
  if (phone) payload.phone = phone;
  const addressLine = state.addressLine.trim();
  if (addressLine) payload.addressLine = addressLine;
  const city = state.city.trim();
  if (city) payload.city = city;
  const registrationNo = state.registrationNo.trim();
  if (registrationNo) payload.registrationNo = registrationNo;
  const logoUrl = state.logoUrl.trim();
  if (logoUrl) payload.logoUrl = logoUrl;
  const websiteUrl = state.websiteUrl.trim();
  if (websiteUrl) payload.websiteUrl = websiteUrl;

  if (Object.keys(gradeCounts).length > 0) payload.gradeCounts = gradeCounts;

  if (hasSecondary) {
    payload.secondaryTypes = orderKnown(
      uniqueUpper(state.secondaryTypes),
      SECONDARY_TYPES as readonly string[],
    );
    payload.trackStartGrade = Number.isInteger(state.trackStartGrade)
      ? state.trackStartGrade
      : 1;
    payload.tracks = state.tracks.map((track) => ({
      nameEn: track.nameEn.trim(),
      nameAr: track.nameAr.trim(),
    }));
  }

  const adminPhone = state.adminPhone.trim();
  if (adminPhone) payload.adminPhone = adminPhone;
  if (!payload.adminEmail && !payload.adminPhone) {
    throw new Error("The administrator needs a phone number or an email address");
  }

  return payload;
}

/**
 * Removes stale errors for fields that changed while keeping errors on fields
 * the user has not touched yet.
 */
export function clearErrorsForPatch(
  errors: FieldErrors,
  patch: Partial<SubscribeFormState>,
): FieldErrors {
  const next: FieldErrors = { ...errors };
  for (const key of Object.keys(patch)) {
    delete next[key];
    if (key === "levels") {
      delete next.levels;
      delete next.secondaryTypes;
      delete next.tracks;
      delete next.trackStartGrade;
      for (const errorKey of Object.keys(next)) {
        if (errorKey.startsWith("gradeCounts.")) delete next[errorKey];
      }
    }
    if (key === "gradeCounts") {
      for (const errorKey of Object.keys(next)) {
        if (errorKey.startsWith("gradeCounts.")) delete next[errorKey];
      }
      delete next.trackStartGrade;
    }
    if (key === "tracks") delete next.tracks;
    if (key === "secondaryTypes") delete next.secondaryTypes;
  }
  return next;
}
