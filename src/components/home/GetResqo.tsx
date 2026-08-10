import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { siteConfig, storeLinks } from "@/content/site";

const appStoreReady = storeLinks.appStore !== "#";
const playStoreReady = storeLinks.googlePlay !== "#";
const storesComingSoon = !appStoreReady && !playStoreReady;

export function GetResqo() {
  return (
    <Section
      id="get-resqo"
      eyebrow="Get Resqo"
      title={
        storesComingSoon
          ? "Resqo app — coming soon."
          : "Download the Resqo app."
      }
      description={
        storesComingSoon
          ? "Resqo is not yet available on the App Store or Google Play. Store links will be added here when the apps launch."
          : "Resqo is available on supported app stores. Prefer to reach us directly? Contact support below."
      }
    >
      {storesComingSoon ? (
        <div className="max-w-2xl rounded-2xl border border-line bg-white p-6 sm:p-8">
          <span className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-teal-deep">
            Coming soon
          </span>
          <p className="mt-4 leading-relaxed text-ink-soft">
            The Resqo mobile app is currently in pre-launch. App Store and
            Google Play availability will be announced here — there are no
            download links yet.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div
              className="flex items-center gap-3 rounded-xl border border-dashed border-line bg-surface px-4 py-4 opacity-80"
              aria-disabled="true"
            >
              <StoreIcon type="apple" />
              <div>
                <p className="text-xs font-medium text-muted">App Store</p>
                <p className="text-sm font-semibold text-ink-soft">
                  Coming soon
                </p>
              </div>
            </div>
            <div
              className="flex items-center gap-3 rounded-xl border border-dashed border-line bg-surface px-4 py-4 opacity-80"
              aria-disabled="true"
            >
              <StoreIcon type="google" />
              <div>
                <p className="text-xs font-medium text-muted">Google Play</p>
                <p className="text-sm font-semibold text-ink-soft">
                  Coming soon
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          {appStoreReady ? (
            <Button href={storeLinks.appStore} variant="primary" external>
              Download on the App Store
            </Button>
          ) : null}
          {playStoreReady ? (
            <Button href={storeLinks.googlePlay} variant="secondary" external>
              Get it on Google Play
            </Button>
          ) : null}
          <Button href="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      )}

      <p className="mt-6 max-w-2xl text-sm text-muted">
        Prefer email? Reach us at{" "}
        <a
          href={`mailto:${siteConfig.supportEmail}`}
          className="break-all font-semibold text-teal-deep underline-offset-2 hover:underline sm:break-normal"
        >
          {siteConfig.supportEmail}
        </a>
        .
      </p>
    </Section>
  );
}

function StoreIcon({ type }: { type: "apple" | "google" }) {
  if (type === "apple") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8 shrink-0 text-ink-soft"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-8 w-8 shrink-0 text-ink-soft"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.004 1.004 0 0 1-.61-.92V2.734a1.004 1.004 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1.002 1.002 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z" />
    </svg>
  );
}
