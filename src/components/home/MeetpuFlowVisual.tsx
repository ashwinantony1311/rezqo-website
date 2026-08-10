const flowSteps = [
  {
    step: "1",
    title: "Consciousness",
    description: "Is the person conscious and responsive?",
  },
  {
    step: "2",
    title: "Breathing",
    description: "Is the person breathing normally?",
  },
  {
    step: "3",
    title: "Emergency assessment",
    description: "Guided questions based on the situation.",
  },
  {
    step: "4",
    title: "Recommended ambulance category",
    description: "Suggested category based on your responses.",
  },
] as const;

export function MeetpuFlowVisual() {
  return (
    <div className="mt-8" aria-label="Meetpu SOS assessment flow">
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {flowSteps.map((item, index) => (
          <li key={item.title} className="relative">
            {index < flowSteps.length - 1 ? (
              <span
                className="absolute -right-2 top-8 hidden h-px w-4 bg-teal/40 lg:block"
                aria-hidden="true"
              />
            ) : null}
            <div className="h-full rounded-xl border border-teal/30 bg-gradient-to-b from-teal/15 to-transparent p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal/25 font-[family-name:var(--font-display)] text-sm font-bold text-teal-soft">
                {item.step}
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-semibold tracking-[-0.02em] text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs leading-relaxed text-white/55">
        This flow helps guide your responses — it does not provide medical
        diagnosis or treatment.
      </p>
    </div>
  );
}
