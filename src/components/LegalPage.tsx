import Link from "next/link";
import { siteConfig } from "@/content/site";

type LegalSection = {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  closing?: readonly string[];
};

type LegalPageProps = {
  title: string;
  meta?: string[];
  intro?: string;
  sections: readonly LegalSection[];
};

export function LegalPage({ title, meta, intro, sections }: LegalPageProps) {
  return (
    <div className="pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-3xl overflow-x-hidden px-5 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal">
          {siteConfig.name}
        </p>
        <h1 className="mt-3 break-words font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {meta && meta.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            {meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        ) : null}
        {intro ? (
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{intro}</p>
        ) : null}

        <div className="prose-legal mt-10 border-t border-line pt-2">
          {sections.map((section) => (
            <section key={section.heading} aria-labelledby={section.heading}>
              <h2 id={section.heading}>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && section.bullets.length > 0 ? (
                <ul>
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.closing?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <p className="mt-12 text-sm text-muted">
          Questions?{" "}
          <Link href="/contact" className="font-semibold text-teal-deep underline-offset-2 hover:underline">
            Contact Resqo Support
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
