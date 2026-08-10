import Link from "next/link";
import { footerLinks, siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.04em] text-ink">
            {siteConfig.name}
          </p>
          <p className="mt-2 max-w-sm text-muted">{siteConfig.tagline}</p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">
            Legal
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ink-soft transition hover:text-teal-deep"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Launching in {siteConfig.launchMarket}</p>
        </div>
      </div>
    </footer>
  );
}
