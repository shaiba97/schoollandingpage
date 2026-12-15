import type { Metadata } from "next";
import {
  Roboto,
  Geist_Mono,
  Cairo,
  IBM_Plex_Sans,
  Inter,
} from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

const roboto = Roboto({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Arabic UI face. Loaded next to the Latin sans so the [dir="rtl"] rule in
// globals.css can switch fonts per language without affecting Latin pages.
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
});

// Faces reserved for the /subscribe wizard (scoped via .subscribe-theme).
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Madar — The Next-Generation Multi-Tenant School ERP Suite",
  description:
    "Unified administration, examinations, finance, payroll, and transport for modern educational institutions. Role-gated portals, GCC compliance, real-time sync.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${geistMono.variable} ${cairo.variable} ${plexSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
