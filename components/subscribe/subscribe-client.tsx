"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Loader2,
} from "lucide-react";
import { DirectionProvider } from "@/components/ui/direction";
import {
  LandingLocaleProvider,
  useLandingLocale,
} from "@/components/landing/locale";
import {
  OnboardingApiError,
  buildAdminLoginUrl,
  createIdempotencyKey,
  submitOnboarding,
} from "@/lib/subscribe/api";
import { mapSubmitError, resolveErrorText } from "@/lib/subscribe/errors";
import {
  INITIAL_SUBSCRIBE_FORM,
  SUBSCRIBE_STEPS,
  type FieldErrors,
  type OnboardingResult,
  type StepChangeHandler,
  type SubscribeFormState,
  type SubscribeStepIndex,
} from "@/lib/subscribe/types";
import { useSlugAvailability } from "@/lib/subscribe/use-slug-availability";
import {
  buildOnboardingPayload,
  clearErrorsForPatch,
  validateStep,
} from "@/lib/subscribe/validation";
import { AcademicStep } from "./academic-step";
import { AdminStep } from "./admin-step";
import { SchoolInfoStep } from "./school-info-step";
import { Stepper } from "./stepper";
import { SubscribeFooter, SubscribeHeader } from "./subscribe-chrome";

const SCHOOL_ERROR_FIELDS = new Set([
  "name",
  "nameAr",
  "slug",
  "schoolType",
  "countryCode",
  "email",
  "phone",
  "addressLine",
  "city",
  "registrationNo",
  "logoUrl",
  "websiteUrl",
]);

const ACADEMIC_ERROR_FIELDS = new Set([
  "levels",
  "secondaryTypes",
  "trackStartGrade",
  "tracks",
]);

const ADMIN_ERROR_FIELDS = new Set([
  "adminName",
  "adminEmail",
  "adminPhone",
  "adminPassword",
  "confirmPassword",
]);

function firstStepWithErrors(errors: FieldErrors): SubscribeStepIndex | null {
  const keys = Object.keys(errors);
  if (keys.length === 0) return null;
  if (keys.some((key) => SCHOOL_ERROR_FIELDS.has(key))) return 0;
  if (
    keys.some(
      (key) =>
        ACADEMIC_ERROR_FIELDS.has(key) || key.startsWith("gradeCounts."),
    )
  ) {
    return 1;
  }
  if (keys.some((key) => ADMIN_ERROR_FIELDS.has(key))) return 2;
  return null;
}

export function SubscribePage() {
  return (
    <LandingLocaleProvider>
      <SubscribeShell />
    </LandingLocaleProvider>
  );
}

function SubscribeShell() {
  const { dir, locale } = useLandingLocale();

  return (
    <DirectionProvider direction={dir}>
      <div
        dir={dir}
        lang={locale}
        className="subscribe-theme relative isolate flex min-h-screen flex-col overflow-x-clip"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(ellipse_at_top,rgba(0,110,45,0.10),transparent_62%)]"
        />
        <SubscribeHeader />
        <main className="flex-1">
          <SubscribeWizard />
        </main>
        <SubscribeFooter />
      </div>
    </DirectionProvider>
  );
}

function SubscribeWizard() {
  const { t } = useLandingLocale();
  const [form, setForm] = React.useState<SubscribeFormState>(
    INITIAL_SUBSCRIBE_FORM,
  );
  const [step, setStep] = React.useState<SubscribeStepIndex>(0);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [result, setResult] = React.useState<OnboardingResult | null>(null);
  const slugCheck = useSlugAvailability(form.slug);
  const attemptRef = React.useRef<{ signature: string; key: string } | null>(
    null,
  );
  const firstRenderRef = React.useRef(true);

  React.useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  React.useEffect(() => {
    if (!result) return;
    const target = buildAdminLoginUrl({
      adminEmail: result.adminEmail,
      adminPhone: result.adminPhone,
      tenantId: result.tenantId,
    });
    const timer = window.setTimeout(() => {
      window.location.assign(target);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [result]);

  const handleChange = React.useCallback<StepChangeHandler>((patch) => {
    setForm((previous) => ({ ...previous, ...patch }));
    setErrors((previous) => clearErrorsForPatch(previous, patch));
    setFormError(null);
  }, []);

  if (result) {
    return (
      <SuccessPanel result={result} schoolName={form.name.trim()} />
    );
  }

  const stepCopy = t.subscribe.steps[SUBSCRIBE_STEPS[step]];
  const isLastStep = step === 2;

  const validateCurrentStep = async (): Promise<FieldErrors> => {
    const nextErrors = validateStep(step, form);
    if (step === 0 && Object.keys(nextErrors).length === 0) {
      const status =
        slugCheck.status === "checking" || slugCheck.status === "idle"
          ? await slugCheck.checkNow()
          : slugCheck.status;
      if (status === "taken") nextErrors.slug = "slugTaken";
      else if (status === "reserved") nextErrors.slug = "slugReserved";
      else if (status === "invalid") nextErrors.slug = "slug";
    }
    return nextErrors;
  };

  const handleNext = async () => {
    if (submitting) return;
    setFormError(null);

    const nextErrors = await validateCurrentStep();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});

    if (step < 2) {
      setStep((step + 1) as SubscribeStepIndex);
      return;
    }

    const payload = buildOnboardingPayload(form);
    const signature = JSON.stringify(payload);
    if (!attemptRef.current || attemptRef.current.signature !== signature) {
      attemptRef.current = { signature, key: createIdempotencyKey() };
    }

    setSubmitting(true);
    try {
      const response = await submitOnboarding(payload, attemptRef.current.key);
      setResult(response);
    } catch (error) {
      if (error instanceof OnboardingApiError) {
        const view = mapSubmitError({
          status: error.status,
          message: error.message,
          fieldErrors: error.fieldErrors,
        });
        setErrors(view.errors);
        setFormError(view.formError);
        if (view.formError === "idempotencyMismatch") {
          attemptRef.current = null;
        }
        const targetStep = firstStepWithErrors(view.errors);
        if (targetStep !== null && targetStep !== 2) setStep(targetStep);
      } else {
        setFormError("generic");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void handleNext();
  };

  const handleBack = () => {
    if (submitting) return;
    setErrors({});
    setFormError(null);
    setStep((previous) =>
      previous > 0 ? ((previous - 1) as SubscribeStepIndex) : 0,
    );
  };

  const handleStepSelect = (index: number) => {
    if (submitting || index >= step) return;
    setErrors({});
    setFormError(null);
    setStep(index as SubscribeStepIndex);
  };

  const handleEdit = (target: SubscribeStepIndex) => {
    if (submitting) return;
    setErrors({});
    setFormError(null);
    setStep(target);
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 md:px-8 md:py-16">
      <div className="mb-8 md:mb-10">
        <span className="label-sm inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card px-3 py-1.5 text-primary shadow-sm">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden />
          {t.subscribe.trialBadge}
        </span>
        <h1 className="headline-xl mt-5 max-w-2xl">{t.subscribe.title}</h1>
        <p className="body-lg mt-4 max-w-2xl text-foreground/60">
          {t.subscribe.description}
        </p>
      </div>

      <div className="mb-6">
        <Stepper
          current={step}
          onSelect={handleStepSelect}
          disabled={submitting}
        />
      </div>

      <form onSubmit={handleSubmit} noValidate aria-busy={submitting}>
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_60px_-30px_rgba(0,0,0,0.18)]">
          <div className="border-b border-border px-5 py-5 md:px-8 md:py-6">
            <p className="label-sm text-primary">
              {t.subscribe.stepOf(step + 1, 3)}
            </p>
            <h2 className="headline-md mt-1.5">{stepCopy.title}</h2>
            <p className="body-sm mt-1.5 max-w-2xl text-foreground/60">
              {stepCopy.description}
            </p>
          </div>

          <div className="px-5 pb-3 pt-6 md:px-8 md:pb-4 md:pt-8">
            <fieldset
              disabled={submitting}
              className="m-0 min-w-0 border-0 p-0"
            >
              {step === 0 ? (
                <SchoolInfoStep
                  form={form}
                  errors={errors}
                  onChange={handleChange}
                  slugStatus={slugCheck.status}
                />
              ) : null}
              {step === 1 ? (
                <AcademicStep
                  form={form}
                  errors={errors}
                  onChange={handleChange}
                />
              ) : null}
              {step === 2 ? (
                <AdminStep
                  form={form}
                  errors={errors}
                  onChange={handleChange}
                  onEdit={handleEdit}
                />
              ) : null}
            </fieldset>
          </div>

          {formError ? (
            <div className="px-5 pt-3 md:px-8">
              <div
                role="alert"
                className="body-sm flex items-start gap-2.5 rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 font-medium text-destructive"
              >
                <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>{resolveErrorText(formError, t.subscribe)}</span>
              </div>
            </div>
          ) : null}

          <div className="mt-5 flex flex-col-reverse gap-3 border-t border-border bg-background/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
            <div>
              {step > 0 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={submitting}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
                >
                  <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
                  {t.subscribe.actions.back}
                </button>
              ) : null}
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  {t.subscribe.actions.submitting}
                </>
              ) : (
                <>
                  {isLastStep
                    ? t.subscribe.actions.submit
                    : t.subscribe.actions.next}
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      <p className="body-sm mt-4 text-center text-foreground/45">
        {t.subscribe.secureNote}
      </p>
    </div>
  );
}

function SuccessPanel({
  result,
  schoolName,
}: {
  result: OnboardingResult;
  schoolName: string;
}) {
  const { t } = useLandingLocale();
  const target = buildAdminLoginUrl({
    adminEmail: result.adminEmail,
    adminPhone: result.adminPhone,
    tenantId: result.tenantId,
  });

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 md:px-8 md:py-24">
      <div
        aria-live="polite"
        className="rounded-2xl border border-border bg-card p-8 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_60px_-30px_rgba(0,0,0,0.18)] md:p-12"
      >
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent text-primary ring-8 ring-accent/50">
          <CheckCircle2 className="size-8" aria-hidden />
        </div>
        <h1 className="headline-lg mt-6">{t.subscribe.success.title}</h1>
        <p className="body-lg mx-auto mt-3 max-w-md text-foreground/60">
          {t.subscribe.success.description(schoolName)}
        </p>
        <div className="body-sm mt-6 inline-flex items-center gap-2 rounded-full bg-background px-3 py-1.5 text-foreground/60">
          <Loader2 className="size-4 animate-spin text-primary" aria-hidden />
          {t.subscribe.success.redirecting}
        </div>
        <div className="mt-8">
          <a
            href={target}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
          >
            {t.subscribe.success.manual}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </a>
        </div>
        <p className="body-sm mt-3 text-foreground/45">
          {t.subscribe.success.fallbackHint}
        </p>
      </div>
    </div>
  );
}
