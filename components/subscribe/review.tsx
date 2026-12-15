"use client";

import * as React from "react";
import { Check, Pencil, ShieldCheck, Sparkles } from "lucide-react";
import { useLandingLocale } from "@/components/landing/locale";
import {
  LEVEL_KEYS,
  SECONDARY_TYPES,
  gradeName,
  isGradedLevel,
  marketByIso,
} from "@/lib/subscribe/constants";
import type {
  SubscribeFormState,
  SubscribeStepIndex,
} from "@/lib/subscribe/types";

function ChipList({ items }: { items: string[] }) {
  const { t } = useLandingLocale();
  if (items.length === 0) {
    return (
      <span className="font-normal text-foreground/40">
        {t.subscribe.review.noValue}
      </span>
    );
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="inline-flex items-center rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground/80"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function SummaryRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <dt className="label-sm text-foreground/50">{label}</dt>
      <dd className="body-md mt-0.5 break-words font-medium">{children}</dd>
    </div>
  );
}

function ValueOrEmpty({ value }: { value?: string }) {
  const { t } = useLandingLocale();
  const trimmed = value?.trim();
  if (!trimmed) {
    return (
      <span className="font-normal text-foreground/40">
        {t.subscribe.review.noValue}
      </span>
    );
  }
  return <>{trimmed}</>;
}

function ReviewCard({
  id,
  title,
  editLabel,
  onEdit,
  children,
}: {
  id: string;
  title: string;
  editLabel?: string;
  onEdit?: () => void;
  children: React.ReactNode;
}) {
  const { t } = useLandingLocale();
  return (
    <section
      aria-labelledby={id}
      className="rounded-xl border border-border bg-background/50 p-4 md:p-5"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h4 id={id} className="headline-sm">
          {title}
        </h4>
        {onEdit ? (
          <button
            type="button"
            onClick={onEdit}
            aria-label={t.subscribe.review.edit(title)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-transparent px-2.5 text-xs font-semibold text-primary transition-colors hover:border-primary/20 hover:bg-card focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
          >
            <Pencil className="size-3.5" aria-hidden />
            {editLabel}
          </button>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export function Review({
  form,
  onEdit,
}: {
  form: SubscribeFormState;
  onEdit: (step: SubscribeStepIndex) => void;
}) {
  const { locale, t } = useLandingLocale();
  const copy = t.subscribe.review;
  const schoolCopy = t.subscribe.school;
  const academicCopy = t.subscribe.academic;
  const adminCopy = t.subscribe.admin;

  const selectedLevels = LEVEL_KEYS.filter((level) =>
    form.levels.includes(level),
  );
  const selectedGraded = selectedLevels.filter(isGradedLevel);
  const hasSecondary = selectedLevels.includes("SECONDARY");
  const market = marketByIso(form.countryCode);
  const schoolTypeLabel = form.schoolType
    ? schoolCopy.schoolTypes[form.schoolType]
    : undefined;
  const countryLabel = market
    ? `${locale === "ar" ? market.country.ar : market.country.en} · ${market.currency.code}`
    : undefined;
  const secondaryTypeLabels = SECONDARY_TYPES.filter((type) =>
    form.secondaryTypes.includes(type),
  ).map((type) => academicCopy.secondaryTypesLabels[type]);
  const trackItems = form.tracks
    .map((track) => {
      const english = track.nameEn.trim();
      const arabic = track.nameAr.trim();
      if (english && arabic) return `${english} — ${arabic}`;
      return english || arabic;
    })
    .filter(Boolean);

  return (
    <section aria-labelledby="review-title">
      <div>
        <h3 id="review-title" className="headline-md">
          {copy.title}
        </h3>
        <p className="body-sm mt-1 text-foreground/55">{copy.description}</p>
      </div>

      <div className="mt-5 space-y-4">
        <ReviewCard
          id="review-school"
          title={copy.school}
          editLabel={copy.editLabel}
          onEdit={() => onEdit(0)}
        >
          <dl className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
            <SummaryRow label={schoolCopy.name}>
              <ValueOrEmpty value={form.name} />
            </SummaryRow>
            {form.nameAr.trim() ? (
              <SummaryRow label={schoolCopy.nameAr}>
                <span dir="rtl">{form.nameAr.trim()}</span>
              </SummaryRow>
            ) : null}
            <SummaryRow label={schoolCopy.slug}>
              <span dir="ltr" className="numeric-tabular">
                <ValueOrEmpty value={form.slug} />
              </span>
            </SummaryRow>
            <SummaryRow label={schoolCopy.schoolType}>
              <ValueOrEmpty value={schoolTypeLabel} />
            </SummaryRow>
            <SummaryRow label={schoolCopy.country}>
              <ValueOrEmpty value={countryLabel} />
            </SummaryRow>
            <SummaryRow label={schoolCopy.email}>
              <ValueOrEmpty value={form.email} />
            </SummaryRow>
            {form.city.trim() ? (
              <SummaryRow label={schoolCopy.city}>
                <ValueOrEmpty value={form.city} />
              </SummaryRow>
            ) : null}
            {form.addressLine.trim() ? (
              <SummaryRow label={schoolCopy.addressLine}>
                <ValueOrEmpty value={form.addressLine} />
              </SummaryRow>
            ) : null}
            {form.phone.trim() ? (
              <SummaryRow label={schoolCopy.phone}>
                <ValueOrEmpty value={form.phone} />
              </SummaryRow>
            ) : null}
            {form.websiteUrl.trim() ? (
              <SummaryRow label={schoolCopy.websiteUrl}>
                <ValueOrEmpty value={form.websiteUrl} />
              </SummaryRow>
            ) : null}
            {form.logoUrl.trim() ? (
              <SummaryRow label={schoolCopy.logoUrl}>
                <ValueOrEmpty value={form.logoUrl} />
              </SummaryRow>
            ) : null}
            {form.registrationNo.trim() ? (
              <SummaryRow label={schoolCopy.registrationNo}>
                <ValueOrEmpty value={form.registrationNo} />
              </SummaryRow>
            ) : null}
          </dl>
        </ReviewCard>

        <ReviewCard
          id="review-academic"
          title={copy.academic}
          editLabel={copy.editLabel}
          onEdit={() => onEdit(1)}
        >
          <dl className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
            <SummaryRow label={academicCopy.levelsTitle}>
              <ChipList
                items={selectedLevels.map((level) => academicCopy.levels[level])}
              />
            </SummaryRow>
            {selectedGraded.length > 0 ? (
              <div className="min-w-0">
                <dt className="label-sm text-foreground/50">
                  {academicCopy.gradesTitle}
                </dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {selectedGraded.map((level) => (
                    <span
                      key={level}
                      className="inline-flex items-center rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground/80"
                    >
                      {copy.gradesBreakdown(
                        academicCopy.levels[level],
                        form.gradeCounts[level] ?? 0,
                      )}
                    </span>
                  ))}
                </dd>
              </div>
            ) : null}
            {hasSecondary ? (
              <>
                <SummaryRow label={academicCopy.secondaryTypes}>
                  <ChipList items={secondaryTypeLabels} />
                </SummaryRow>
                <SummaryRow label={copy.trackStartLabel}>
                  <ValueOrEmpty
                    value={gradeName(form.trackStartGrade, locale)}
                  />
                </SummaryRow>
                <div className="min-w-0 sm:col-span-2">
                  <dt className="label-sm text-foreground/50">
                    {copy.tracksLabel}
                  </dt>
                  <dd className="mt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {trackItems.length === 0 ? (
                        <span className="font-normal text-foreground/40">
                          {copy.noValue}
                        </span>
                      ) : (
                        trackItems.map((item, index) => (
                          <span
                            key={`${item}-${index}`}
                            className="inline-flex items-center rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground/80"
                          >
                            {item}
                          </span>
                        ))
                      )}
                    </div>
                  </dd>
                </div>
              </>
            ) : null}
          </dl>
        </ReviewCard>

        <ReviewCard id="review-admin" title={copy.admin}>
          <dl className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
            <SummaryRow label={adminCopy.name}>
              <ValueOrEmpty value={form.adminName} />
            </SummaryRow>
            <SummaryRow label={adminCopy.email}>
              <ValueOrEmpty value={form.adminEmail} />
            </SummaryRow>
            {form.adminPhone.trim() ? (
              <SummaryRow label={adminCopy.phone}>
                <ValueOrEmpty value={form.adminPhone} />
              </SummaryRow>
            ) : null}
            <SummaryRow label={adminCopy.password}>
              <span dir="ltr">{copy.passwordHidden}</span>
            </SummaryRow>
          </dl>
        </ReviewCard>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-primary/15 bg-accent/60 p-4 md:p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" aria-hidden />
              <h4 className="headline-sm">{copy.trialTitle}</h4>
            </div>
            <p className="body-sm mt-2 text-foreground/65">
              {copy.trialDescription}
            </p>
            <ul className="mt-3 space-y-2">
              {copy.trialBullets.map((bullet) => (
                <li key={bullet} className="body-sm flex gap-2">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 md:p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" aria-hidden />
              <h4 className="headline-sm">{copy.nextTitle}</h4>
            </div>
            <ol className="mt-3 space-y-2">
              {copy.nextSteps.map((step, index) => (
                <li key={step} className="body-sm flex gap-2.5">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-border bg-background text-xs font-semibold text-primary numeric-tabular">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
