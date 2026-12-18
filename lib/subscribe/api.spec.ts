import { describe, expect, it } from "vitest";
import {
  OnboardingApiError,
  buildAdminLoginUrl,
  checkSlugAvailability,
  createIdempotencyKey,
  submitOnboarding,
  type FetchLike,
} from "./api";
import { INITIAL_SUBSCRIBE_FORM } from "./types";
import { buildOnboardingPayload } from "./validation";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

const payload = buildOnboardingPayload({
  ...INITIAL_SUBSCRIBE_FORM,
  name: "Al Noor Academy",
  slug: "al-noor-academy",
  schoolType: "PRIVATE",
  countryCode: "SD",
  email: "info@school.edu",
  levels: ["PRIMARY"],
  gradeCounts: { PRIMARY: 6 },
  adminName: "Sara Ahmed",
  adminEmail: "sara@school.edu",
  adminPassword: "Secret123",
  confirmPassword: "Secret123",
});

describe("checkSlugAvailability", () => {
  it("requests the public endpoint with the slug query and parses availability", async () => {
    let requestedUrl = "";
    const fetchImpl: FetchLike = async (input) => {
      requestedUrl = input;
      return jsonResponse({ slug: "al-noor", available: true });
    };
    await expect(
      checkSlugAvailability("al-noor", { fetchImpl }),
    ).resolves.toEqual({ slug: "al-noor", available: true });
    const url = new URL(requestedUrl);
    expect(url.pathname).toBe("/api/public/onboarding/slug-availability");
    expect(url.searchParams.get("slug")).toBe("al-noor");
  });

  it("throws on non-OK responses and bad payloads", async () => {
    await expect(
      checkSlugAvailability("al-noor", {
        fetchImpl: async () => jsonResponse({}, 500),
      }),
    ).rejects.toThrow(/HTTP 500/);
    await expect(
      checkSlugAvailability("al-noor", {
        fetchImpl: async () => jsonResponse({ available: "yes" }),
      }),
    ).rejects.toThrow(/Unexpected/);
  });
});

describe("submitOnboarding", () => {
  it("posts the payload with the idempotency header and returns the result", async () => {
    let seenInit: RequestInit | undefined;
    let seenInput = "";
    const fetchImpl: FetchLike = async (input, init) => {
      seenInput = input;
      seenInit = init;
      return jsonResponse(
        {
          ok: true,
          tenantId: "tenant-uuid",
          tenantSlug: "al-noor-academy",
          adminEmail: "sara@school.edu",
        },
        201,
      );
    };

    const result = await submitOnboarding(payload, "sub-key-1", { fetchImpl });
    expect(result).toEqual({
      ok: true,
      tenantId: "tenant-uuid",
      tenantSlug: "al-noor-academy",
      adminEmail: "sara@school.edu",
      adminPhone: null,
    });
    expect(seenInput.endsWith("/api/public/onboarding")).toBe(true);
    expect(seenInit?.method).toBe("POST");
    const headers = seenInit?.headers as Record<string, string>;
    expect(headers["Idempotency-Key"]).toBe("sub-key-1");
    expect(JSON.parse(String(seenInit?.body))).toMatchObject({
      slug: "al-noor-academy",
    });
  });

  it("maps network failures to status 0", async () => {
    const error = await submitOnboarding(payload, "key", {
      fetchImpl: async () => {
        throw new TypeError("fetch failed");
      },
    }).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(OnboardingApiError);
    expect((error as OnboardingApiError).status).toBe(0);
  });

  it("surfaces server field errors", async () => {
    const error = await submitOnboarding(payload, "key", {
      fetchImpl: async () =>
        jsonResponse(
          {
            message: "Validation failed",
            fieldErrors: { slug: "That school address is already taken" },
          },
          409,
        ),
    }).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(OnboardingApiError);
    expect((error as OnboardingApiError).status).toBe(409);
    expect((error as OnboardingApiError).fieldErrors).toEqual({
      slug: "That school address is already taken",
    });
  });

  it("rejects malformed success bodies", async () => {
    await expect(
      submitOnboarding(payload, "key", {
        fetchImpl: async () => jsonResponse({ ok: true }),
      }),
    ).rejects.toThrow(/Unexpected server response/);
  });
});

describe("buildAdminLoginUrl", () => {
  it("builds a login URL with email, tenant, and switch flag", () => {
    const url = new URL(
      buildAdminLoginUrl(
        { adminEmail: "sara+test@school.edu", tenantId: "tenant-uuid" },
        "https://admin.example.com/",
      ),
    );
    expect(url.origin).toBe("https://admin.example.com");
    expect(url.pathname).toBe("/login");
    expect(url.searchParams.get("email")).toBe("sara+test@school.edu");
    expect(url.searchParams.get("tenant")).toBe("tenant-uuid");
    expect(url.searchParams.get("switch")).toBe("1");
  });

  it("defaults to the configured admin base and tolerates a missing trailing slash", () => {
    const url = new URL(
      buildAdminLoginUrl(
        { adminEmail: "a@b.co", tenantId: "t" },
        "https://admin.example.com",
      ),
    );
    expect(url.href).toContain("https://admin.example.com/login?");
  });
});

describe("createIdempotencyKey", () => {
  it("returns distinct keys within the accepted length range", () => {
    const first = createIdempotencyKey();
    const second = createIdempotencyKey();
    expect(first).not.toBe(second);
    expect(first.length).toBeGreaterThanOrEqual(8);
    expect(first.length).toBeLessThanOrEqual(120);
    expect(first.startsWith("sub-")).toBe(true);
  });
});
