"use client";

import * as React from "react";
import {
  Check,
  CheckCircle2,
  CircleAlert,
  Loader2,
  X,
} from "lucide-react";
import { cn } from "cn";
import { useLandingLocale } from "@/components/landing/locale";
import {
  MARKETS,
  SCHOOL_TYPES,
  marketByIso,
} from "@/lib/subscribe/constants";
import { resolveErrorText } from "@/lib/subscribe/errors";
import { sanitizeSlugInput, slugify } from "@/lib/subscribe/slug";
import type { FieldErrors, StepChangeHandler } from "@/lib/subscribe/types";
import type { SubscribeFormState } from "@/lib/subscribe/types";
import type { SlugStatus } from "@/lib/subscribe/use-slug-availability";
import {
  FieldError,
  SelectField,
  TextField,
  controlClass,
} from "./form-field";

function FormSection({
  title,
  children,
  first = false,
}: {
  title: string;
  children: React.ReactNode;
  first?: boolean;
}) {
  return (
    <section className={cn("space-y-5", !first && "border-t border-border/70 pt-7")}>
      <h3 className="headline-sm">{title}</h3>
      {children}
    </section>
  );
}

export function SchoolInfoStep({
  form,
  errors,
  onChange,
  slugStatus,
}: {
  form: SubscribeFormState;
  errors: FieldErrors;
  onChange: StepChangeHandler;
  slugStatus: SlugStatus;
}) {
  const { locale, t } = useLandingLocale();
  const copy = t.subscribe.school;
  const [slugTouched, setSlugTouched] = React.useState(
    () => form.slug.length > 0 && form.slug !== slugify(form.name),
  );

  const optional = (label: string) => `${label} (${copy.optional})`;

  const handleNameChange = (value: string) => {
    if (slugTouched) {
      onChange({ name: value });
      return;
    }
    onChange({ name: value, slug: slugify(value) });
  };

  const handleSlugChange = (value: string) => {
    const sanitized = sanitizeSlugInput(value);
    setSlugTouched(sanitized.length > 0);
    onChange({ slug: sanitized });
  };

  const slug = form.slug.trim();
  const slugError = resolveErrorText(errors.slug, t.subscribe);
  const statusText: Partial<Record<SlugStatus, string>> = {
    checking: copy.slugChecking,
    available: copy.slugAvailable,
    taken: copy.slugTaken,
    invalid: copy.slugInvalid,
    reserved: copy.slugReserved,
    error: copy.slugCheckFailed,
  };
  const visibleStatus = slug.length > 0 && !slugError ? slugStatus : "idle";
  const statusMessage = visibleStatus === "idle" ? undefined : statusText[visibleStatus];
  const statusTone =
    visibleStatus === "available"
      ? "text-primary"
      : visibleStatus === "taken" || visibleStatus === "invalid" || visibleStatus === "reserved"
        ? "text-destructive"
        : visibleStatus === "error"
          ? "text-amber-700"
          : "text-foreground/50";

  const market = marketByIso(form.countryCode);
  const countryOptions = MARKETS.map((item) => ({
    value: item.iso,
    label: locale === "ar" ? item.country.ar : item.country.en,
  })).sort((left, right) =>
    left.label.localeCompare(right.label, locale === "ar" ? "ar" : "en"),
  );

  return (
    <div className="space-y-7">
      <FormSection title={copy.identity} first>
        <div className="grid gap-4 md:grid-cols-2">
          <TextField
            id="name"
            label={copy.name}
            value={form.name}
            onChange={handleNameChange}
            placeholder={copy.namePh}
            autoComplete="organization"
            maxLength={200}
            error={errors.name}
          />
          <TextField
            id="nameAr"
            label={optional(copy.nameAr)}
            value={form.nameAr}
            onChange={(value) => onChange({ nameAr: value })}
            placeholder={copy.nameArPh}
            dir="rtl"
            maxLength={200}
            error={errors.nameAr}
          />
        </div>

        <fieldset
          className="min-w-0 border-0 p-0"
          aria-describedby={errors.schoolType ? "schoolType-error" : undefined}
        >
          <legend className="label-md mb-2.5 text-foreground">
            {copy.schoolType}
          </legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {SCHOOL_TYPES.map((type) => {
              const checked = form.schoolType === type;
              return (
                <label
                  key={type}
                  className={cn(
                    "relative flex cursor-pointer flex-col gap-1 rounded-xl border p-4 transition-colors focus-within:ring-4 focus-within:ring-primary/10",
                    checked
                      ? "border-primary bg-accent/60 shadow-[inset_0_0_0_1px_var(--primary)]"
                      : "border-border bg-card hover:border-foreground/25",
                  )}
                >
                  <input
                    type="radio"
                    name="schoolType"
                    value={type}
                    checked={checked}
                    onChange={() => onChange({ schoolType: type })}
                    className="sr-only"
                  />
                  <span className="flex items-center justify-between gap-2">
                    <span className="label-md">{copy.schoolTypes[type]}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-foreground/25 bg-card",
                      )}
                    >
                      {checked ? <Check className="size-3" /> : null}
                    </span>
                  </span>
                  <span className="body-sm text-foreground/55">
                    {copy.schoolTypesHint[type]}
                  </span>
                </label>
              );
            })}
          </div>
          <FieldError id="schoolType-error" error={errors.schoolType} />
        </fieldset>
      </FormSection>

      <FormSection title={copy.webAddress}>
        <div className="space-y-1.5">
          <label htmlFor="slug" className="label-md block text-foreground">
            {copy.slug}
          </label>
          <div className="relative">
            <input
              id="slug"
              name="slug"
              type="text"
              value={form.slug}
              onChange={(event) => handleSlugChange(event.target.value)}
              placeholder="al-noor-academy"
              dir="ltr"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={60}
              aria-invalid={slugError ? true : undefined}
              aria-describedby={
                [
                  slugError ? "slug-error" : null,
                  statusMessage ? "slug-status" : null,
                  "slug-hint",
                ]
                  .filter(Boolean)
                  .join(" ") || undefined
              }
              className={cn(controlClass(Boolean(slugError)), "pe-11 numeric-tabular")}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 end-3.5 flex items-center"
            >
              {slug.length > 0 && slugStatus === "checking" ? (
                <Loader2 className="size-4 animate-spin text-foreground/40" />
              ) : null}
              {slug.length > 0 && slugStatus === "available" ? (
                <CheckCircle2 className="size-4 text-primary" />
              ) : null}
              {slug.length > 0 &&
              (slugStatus === "taken" ||
                slugStatus === "invalid" ||
                slugStatus === "reserved") ? (
                <X className="size-4 text-destructive" />
              ) : null}
              {slug.length > 0 && slugStatus === "error" ? (
                <CircleAlert className="size-4 text-amber-600" />
              ) : null}
            </span>
          </div>
          <div aria-live="polite">
            {slugError ? (
              <p id="slug-error" className="body-sm font-medium text-destructive">
                {slugError}
              </p>
            ) : statusMessage ? (
              <p id="slug-status" className={cn("body-sm font-medium", statusTone)}>
                {statusMessage}
              </p>
            ) : null}
          </div>
          <p id="slug-hint" className="body-sm text-foreground/55">
            {copy.slugHint}
          </p>
        </div>
      </FormSection>

      <FormSection title={copy.contact}>
        <div className="grid gap-4 md:grid-cols-2">
          <SelectField
            id="countryCode"
            label={copy.country}
            value={form.countryCode}
            onChange={(value) => onChange({ countryCode: value })}
            options={countryOptions}
            placeholder={copy.countryPh}
            hint={
              market
                ? copy.currencyHint(market.currency.en, market.currency.code)
                : undefined
            }
            error={errors.country}
          />
          <TextField
            id="city"
            label={optional(copy.city)}
            value={form.city}
            onChange={(value) => onChange({ city: value })}
            placeholder={copy.cityPh}
            autoComplete="address-level2"
            maxLength={100}
            error={errors.city}
          />
          <TextField
            id="addressLine"
            label={optional(copy.addressLine)}
            value={form.addressLine}
            onChange={(value) => onChange({ addressLine: value })}
            placeholder={copy.addressLinePh}
            autoComplete="street-address"
            maxLength={200}
            error={errors.addressLine}
            className="md:col-span-2"
          />
          <TextField
            id="registrationNo"
            label={optional(copy.registrationNo)}
            value={form.registrationNo}
            onChange={(value) => onChange({ registrationNo: value })}
            placeholder={copy.registrationNoPh}
            maxLength={60}
            error={errors.registrationNo}
          />
          <div className="hidden md:block" aria-hidden />
          <TextField
            id="email"
            label={`${copy.email} (${copy.optional})`}
            value={form.email}
            onChange={(value) => onChange({ email: value })}
            placeholder={copy.emailPh}
            type="email"
            dir="ltr"
            autoComplete="email"
            inputMode="email"
            maxLength={320}
            error={errors.email}
          />
          <TextField
            id="phone"
            label={`${copy.phone} (${copy.optional})`}
            hint={copy.phoneHint}
            value={form.phone}
            onChange={(value) => onChange({ phone: value })}
            placeholder={copy.phonePh}
            type="tel"
            dir="ltr"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            error={errors.phone}
          />
        </div>
      </FormSection>

      <FormSection title={copy.online}>
        <div className="grid gap-4 md:grid-cols-2">
          <TextField
            id="websiteUrl"
            label={optional(copy.websiteUrl)}
            value={form.websiteUrl}
            onChange={(value) => onChange({ websiteUrl: value })}
            placeholder={copy.websiteUrlPh}
            type="url"
            dir="ltr"
            autoComplete="url"
            inputMode="url"
            maxLength={500}
            error={errors.websiteUrl}
          />
          <TextField
            id="logoUrl"
            label={optional(copy.logoUrl)}
            value={form.logoUrl}
            onChange={(value) => onChange({ logoUrl: value })}
            placeholder={copy.logoUrlPh}
            type="url"
            dir="ltr"
            inputMode="url"
            maxLength={500}
            error={errors.logoUrl}
          />
        </div>
      </FormSection>
    </div>
  );
}
