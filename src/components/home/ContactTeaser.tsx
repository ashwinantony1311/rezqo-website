import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { siteConfig } from "@/content/site";

export function ContactTeaser() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Need help?"
      description="For support, partnerships, or verification-related questions, email the Resqo team."
      tone="white"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={`mailto:${siteConfig.supportEmail}`}
          className="break-all font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.03em] text-teal-deep underline-offset-4 hover:underline sm:break-normal sm:text-3xl"
        >
          {siteConfig.supportEmail}
        </a>
        <Button href="/contact" variant="secondary">
          Contact Us
        </Button>
      </div>
    </Section>
  );
}
