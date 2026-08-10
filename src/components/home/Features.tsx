import { Section } from "@/components/Section";
import { features } from "@/content/site";

function FeatureIcon({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-5 w-5",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (index) {
    case 0:
      return (
        <svg {...common}>
          <path d="M8 7h8M8 11h5M7 3h10a2 2 0 0 1 2 2v14l-4-2-3 2-3-2-4 2V5a2 2 0 0 1 2-2Z" />
        </svg>
      );
    case 1:
      return (
        <svg {...common}>
          <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
        </svg>
      );
    case 2:
      return (
        <svg {...common}>
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6.2 6.2l2.1 2.1M15.7 15.7l2.1 2.1M17.8 6.2l-2.1 2.1M8.3 15.7l-2.1 2.1M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" />
        </svg>
      );
    case 3:
      return (
        <svg {...common}>
          <path d="M4 7h16v10H4V7Zm0 3h16M8 15h3" />
        </svg>
      );
    case 4:
      return (
        <svg {...common}>
          <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm8 8a8 8 0 0 0-16 0" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M9 11V8a3 3 0 1 1 6 0v3M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M9 14l1.5 1.5L15 11" />
        </svg>
      );
  }
}

export function Features() {
  return (
    <Section
      id="features"
      eyebrow="Key Features"
      title="Everything you need to request help with clarity."
      description="Practical tools for booking, tracking, guidance, and payments — designed around urgent real-world use."
    >
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <li key={feature.title} className="group">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal-deep transition group-hover:bg-teal group-hover:text-white">
              <FeatureIcon index={index} />
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.03em] text-ink">
              {feature.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{feature.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
