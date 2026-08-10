import { Section } from "@/components/Section";
import { trustItems } from "@/content/site";

export function TrustSafety() {
  return (
    <Section
      id="trust"
      eyebrow="Trust & Safety"
      title="Built with careful safeguards — without overclaiming."
      description="Resqo applies practical trust and safety measures across booking, accounts, and payments. No system can promise absolute security."
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {trustItems.map((item) => (
          <li
            key={item.title}
            className="border-t border-line pt-5"
          >
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em] text-ink">
              {item.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
