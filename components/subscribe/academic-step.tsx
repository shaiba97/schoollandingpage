"use client";

import * as React from "react";
import { Check, Minus, Plus, Trash2 } from "lucide-react";
import { cn } from "cn";
import { useLandingLocale } from "@/components/landing/locale";
import {
  DEFAULT_GRADE_COUNTS,
  LEVEL_KEYS,
  MAX_GRADES_PER_LEVEL,
  MAX_TRACKS,
  MIN_GRADES_PER_LEVEL,
  SECONDARY_TYPES,
  gradeName,
  gradeNamesFor,
  isGradedLevel,
  type GradedLevelKey,
} from "@/lib/subscribe/constants";
import type {
  FieldErrors,
  StepChangeHandler,
  SubscribeFormState,
} from "@/lib/subscribe/types";
import { FieldError, SelectField, TextField } from "./form-field";

function clampCount(value: number): number {
  return Math.min(MAX_GRADES_PER_LEVEL, Math.max(MIN_GRADES_PER_LEVEL, value));
}

export function AcademicStep({
  form,
  errors,
  onChange,
}: {
  form: SubscribeFormState;
  errors: FieldErrors;
  onChange: StepChangeHandler;
}) {
  const { locale, t } = useLandingLocale();
  const copy = t.subscribe.academic;

  const selectedLevels = LEVEL_KEYS.filter((level) =>
    form.levels.includes(level),
  );
  const selectedGraded = selectedLevels.filter(isGradedLevel);
  const hasSecondary = selectedLevels.includes("SECONDARY");
  const hasNonGraded = selectedLevels.some(
    (level) => level === "UNIVERSITY" || level === "COURSE_CENTER",
  );
  const secondaryCount = clampCount(
    form.gradeCounts.SECONDARY ?? DEFAULT_GRADE_COUNTS.SECONDARY,
  );

  const toggleLevel = (level: (typeof LEVEL_KEYS)[number]) => {
    const selected = form.levels.includes(level);
    const nextLevels = LEVEL_KEYS.filter((key) =>
      key === level ? !selected : form.levels.includes(key),
    );
    const nextGradeCounts = { ...form.gradeCounts };
    const nextTracks = form.tracks;
    let nextTrackStartGrade = form.trackStartGrade;

    if (selected) {
      if (isGradedLevel(level)) delete nextGradeCounts[level];
      if (level === "SECONDARY") {
        onChange({
          levels: nextLevels,
          gradeCounts: nextGradeCounts,
          secondaryTypes: [],
          tracks: [],
          trackStartGrade: 1,
        });
        return;
      }
      onChange({ levels: nextLevels, gradeCounts: nextGradeCounts });
      return;
    }

    if (
      isGradedLevel(level) &&
      nextGradeCounts[level] === undefined
    ) {
      nextGradeCounts[level] = DEFAULT_GRADE_COUNTS[level];
    }
    if (level === "SECONDARY") {
      nextTrackStartGrade = 1;
      onChange({
        levels: nextLevels,
        gradeCounts: nextGradeCounts,
        secondaryTypes: form.secondaryTypes,
        tracks:
          nextTracks.length > 0 ? nextTracks : [{ nameEn: "", nameAr: "" }],
        trackStartGrade: nextTrackStartGrade,
      });
      return;
    }
    onChange({ levels: nextLevels, gradeCounts: nextGradeCounts });
  };

  const setGradeCount = (level: GradedLevelKey, raw: number) => {
    if (!Number.isFinite(raw)) return;
    const count = clampCount(Math.trunc(raw));
    const nextGradeCounts = { ...form.gradeCounts, [level]: count };
    if (level === "SECONDARY" && form.trackStartGrade > count) {
      onChange({ gradeCounts: nextGradeCounts, trackStartGrade: count });
      return;
    }
    onChange({ gradeCounts: nextGradeCounts });
  };

  const toggleSecondaryType = (type: (typeof SECONDARY_TYPES)[number]) => {
    const selected = form.secondaryTypes.includes(type);
    const next = SECONDARY_TYPES.filter((key) =>
      key === type ? !selected : form.secondaryTypes.includes(key),
    );
    onChange({ secondaryTypes: next });
  };

  const updateTrack = (
    index: number,
    patch: Partial<{ nameEn: string; nameAr: string }>,
  ) => {
    const next = form.tracks.map((track, i) =>
      i === index ? { ...track, ...patch } : track,
    );
    onChange({ tracks: next });
  };

  const addTrack = () => {
    if (form.tracks.length >= MAX_TRACKS) return;
    onChange({ tracks: [...form.tracks, { nameEn: "", nameAr: "" }] });
  };

  const removeTrack = (index: number) => {
    if (form.tracks.length <= 1) return;
    onChange({ tracks: form.tracks.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-7">
      <fieldset
        className="min-w-0 border-0 p-0"
        aria-describedby={errors.levels ? "levels-error" : undefined}
      >
        <legend className="label-md text-foreground">{copy.levelsTitle}</legend>
        <p className="body-sm mt-1 text-foreground/55">{copy.levelsHint}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LEVEL_KEYS.map((level) => {
            const checked = form.levels.includes(level);
            const graded = isGradedLevel(level);
            return (
              <label
                key={level}
                className={cn(
                  "relative flex cursor-pointer flex-col rounded-xl border p-4 transition-colors focus-within:ring-4 focus-within:ring-primary/10",
                  checked
                    ? "border-primary bg-accent/50 shadow-[inset_0_0_0_1px_var(--primary)]"
                    : "border-border bg-card hover:border-foreground/25",
                )}
              >
                <input
                  type="checkbox"
                  name="levels"
                  value={level}
                  checked={checked}
                  onChange={() => toggleLevel(level)}
                  className="sr-only"
                />
                <span className="flex items-start justify-between gap-3">
                  <span className="min-w-0">
                    <span className="label-md block">
                      {copy.levels[level]}
                    </span>
                    <span className="body-sm mt-0.5 block text-foreground/55">
                      {copy.levelDescriptions[level]}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                      checked
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-foreground/25 bg-card",
                    )}
                  >
                    {checked ? <Check className="size-3.5" /> : null}
                  </span>
                </span>
                {graded && checked ? (
                  <span className="mt-2.5 inline-flex w-fit items-center rounded-full bg-card px-2.5 py-1 text-xs font-medium text-primary shadow-sm">
                    {copy.gradeCount(
                      form.gradeCounts[level] ?? DEFAULT_GRADE_COUNTS[level],
                    )}
                  </span>
                ) : null}
              </label>
            );
          })}
        </div>
        <div className="mt-2 empty:hidden">
          <FieldError id="levels-error" error={errors.levels} />
        </div>
        {hasNonGraded ? (
          <p className="body-sm mt-3 text-foreground/55">
            {copy.nonGradedNote}
          </p>
        ) : null}
      </fieldset>

      {selectedGraded.length > 0 ? (
        <section className="space-y-3 border-t border-border/70 pt-7">
          <div>
            <h3 className="headline-sm">{copy.gradesTitle}</h3>
            <p className="body-sm mt-1 text-foreground/55">{copy.gradesHint}</p>
          </div>
          <div className="divide-y divide-border/70 overflow-hidden rounded-xl border border-border bg-background/60">
            {selectedGraded.map((level) => {
              const count =
                form.gradeCounts[level] ?? DEFAULT_GRADE_COUNTS[level];
              const levelLabel = copy.levels[level];
              return (
                <div
                  key={level}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="label-md">{levelLabel}</p>
                    <p className="body-sm mt-0.5 text-foreground/55">
                      {gradeName(1, locale)} – {gradeName(count, locale)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setGradeCount(level, count - 1)}
                      disabled={count <= MIN_GRADES_PER_LEVEL}
                      aria-label={copy.decrease(levelLabel)}
                      className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border disabled:hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
                    >
                      <Minus className="size-4" aria-hidden />
                    </button>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={MIN_GRADES_PER_LEVEL}
                      max={MAX_GRADES_PER_LEVEL}
                      step={1}
                      value={count}
                      onChange={(event) => {
                        const parsed = Number.parseInt(event.target.value, 10);
                        if (!Number.isNaN(parsed)) setGradeCount(level, parsed);
                      }}
                      aria-label={`${copy.levels[level]} — ${copy.gradesTitle}`}
                      className="h-9 w-14 rounded-lg border border-input bg-card text-center text-sm font-semibold text-foreground outline-none transition-[border-color,box-shadow] focus:border-primary focus:ring-4 focus:ring-primary/10 numeric-tabular"
                    />
                    <button
                      type="button"
                      onClick={() => setGradeCount(level, count + 1)}
                      disabled={count >= MAX_GRADES_PER_LEVEL}
                      aria-label={copy.increase(levelLabel)}
                      className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border disabled:hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
                    >
                      <Plus className="size-4" aria-hidden />
                    </button>
                  </div>
                  <div className="w-full empty:hidden">
                    <FieldError error={errors[`gradeCounts.${level}`]} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {selectedGraded.length > 0 ? (
        <section className="rounded-xl border border-dashed border-border bg-card p-4 md:p-5">
          <h3 className="label-sm text-foreground/60">
            {copy.gradesPreview}
          </h3>
          <div className="mt-3 space-y-3">
            {selectedGraded.map((level) => {
              const counts =
                form.gradeCounts[level] === undefined
                  ? {
                      ...form.gradeCounts,
                      [level]: DEFAULT_GRADE_COUNTS[level],
                    }
                  : form.gradeCounts;
              const resolved = gradeNamesFor(level, counts, locale);
              return (
                <div
                  key={level}
                  className="flex flex-col gap-2 sm:flex-row sm:items-start"
                >
                  <span className="label-md w-32 shrink-0 pt-1 text-foreground/70">
                    {copy.levels[level]}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {resolved.map((name) => (
                      <span
                        key={name}
                        className="inline-flex items-center rounded-md border border-border bg-background px-2 py-1 text-xs font-medium text-foreground/75"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {hasSecondary ? (
        <section className="space-y-6 rounded-xl border border-border bg-background/50 p-4 md:p-6">
          <div>
            <h3 className="headline-sm">{copy.secondaryTitle}</h3>
          </div>

          <fieldset
            className="min-w-0 border-0 p-0"
            aria-describedby={
              errors.secondaryTypes ? "secondaryTypes-error" : undefined
            }
          >
            <legend className="label-md text-foreground">
              {copy.secondaryTypes}
            </legend>
            <p className="body-sm mt-1 text-foreground/55">
              {copy.secondaryTypesHint}
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {SECONDARY_TYPES.map((type) => {
                const checked = form.secondaryTypes.includes(type);
                return (
                  <label
                    key={type}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 transition-colors focus-within:ring-4 focus-within:ring-primary/10",
                      checked
                        ? "border-primary bg-card text-foreground shadow-[inset_0_0_0_1px_var(--primary)]"
                        : "border-border bg-card hover:border-foreground/25",
                    )}
                  >
                    <input
                      type="checkbox"
                      name="secondaryTypes"
                      value={type}
                      checked={checked}
                      onChange={() => toggleSecondaryType(type)}
                      className="sr-only"
                    />
                    <span className="label-md">
                      {copy.secondaryTypesLabels[type]}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-4.5 shrink-0 items-center justify-center rounded-md border transition-colors",
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-foreground/25 bg-card",
                      )}
                    >
                      {checked ? <Check className="size-3" /> : null}
                    </span>
                  </label>
                );
              })}
            </div>
            <div className="mt-2 empty:hidden">
              <FieldError id="secondaryTypes-error" error={errors.secondaryTypes} />
            </div>
          </fieldset>

          <div className="max-w-xs">
            <SelectField
              id="trackStartGrade"
              label={copy.trackStartGrade}
              value={String(
                Math.min(
                  Math.max(1, form.trackStartGrade),
                  secondaryCount,
                ),
              )}
              onChange={(value) =>
                onChange({ trackStartGrade: Number(value) })
              }
              options={Array.from({ length: secondaryCount }, (_, index) => {
                const grade = index + 1;
                return { value: String(grade), label: gradeName(grade, locale) };
              })}
              error={errors.trackStartGrade}
            />
          </div>

          <div className="border-t border-border/70 pt-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="label-md text-foreground">{copy.tracks}</h4>
                <p className="body-sm mt-1 text-foreground/55">
                  {copy.tracksHint}
                </p>
              </div>
              <span className="body-sm shrink-0 text-foreground/45">
                {copy.trackLimit}
              </span>
            </div>

            <div className="mt-3 space-y-3">
              {form.tracks.map((track, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border bg-card p-3 md:p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="label-sm text-foreground/60">
                      {copy.trackNumber(index)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeTrack(index)}
                      disabled={form.tracks.length <= 1}
                      aria-label={`${copy.removeTrack} ${index + 1}`}
                      className="inline-flex size-8 items-center justify-center rounded-lg text-foreground/50 transition-colors hover:bg-muted hover:text-destructive disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <TextField
                      id={`track-en-${index}`}
                      label={copy.trackEn}
                      value={track.nameEn}
                      onChange={(value) => updateTrack(index, { nameEn: value })}
                      placeholder={copy.trackEnPh}
                      dir="ltr"
                      maxLength={80}
                    />
                    <TextField
                      id={`track-ar-${index}`}
                      label={copy.trackAr}
                      value={track.nameAr}
                      onChange={(value) => updateTrack(index, { nameAr: value })}
                      placeholder={copy.trackArPh}
                      dir="rtl"
                      maxLength={80}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 empty:hidden">
              <FieldError error={errors.tracks} />
            </div>
            <button
              type="button"
              onClick={addTrack}
              disabled={form.tracks.length >= MAX_TRACKS}
              className="mt-3 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-dashed border-foreground/25 bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-foreground/25 disabled:hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
            >
              <Plus className="size-4" aria-hidden />
              {copy.addTrack}
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
