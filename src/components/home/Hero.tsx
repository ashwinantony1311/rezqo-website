import { Button } from "@/components/Button";
import { HeroAppMockup } from "@/components/home/HeroAppMockup";
import { siteConfig } from "@/content/site";

export function Hero() {
  return (
    <section className="hero-plane text-white" aria-labelledby="hero-heading">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[calc(100svh-4.25rem)] lg:grid-cols-[1fr_minmax(280px,340px)] lg:gap-10 lg:py-20 xl:gap-16">
        <div className="max-w-3xl">
          <p className="animate-rise font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.05em] sm:text-6xl lg:text-7xl">
            {siteConfig.name}
          </p>
          <h1
            id="hero-heading"
            className="animate-rise animate-rise-delay-1 mt-5 font-[family-name:var(--font-display)] text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-white sm:text-4xl lg:text-[2.75rem]"
          >
            {siteConfig.tagline}
          </h1>
          <p className="animate-rise animate-rise-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
            Emergency ambulance access, live tracking, and intelligent emergency
            assistance — designed to help when every second matters.
          </p>
          <div className="animate-rise animate-rise-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/#get-resqo" variant="onDark">
              Get Resqo
            </Button>
            <Button href="/contact" variant="onDarkOutline">
              Contact Us
            </Button>
          </div>
        </div>

        <HeroAppMockup />
      </div>
    </section>
  );
}
