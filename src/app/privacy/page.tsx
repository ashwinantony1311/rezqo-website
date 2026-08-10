import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacyPolicy } from "@/content/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Resqo Privacy Policy v1.0 — how we collect, use, and protect information in the Resqo app.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title={privacyPolicy.title}
      meta={[
        `Version: ${privacyPolicy.version}`,
        `Effective Date: ${privacyPolicy.effectiveDate}`,
        `Last Updated: ${privacyPolicy.lastUpdated}`,
      ]}
      sections={privacyPolicy.sections}
    />
  );
}
