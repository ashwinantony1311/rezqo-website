import { Section } from "@/components/Section";
import { howItWorks } from "@/content/site";

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      eyebrow="How Resqo Works"
      title="From request to payment, in clear steps."
      description="A straightforward flow designed to stay understandable when time is limited."
      tone="white"
    >
      <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
        {howItWorks.map((item) => (
          <li key={item.step} className="relative">
            <p className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.14em] text-teal">
              Step {item.step}
            </p>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.03em] text-ink">
              {item.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
