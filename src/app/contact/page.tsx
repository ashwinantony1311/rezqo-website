import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Resqo Support at resqo.support@gmail.com for help with the Resqo ambulance booking platform.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-3xl overflow-x-hidden px-5 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal">
          Contact
        </p>
        <h1 className="mt-3 break-words font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl md:text-5xl">
          Need help?
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          For support questions, payment or refund disputes, partnership
          enquiries, or website/app verification requests, reach the Resqo team
          by email.
        </p>

        <div className="mt-10 rounded-2xl border border-line bg-white p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">
            Email
          </p>
          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="mt-3 inline-block break-all font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.03em] text-teal-deep underline-offset-4 hover:underline sm:break-normal sm:text-3xl"
          >
            {siteConfig.supportEmail}
          </a>
          <p className="mt-6 leading-relaxed text-ink-soft">
            Please include relevant booking or payment references when contacting
            us about a specific ride or transaction.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={`mailto:${siteConfig.supportEmail}`} external>
              Email Resqo Support
            </Button>
            <Button href="/" variant="secondary">
              Back to Home
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 text-sm text-muted sm:grid-cols-2">
          <div>
            <p className="font-semibold text-ink">Policies</p>
            <ul className="mt-2 space-y-2">
              <li>
                <Link href="/privacy" className="hover:text-teal-deep">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-teal-deep">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cancellation-refund" className="hover:text-teal-deep">
                  Cancellation & Refund Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-ink">About Resqo</p>
            <p className="mt-2 leading-relaxed">
              Resqo is an ambulance booking and emergency assistance technology
              platform launching in {siteConfig.launchMarket}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
