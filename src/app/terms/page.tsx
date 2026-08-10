import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { termsAndConditions } from "@/content/terms";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Resqo Terms & Conditions v1.0 — rules governing use of the Resqo ambulance booking platform.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title={termsAndConditions.title}
      meta={[`Version: ${termsAndConditions.version}`]}
      sections={termsAndConditions.sections}
    />
  );
}
