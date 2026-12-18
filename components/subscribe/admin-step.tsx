"use client";

import * as React from "react";
import { Check, Eye, EyeOff } from "lucide-react";
import { cn } from "cn";
import { useLandingLocale } from "@/components/landing/locale";
import type {
  FieldErrors,
  StepChangeHandler,
  SubscribeFormState,
  SubscribeStepIndex,
} from "@/lib/subscribe/types";
import { TextField } from "./form-field";
import { Review } from "./review";

export function AdminStep({
  form,
  errors,
  onChange,
  onEdit,
}: {
  form: SubscribeFormState;
  errors: FieldErrors;
  onChange: StepChangeHandler;
  onEdit: (step: SubscribeStepIndex) => void;
}) {
  const { t } = useLandingLocale();
  const copy = t.subscribe.admin;
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);

  const password = form.adminPassword;
  const rules: { key: keyof typeof copy.rules; ok: boolean }[] = [
    {
      key: "length",
      ok: password.length >= 8 && password.length <= 100,
    },
    {
      key: "mixed",
      ok: /[A-Za-z]/.test(password) && /\d/.test(password),
    },
    {
      key: "noSpaces",
      ok: password.length > 0 && password === password.trim(),
    },
    {
      key: "match",
      ok: password.length > 0 && form.confirmPassword === password,
    },
  ];

  const toggleButtonClass =
    "inline-flex size-8 items-center justify-center rounded-lg text-foreground/50 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/10";

  return (
    <div className="space-y-8">
      <section className="space-y-5">
        <div>
          <h3 className="headline-sm">{copy.accountTitle}</h3>
          <p className="body-sm mt-1 text-foreground/55">{copy.accountHint}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <TextField
            id="adminName"
            label={copy.name}
            value={form.adminName}
            onChange={(value) => onChange({ adminName: value })}
            placeholder={copy.namePh}
            autoComplete="name"
            maxLength={150}
            error={errors.adminName}
          />
          <TextField
            id="adminEmail"
            label={`${copy.email} (${t.subscribe.school.optional})`}
            value={form.adminEmail}
            onChange={(value) => onChange({ adminEmail: value })}
            placeholder={copy.emailPh}
            type="email"
            dir="ltr"
            autoComplete="email"
            inputMode="email"
            maxLength={320}
            hint={copy.emailHint}
            error={errors.adminEmail}
          />
          <TextField
            id="adminPhone"
            label={`${copy.phone} (${t.subscribe.school.optional})`}
            value={form.adminPhone}
            onChange={(value) => onChange({ adminPhone: value })}
            placeholder={copy.phonePh}
            type="tel"
            dir="ltr"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            hint={copy.phoneHint}
            error={errors.adminPhone}
          />
          <div className="hidden md:block" aria-hidden />
          <TextField
            id="adminPassword"
            label={copy.password}
            value={form.adminPassword}
            onChange={(value) => onChange({ adminPassword: value })}
            placeholder={copy.passwordPh}
            type={showPassword ? "text" : "password"}
            dir="ltr"
            autoComplete="new-password"
            maxLength={100}
            error={errors.adminPassword}
            trailing={
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={
                  showPassword ? copy.hidePassword : copy.showPassword
                }
                aria-pressed={showPassword}
                className={toggleButtonClass}
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden />
                ) : (
                  <Eye className="size-4" aria-hidden />
                )}
              </button>
            }
          />
          <TextField
            id="confirmPassword"
            label={copy.confirmPassword}
            value={form.confirmPassword}
            onChange={(value) => onChange({ confirmPassword: value })}
            placeholder={copy.confirmPasswordPh}
            type={showConfirm ? "text" : "password"}
            dir="ltr"
            autoComplete="new-password"
            maxLength={100}
            error={errors.confirmPassword}
            trailing={
              <button
                type="button"
                onClick={() => setShowConfirm((value) => !value)}
                aria-label={showConfirm ? copy.hidePassword : copy.showPassword}
                aria-pressed={showConfirm}
                className={toggleButtonClass}
              >
                {showConfirm ? (
                  <EyeOff className="size-4" aria-hidden />
                ) : (
                  <Eye className="size-4" aria-hidden />
                )}
              </button>
            }
          />
        </div>

        <div className="rounded-xl border border-border bg-background/60 p-4">
          <h4 className="label-sm text-foreground/60">{copy.rulesTitle}</h4>
          <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {rules.map((rule) => (
              <li
                key={rule.key}
                className={cn(
                  "body-sm flex items-center gap-2",
                  rule.ok ? "text-primary" : "text-foreground/50",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                    rule.ok
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-foreground/20 bg-card",
                  )}
                >
                  {rule.ok ? <Check className="size-2.5" /> : null}
                </span>
                {copy.rules[rule.key]}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="border-t border-border/70 pt-8">
        <Review form={form} onEdit={onEdit} />
      </div>
    </div>
  );
}
