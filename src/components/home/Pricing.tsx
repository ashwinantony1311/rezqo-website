import { Section } from "@/components/Section";

export function Pricing() {
  return (
    <Section
      id="pricing"
      eyebrow="Pricing"
      title="Transparent fares shown in the app."
      tone="white"
    >
      <p className="max-w-3xl text-lg leading-relaxed text-ink-soft">
        Applicable ambulance fares and charges are shown within the Resqo
        application before payment where applicable. Pricing can vary by
        distance, ambulance category, provider, and other factors presented in
        the booking flow.
      </p>
    </Section>
  );
}
