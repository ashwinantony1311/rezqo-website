type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "muted" | "white";
};

const tones = {
  default: "bg-transparent",
  muted: "bg-[color-mix(in_srgb,var(--teal-soft)_55%,transparent)]",
  white: "bg-white",
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  tone = "default",
}: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-20 ${tones[tone]} ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-teal">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
          ) : null}
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
