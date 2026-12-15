import type {
  SubscribeErrorCode,
  SubscribeMessages,
} from "@/lib/i18n/landing";
import type { FieldErrors } from "./types";

/**
 * Translates every server-provided error phrase the onboarding endpoint can
 * emit into a client error code, so Arabic visitors see Arabic messages even
 * when the browser-side validation was bypassed.
 */
const SERVER_MESSAGE_CODES: Record<string, SubscribeErrorCode> = {
  "Use 3–60 lowercase letters, numbers and single hyphens": "slug",
  "slug must use lowercase letters, numbers and single hyphens": "slug",
  "This school address is reserved. Pick another one": "slugReserved",
  "Choose the school type": "schoolType",
  "Choose a country": "country",
  "countryCode must be a two-letter country code": "country",
  "School name is required": "name",
  "Select at least one education level": "levels",
  "One or more education levels are not supported": "levels",
  "Select at least one secondary school type": "secondaryTypes",
  "One or more secondary types are not supported": "secondaryTypes",
  "Secondary types can only be chosen when secondary is selected":
    "secondaryTypes",
  "Choose between 1 and 12 grades": "gradeCount",
  "Grades can only be set for selected graded levels": "gradeCount",
  "Grade counts are only supported for graded levels": "gradeCount",
  "Add at least one track for secondary grades": "tracks",
  "Add at most 10 tracks": "tracks",
  "Every track needs a name in English and Arabic": "trackFields",
  "Track names must be unique": "tracksUnique",
  "Tracks must start within the secondary grades": "trackStartGrade",
  "Tracks can only be chosen when secondary is selected": "tracks",
  "The password cannot start or end with spaces": "passwordSpaces",
  "Use at least 8 characters": "passwordLength",
  "Use at most 100 characters": "passwordMax",
  "Include at least one letter and one number": "passwordMixed",
  "Passwords do not match": "confirmPassword",
  "Administrator name is required": "adminName",
  "Enter a valid email address": "adminEmail",
  "That school address is already taken": "slugTaken",
  "That school address is no longer available": "slugTaken",
  "This email is already registered": "adminEmailTaken",
  "That email is already registered": "adminEmailTaken",
  "phone must be digits, optionally starting with +": "phone",
  "adminPhone must be digits, optionally starting with +": "adminPhone",
};

export function serverMessageToCode(
  message: string,
): SubscribeErrorCode | null {
  return SERVER_MESSAGE_CODES[message.trim()] ?? null;
}

/**
 * Maps a fieldErrors map returned by the API into client error codes. Unknown
 * server messages pass through unchanged so nothing is silently hidden.
 */
export function mapServerFieldErrors(
  fieldErrors?: Record<string, unknown> | null,
): FieldErrors {
  const mapped: FieldErrors = {};
  if (!fieldErrors || typeof fieldErrors !== "object") return mapped;
  for (const [field, value] of Object.entries(fieldErrors)) {
    if (typeof value !== "string") continue;
    const trimmed = value.trim();
    if (!trimmed) continue;
    mapped[field] = serverMessageToCode(trimmed) ?? trimmed;
  }
  return mapped;
}

export type SubmitFailure = {
  status: number;
  message: string;
  fieldErrors?: Record<string, string>;
};

export type SubmitFailureView = {
  errors: FieldErrors;
  formError: SubscribeErrorCode | null;
};

/**
 * Turns a failed onboarding submission into field errors plus at most one
 * form-level banner code.
 */
export function mapSubmitError(failure: SubmitFailure): SubmitFailureView {
  const errors = mapServerFieldErrors(failure.fieldErrors);

  if (failure.status === 0) return { errors, formError: "network" };
  if (failure.status === 429) return { errors, formError: "rateLimited" };

  const message = failure.message ?? "";
  if (/still being processed/i.test(message)) {
    return { errors, formError: "pending" };
  }
  if (/already used with different details/i.test(message)) {
    return { errors, formError: "idempotencyMismatch" };
  }
  if (Object.keys(errors).length > 0) return { errors, formError: null };
  return { errors, formError: "generic" };
}

/**
 * Resolves an error entry for display: known codes become localized copy,
 * anything else is shown as the server sent it.
 */
export function resolveErrorText(
  error: string | undefined,
  messages: SubscribeMessages,
): string | undefined {
  if (!error) return undefined;
  const copy = messages.errors as Record<string, string>;
  if (Object.prototype.hasOwnProperty.call(copy, error)) return copy[error];
  return error;
}
