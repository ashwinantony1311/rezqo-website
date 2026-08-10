import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { cancellationRefundPolicy } from "@/content/cancellation";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description:
    "Resqo Cancellation & Refund Policy for ambulance-booking services, including shipping policy note.",
  alternates: { canonical: "/cancellation-refund" },
};

export default function CancellationRefundPage() {
  return (
    <LegalPage
      title={cancellationRefundPolicy.title}
      meta={[`Last Updated: ${cancellationRefundPolicy.lastUpdated}`]}
      intro={cancellationRefundPolicy.intro}
      sections={cancellationRefundPolicy.sections}
    />
  );
}
