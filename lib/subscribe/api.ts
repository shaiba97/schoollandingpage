import type {
  FieldErrors,
  OnboardingPayload,
  OnboardingResult,
} from "./types";

const DEFAULT_BACKEND_URL = "https://schoolbackend-gilt.vercel.app";
const DEFAULT_ADMIN_URL = "https://schooladmin-omega.vercel.app";

export function backendBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_BACKEND_URL || DEFAULT_BACKEND_URL
  ).replace(/\/+$/, "");
}

export function adminBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_ADMIN_URL || DEFAULT_ADMIN_URL).replace(
    /\/+$/,
    "",
  );
}

export type FetchLike = (
  input: string,
  init?: RequestInit,
) => Promise<Response>;

function defaultFetch(input: string, init?: RequestInit): Promise<Response> {
  return globalThis.fetch(input, init);
}

export type SlugAvailability = {
  slug: string;
  available: boolean;
};

export class OnboardingApiError extends Error {
  readonly status: number;
  readonly fieldErrors: FieldErrors;

  constructor(
    message: string,
    status: number,
    fieldErrors: FieldErrors = {},
  ) {
    super(message);
    this.name = "OnboardingApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export async function checkSlugAvailability(
  slug: string,
  options?: { signal?: AbortSignal; fetchImpl?: FetchLike },
): Promise<SlugAvailability> {
  const url = new URL(
    `${backendBaseUrl()}/api/public/onboarding/slug-availability`,
  );
  url.searchParams.set("slug", slug);
  const fetchImpl = options?.fetchImpl ?? defaultFetch;
  const response = await fetchImpl(url.toString(), {
    method: "GET",
    headers: { Accept: "application/json" },
    signal: options?.signal,
  });
  if (!response.ok) {
    throw new Error(`Slug availability check failed (HTTP ${response.status})`);
  }
  const data: unknown = await response.json();
  if (
    !data ||
    typeof data !== "object" ||
    typeof (data as { available?: unknown }).available !== "boolean"
  ) {
    throw new Error("Unexpected slug availability response");
  }
  const record = data as { slug?: unknown; available: boolean };
  return {
    slug: typeof record.slug === "string" ? record.slug : slug,
    available: record.available,
  };
}

async function readErrorBody(
  response: Response,
): Promise<{ message: string; fieldErrors: Record<string, string> }> {
  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  const record =
    body && typeof body === "object"
      ? (body as Record<string, unknown>)
      : null;

  let message = `Request failed with HTTP ${response.status}`;
  if (record) {
    if (typeof record.message === "string") {
      message = record.message;
    } else if (Array.isArray(record.message)) {
      const parts = record.message.filter(
        (item): item is string => typeof item === "string",
      );
      if (parts.length > 0) message = parts.join("; ");
    }
  }

  const fieldErrors: Record<string, string> = {};
  const rawFieldErrors = record?.fieldErrors;
  if (
    rawFieldErrors &&
    typeof rawFieldErrors === "object" &&
    !Array.isArray(rawFieldErrors)
  ) {
    for (const [field, value] of Object.entries(
      rawFieldErrors as Record<string, unknown>,
    )) {
      if (typeof value === "string") fieldErrors[field] = value;
    }
  }

  return { message, fieldErrors };
}

export async function submitOnboarding(
  payload: OnboardingPayload,
  idempotencyKey: string,
  options?: { fetchImpl?: FetchLike },
): Promise<OnboardingResult> {
  const fetchImpl = options?.fetchImpl ?? defaultFetch;

  let response: Response;
  try {
    response = await fetchImpl(
      `${backendBaseUrl()}/api/public/onboarding`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify(payload),
      },
    );
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new OnboardingApiError("Unable to reach the server", 0);
  }

  if (!response.ok) {
    const parsed = await readErrorBody(response);
    throw new OnboardingApiError(
      parsed.message,
      response.status,
      parsed.fieldErrors,
    );
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new OnboardingApiError("Unexpected server response", 500);
  }

  const record =
    data && typeof data === "object"
      ? (data as Record<string, unknown>)
      : null;
  if (
    !record ||
    typeof record.tenantId !== "string" ||
    typeof record.tenantSlug !== "string" ||
    typeof record.adminEmail !== "string" &&
    typeof record.adminPhone !== "string"
  ) {
    throw new OnboardingApiError("Unexpected server response", 500);
  }

  return {
    ok: true,
    tenantId: record.tenantId,
    tenantSlug: record.tenantSlug,
    adminEmail:
      typeof record.adminEmail === "string" ? record.adminEmail : null,
    adminPhone:
      typeof record.adminPhone === "string" ? record.adminPhone : null,
  };
}

/**
 * Builds the admin portal sign-in URL for a freshly created school. `switch=1`
 * tells the admin app to show the form even when a session cookie from another
 * school is already present.
 */
export function buildAdminLoginUrl(
  params: {
    adminEmail: string | null;
    adminPhone?: string | null;
    tenantId: string;
  },
  baseUrl: string = adminBaseUrl(),
): string {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const url = new URL("login", normalizedBase);
  if (params.adminEmail) {
    url.searchParams.set("email", params.adminEmail);
  } else if (params.adminPhone) {
    url.searchParams.set("phone", params.adminPhone);
  }
  url.searchParams.set("tenant", params.tenantId);
  url.searchParams.set("switch", "1");
  return url.toString();
}

export function createIdempotencyKey(): string {
  const cryptoObj =
    typeof globalThis !== "undefined" ? globalThis.crypto : undefined;
  if (cryptoObj && typeof cryptoObj.randomUUID === "function") {
    return `sub-${cryptoObj.randomUUID()}`;
  }
  const random = Math.random().toString(36).slice(2, 12);
  return `sub-${Date.now().toString(36)}-${random}`;
}
