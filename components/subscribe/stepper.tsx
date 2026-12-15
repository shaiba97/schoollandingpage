"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "cn";
import { useLandingLocale } from "@/components/landing/locale";
import { SUBSCRIBE_STEPS } from "@/lib/subscribe/types";

export function Stepper({
  current,
  onSelect,
  disabled = false,
}: {
  current: number;
  onSelect: (index: number) => void;
  disabled?: boolean;
}) {
  const { t } = useLandingLocale();

  return (
    <nav aria-label={t.subscribe.stepperLabel}>
      <ol className="grid grid-cols-3 items-start gap-3 sm:gap-6">
        {SUBSCRIBE_STEPS.map((key, index) => {
          const copy = t.subscribe.steps[key];
          const complete = index < current;
          const active = index === current;
          const clickable = complete && !disabled;

          return (
            <li key={key} className="min-w-0">
              <button
                type="button"
                onClick={() => onSelect(index)}
                disabled={!clickable}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "group flex w-full items-center gap-2.5 rounded-xl text-start outline-none transition-colors sm:gap-3",
                  clickable
                    ? "cursor-pointer focus-visible:ring-4 focus-visible:ring-primary/15"
                    : "cursor-default",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                    complete &&
                      "border-primary bg-primary text-primary-foreground",
                    active &&
                      "border-primary bg-card text-primary ring-4 ring-primary/10",
                    !complete &&
                      !active &&
                      "border-border bg-card text-foreground/40",
                  )}
                >
                  {complete ? (
                    <Check className="size-4" />
                  ) : (
                    index + 1
                  )}
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      "label-sm block truncate",
                      active || complete
                        ? "text-foreground"
                        : "text-foreground/45",
                      clickable && "group-hover:text-primary",
                    )}
                  >
                    {copy.label}
                  </span>
                  {complete && (
                    <span className="sr-only">
                      {t.subscribe.completedStep}
                    </span>
                  )}
                  <span
                    aria-hidden
                    className={cn(
                      "mt-1.5 block h-1 w-full rounded-full",
                      complete || active ? "bg-primary" : "bg-border",
                    )}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
