import type { Metadata } from "next";
import { SubscribePage } from "@/components/subscribe/subscribe-client";

export const metadata: Metadata = {
  title: "Start your 14-day free trial — Madar",
  description:
    "Set up your school, academic structure, and administrator in three steps and start a 14-day free trial.",
};

export default function Page() {
  return <SubscribePage />;
}
