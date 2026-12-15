"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Globe, School, ShieldCheck } from "lucide-react";
import { useLandingLocale } from "@/components/landing/locale";

export function SubscribeHeader() {
  const { locale, setLocale, t } = useLandingLocale();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 md:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <School className="size-5" aria-hidden />
          </span>
          <span className="headline-sm">{t.brandName}</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocale(locale === "ar" ? "en" : "ar")}
            aria-label={t.langToggleAria}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
          >
            <Globe className="size-4" aria-hidden />
            {t.langToggleLabel}
          </button>
          <Link
            href="/"
            className="hidden h-9 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 sm:inline-flex"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
            {t.subscribe.backToSite}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SubscribeFooter() {
  const { t } = useLandingLocale();

  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-foreground/55 md:flex-row md:px-8">
        <p>{t.subscribe.footerRights}</p>
        <p className="inline-flex items-center gap-1.5">
          <ShieldCheck className="size-3.5" aria-hidden />
          {t.subscribe.secureNote}
        </p>
      </div>
    </footer>
  );
}
