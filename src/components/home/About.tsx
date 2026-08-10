import { Section } from "@/components/Section";
import { siteConfig } from "@/content/site";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Resqo"
      title="Ambulance booking technology, built for urgent moments."
      description={`${siteConfig.name} is a technology platform designed to simplify ambulance booking, live ride tracking, emergency assistance, and secure digital payments.`}
      tone="white"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <p className="text-lg leading-relaxed text-ink-soft">
          Resqo connects people who need emergency transport with participating
          ambulance service providers. It is an ambulance booking and emergency
          assistance technology platform — not a hospital, clinic, or medical
          treatment provider.
        </p>
        <p className="text-lg leading-relaxed text-ink-soft">
          Unless explicitly stated otherwise, Resqo does not own or operate
          ambulances. Availability depends on participating providers,
          location, and real-world conditions.
        </p>
      </div>
    </Section>
  );
}
