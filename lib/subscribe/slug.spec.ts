import { describe, expect, it } from "vitest";
import {
  isReservedSlug,
  isValidSlugFormat,
  normalizeSlug,
  sanitizeSlugInput,
  slugify,
} from "./slug";

describe("normalizeSlug", () => {
  it("trims and lowercases", () => {
    expect(normalizeSlug("  Al-Noor-Academy  ")).toBe("al-noor-academy");
  });
});

describe("sanitizeSlugInput", () => {
  it("turns spaces and symbols into single hyphens and strips leading hyphens", () => {
    expect(sanitizeSlugInput("Al Noor!! Academy")).toBe("al-noor-academy");
    expect(sanitizeSlugInput("--Al   Noor")).toBe("al-noor");
  });

  it("keeps a trailing hyphen while typing", () => {
    expect(sanitizeSlugInput("al-")).toBe("al-");
  });

  it("caps the length at 60 characters", () => {
    expect(sanitizeSlugInput("a".repeat(80))).toHaveLength(60);
  });
});

describe("isValidSlugFormat", () => {
  it("accepts lowercase alphanumerics separated by single hyphens", () => {
    expect(isValidSlugFormat("al-noor-2026")).toBe(true);
    expect(isValidSlugFormat("abc")).toBe(true);
  });

  it("rejects short, uppercase, padded, and double-hyphen slugs", () => {
    expect(isValidSlugFormat("ab")).toBe(false);
    expect(isValidSlugFormat("Al-Noor")).toBe(false);
    expect(isValidSlugFormat("-al-noor")).toBe(false);
    expect(isValidSlugFormat("al--noor")).toBe(false);
    expect(isValidSlugFormat("al-noor-")).toBe(false);
    expect(isValidSlugFormat("a".repeat(61))).toBe(false);
  });
});

describe("isReservedSlug", () => {
  it("flags reserved platform names", () => {
    expect(isReservedSlug("admin")).toBe(true);
    expect(isReservedSlug("subscribe")).toBe(true);
    expect(isReservedSlug("al-noor")).toBe(false);
  });
});

describe("slugify", () => {
  it("derives a slug from the school name", () => {
    expect(slugify("Al Noor Academy")).toBe("al-noor-academy");
    expect(slugify("  Madar   International School!  ")).toBe(
      "madar-international-school",
    );
  });

  it("returns an empty string when there are no latin characters", () => {
    expect(slugify("أكاديمية النور")).toBe("");
  });

  it("drops a trailing hyphen after truncating", () => {
    const slug = slugify(`${"a".repeat(59)} b`);
    expect(slug.endsWith("-")).toBe(false);
    expect(slug.length).toBeLessThanOrEqual(60);
  });
});
