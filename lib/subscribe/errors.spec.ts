import { describe, expect, it } from "vitest";
import { MESSAGES } from "@/lib/i18n/landing";
import {
  mapServerFieldErrors,
  mapSubmitError,
  resolveErrorText,
  serverMessageToCode,
} from "./errors";

describe("serverMessageToCode", () => {
  it("maps known server phrases to client codes", () => {
    expect(serverMessageToCode("This email is already registered")).toBe(
      "adminEmailTaken",
    );
    expect(serverMessageToCode("Tracks must start within the secondary grades")).toBe(
      "trackStartGrade",
    );
  });

  it("returns null for unknown phrases", () => {
    expect(serverMessageToCode("Something totally new")).toBeNull();
  });
});

describe("mapServerFieldErrors", () => {
  it("maps known messages, keeps unknown ones, and skips non-strings", () => {
    expect(
      mapServerFieldErrors({
        slug: "That school address is already taken",
        adminEmail: "That email is already registered",
        custom: "Server says hi",
        ignored: 42,
        blank: "  ",
      }),
    ).toEqual({
      slug: "slugTaken",
      adminEmail: "adminEmailTaken",
      custom: "Server says hi",
    });
  });

  it("handles missing maps", () => {
    expect(mapServerFieldErrors(null)).toEqual({});
    expect(mapServerFieldErrors(undefined)).toEqual({});
  });
});

describe("mapSubmitError", () => {
  it("maps transport failures and rate limits", () => {
    expect(mapSubmitError({ status: 0, message: "x" })).toEqual({
      errors: {},
      formError: "network",
    });
    expect(mapSubmitError({ status: 429, message: "x" })).toEqual({
      errors: {},
      formError: "rateLimited",
    });
  });

  it("detects pending and idempotency mismatch messages", () => {
    expect(
      mapSubmitError({
        status: 409,
        message: "Onboarding request is still being processed",
      }).formError,
    ).toBe("pending");
    expect(
      mapSubmitError({
        status: 409,
        message: "Idempotency key was already used with different details",
      }).formError,
    ).toBe("idempotencyMismatch");
  });

  it("prefers mapped field errors over the generic banner", () => {
    expect(
      mapSubmitError({
        status: 400,
        message: "Validation failed",
        fieldErrors: { slug: "That school address is already taken" },
      }),
    ).toEqual({
      errors: { slug: "slugTaken" },
      formError: null,
    });
  });

  it("falls back to the generic banner", () => {
    expect(mapSubmitError({ status: 500, message: "Internal error" })).toEqual({
      errors: {},
      formError: "generic",
    });
  });
});

describe("resolveErrorText", () => {
  const messages = MESSAGES.en.subscribe;

  it("localizes known codes in both languages", () => {
    expect(resolveErrorText("required", messages)).toBe(messages.errors.required);
    expect(resolveErrorText("required", MESSAGES.ar.subscribe)).toBe(
      MESSAGES.ar.subscribe.errors.required,
    );
  });

  it("passes unknown server messages through and ignores empty values", () => {
    expect(resolveErrorText("Custom server message", messages)).toBe(
      "Custom server message",
    );
    expect(resolveErrorText(undefined, messages)).toBeUndefined();
    expect(resolveErrorText("", messages)).toBeUndefined();
  });
});
