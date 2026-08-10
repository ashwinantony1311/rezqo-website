import Image from "next/image";

/**
 * Decorative hero visual — full Resqo app screenshot in phone frame (not interactive).
 */
export function HeroAppMockup() {
  return (
    <div
      className="animate-rise animate-rise-delay-2 relative mx-auto w-full max-w-[320px] lg:mx-0 lg:max-w-none lg:justify-self-end"
      aria-hidden="true"
    >
      <div className="relative mx-auto w-[min(100%,300px)] lg:w-[340px]">
        {/* Ambient glow */}
        <div className="absolute -inset-6 rounded-[2.5rem] bg-teal/20 blur-2xl" />

        {/* Phone frame */}
        <div className="relative overflow-hidden rounded-[2rem] border border-white/20 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
          <Image
            src="/images/resqo-app-hero.png"
            alt=""
            width={1178}
            height={2409}
            priority
            sizes="(max-width: 1024px) 300px, 340px"
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
