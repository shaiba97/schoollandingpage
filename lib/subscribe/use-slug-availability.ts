"use client";

import * as React from "react";
import { checkSlugAvailability } from "./api";
import { isReservedSlug, isValidSlugFormat, normalizeSlug } from "./slug";

export type SlugStatus =
  | "idle"
  | "invalid"
  | "reserved"
  | "checking"
  | "available"
  | "taken"
  | "error";

type Result = {
  slug: string;
  status: "available" | "taken" | "error";
};

/**
 * Debounced availability check for the school address. Format and reserved
 * checks are synchronous; only valid, non-reserved slugs hit the API. `checkNow`
 * lets the wizard run an immediate check when the visitor clicks Continue.
 */
export function useSlugAvailability(rawSlug: string) {
  const slug = normalizeSlug(rawSlug);
  const baseStatus: SlugStatus = !slug
    ? "idle"
    : !isValidSlugFormat(slug)
      ? "invalid"
      : isReservedSlug(slug)
        ? "reserved"
        : "checking";
  const eligible = baseStatus === "checking";

  const [result, setResult] = React.useState<Result | null>(null);
  const requestIdRef = React.useRef(0);

  React.useEffect(() => {
    if (!eligible) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      const requestId = ++requestIdRef.current;
      checkSlugAvailability(slug, { signal: controller.signal })
        .then((response) => {
          if (requestId !== requestIdRef.current) return;
          setResult({
            slug,
            status: response.available ? "available" : "taken",
          });
        })
        .catch(() => {
          if (controller.signal.aborted) return;
          if (requestId !== requestIdRef.current) return;
          setResult({ slug, status: "error" });
        });
    }, 450);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [eligible, slug]);

  const checkNow = React.useCallback(async (): Promise<SlugStatus> => {
    if (!eligible) return baseStatus;
    const requestId = ++requestIdRef.current;
    setResult(null);
    try {
      const response = await checkSlugAvailability(slug);
      const status: SlugStatus = response.available ? "available" : "taken";
      if (requestId === requestIdRef.current) setResult({ slug, status });
      return status;
    } catch {
      if (requestId === requestIdRef.current) setResult({ slug, status: "error" });
      return "error";
    }
  }, [baseStatus, eligible, slug]);

  const status: SlugStatus = !eligible
    ? baseStatus
    : result && result.slug === slug
      ? result.status
      : "checking";

  return { status, checkNow, slug };
}
