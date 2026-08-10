import { MeetpuFlowVisual } from "@/components/home/MeetpuFlowVisual";

const emergencyDisclaimer =
  "If you are experiencing a life-threatening emergency, contact your local emergency services immediately. Resqo is designed to assist with ambulance access and emergency guidance and does not replace emergency medical services.";

export function MeetpuSos() {
  return (
    <section
      id="meetpu-sos"
      className="scroll-mt-24 border-y border-teal/20 bg-ink py-16 text-white sm:py-24"
      aria-labelledby="meetpu-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Emergency disclaimer — prominent, above feature content */}
        <div
          className="mb-10 rounded-xl border border-signal/35 bg-signal/10 px-4 py-4 sm:px-5"
          role="note"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-white/90">
            Important
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
            {emergencyDisclaimer}
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <p className="inline-flex items-center rounded-full border border-teal/40 bg-teal/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-teal-soft">
              Hero Feature
            </p>
            <h2
              id="meetpu-heading"
              className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-5xl"
            >
              Meetpu SOS
            </h2>
            <p className="mt-4 text-xl leading-relaxed text-white/80">
              Smart Emergency Guidance When Every Second Matters.
            </p>

            <MeetpuFlowVisual />
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="leading-relaxed text-white/85">
              Meetpu SOS is Resqo&apos;s emergency assistance feature. It guides
              users through a structured assessment using key questions such as
              whether the person is conscious and breathing, and provides
              guidance toward an appropriate ambulance category based on the
              information provided.
            </p>
            <p className="mt-5 border-t border-white/15 pt-5 text-sm leading-relaxed text-white/70">
              Meetpu SOS is not a substitute for professional medical advice,
              diagnosis, treatment, or emergency services.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
