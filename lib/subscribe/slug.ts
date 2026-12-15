// Slug rules mirrored from backend/src/common/onboarding/onboarding-rules.ts
// so the wizard's inline check matches what the API enforces.

export const RESERVED_SLUGS: ReadonlySet<string> = new Set([
  "admin",
  "api",
  "app",
  "auth",
  "www",
  "mail",
  "login",
  "dashboard",
  "support",
  "help",
  "status",
  "docs",
  "blog",
  "about",
  "pricing",
  "subscribe",
  "school",
  "platform",
  "system",
  "root",
  "public",
  "static",
  "assets",
  "billing",
  "account",
  "accounts",
  "signup",
  "register",
  "onboarding",
  "portal",
  "portals",
  "teacher",
  "student",
  "guardian",
  "receptionist",
  "academic",
  "finance",
  "financial",
  "transport",
  "settings",
  "superadmin",
  "super-admin",
  "console",
]);

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function normalizeSlug(raw: string): string {
  return (raw ?? "").trim().toLowerCase();
}

/**
 * Keeps what the school typed while editing: lowercases, turns whitespace and
 * other characters into single hyphens, and caps the length at 60 characters.
 * A trailing hyphen is kept so the user can continue typing a compound slug.
 */
export function sanitizeSlugInput(raw: string): string {
  return (raw ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+/, "")
    .slice(0, 60);
}

export function isValidSlugFormat(slug: string): boolean {
  return slug.length >= 3 && slug.length <= 60 && SLUG_PATTERN.test(slug);
}

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug);
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60)
    .replace(/-+$/, "");
}
