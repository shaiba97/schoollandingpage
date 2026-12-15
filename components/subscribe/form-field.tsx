"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "cn";
import { useLandingLocale } from "@/components/landing/locale";
import { resolveErrorText } from "@/lib/subscribe/errors";

export function controlClass(hasError: boolean): string {
  return cn(
    "block h-11 w-full rounded-xl border bg-card px-3.5 text-sm text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.03)] outline-none transition-[border-color,box-shadow] placeholder:text-foreground/35 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60",
    hasError ? "border-destructive focus:border-destructive focus:ring-destructive/10" : "border-input",
  );
}

export function FieldError({
  id,
  error,
}: {
  id?: string;
  error?: string;
}) {
  const { t } = useLandingLocale();
  const message = resolveErrorText(error, t.subscribe);
  if (!message) return null;
  return (
    <p id={id} className="body-sm font-medium text-destructive">
      {message}
    </p>
  );
}

type TextFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "url" | "password";
  dir?: "ltr" | "rtl";
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
  trailing?: React.ReactNode;
  className?: string;
};

export function TextField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  placeholder,
  type = "text",
  dir,
  autoComplete,
  inputMode,
  maxLength,
  trailing,
  className,
}: TextFieldProps) {
  const { t } = useLandingLocale();
  const message = resolveErrorText(error, t.subscribe);
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [message ? errorId : null, !message && hint ? hintId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={id} className="label-md block text-foreground">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          dir={dir}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          aria-invalid={message ? true : undefined}
          aria-describedby={describedBy}
          className={cn(controlClass(Boolean(message)), trailing && "pe-11")}
        />
        {trailing && (
          <div className="absolute inset-y-0 end-0 flex items-center pe-1.5">
            {trailing}
          </div>
        )}
      </div>
      {message ? (
        <p id={errorId} className="body-sm font-medium text-destructive">
          {message}
        </p>
      ) : hint ? (
        <p id={hintId} className="body-sm text-foreground/55">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type SelectOption = { value: string; label: string };

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  error?: string;
  hint?: string;
  placeholder?: string;
  className?: string;
};

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  error,
  hint,
  placeholder,
  className,
}: SelectFieldProps) {
  const { t } = useLandingLocale();
  const message = resolveErrorText(error, t.subscribe);
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [message ? errorId : null, !message && hint ? hintId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={id} className="label-md block text-foreground">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={message ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            controlClass(Boolean(message)),
            "cursor-pointer appearance-none pe-10",
            !value && "text-foreground/40",
          )}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute inset-y-0 end-3.5 my-auto size-4 text-foreground/40"
          aria-hidden
        />
      </div>
      {message ? (
        <p id={errorId} className="body-sm font-medium text-destructive">
          {message}
        </p>
      ) : hint ? (
        <p id={hintId} className="body-sm text-foreground/55">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
