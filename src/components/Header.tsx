"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { navLinks, siteConfig } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = !isHome || scrolled || open;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        solid
          ? "border-line/80 bg-white/95 backdrop-blur-md"
          : "border-white/10 bg-ink/20 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-8">
        <Link
          href="/"
          className={`font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.04em] transition-colors ${
            solid ? "text-ink" : "text-white"
          }`}
          onClick={() => setOpen(false)}
        >
          {siteConfig.name}
        </Link>

        <nav
          className="hidden max-w-6xl items-center gap-7 lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition ${
                solid
                  ? "text-muted hover:text-ink"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            href="/contact"
            variant={solid ? "secondary" : "onDarkOutline"}
            className="!px-4 !py-2.5"
          >
            Contact Us
          </Button>
          <Button
            href="/#get-resqo"
            variant={solid ? "primary" : "onDark"}
            className="!px-4 !py-2.5"
          >
            Get Resqo
          </Button>
        </div>

        <div className="relative z-[70] ml-auto shrink-0 lg:hidden">
          <button
            type="button"
            className={`inline-flex h-10 w-10 touch-manipulation items-center justify-center rounded-lg border ${
              solid
                ? "border-line bg-white text-ink"
                : "border-white/25 bg-white/10 text-white"
            }`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
          <span className="sr-only">Menu</span>
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 top-0 h-0.5 w-4 bg-current transition ${
                open ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[6px] h-0.5 w-4 bg-current transition ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[12px] h-0.5 w-4 bg-current transition ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-white lg:hidden"
        >
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-ink-soft hover:bg-teal-soft"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 grid gap-2" onClick={() => setOpen(false)}>
              <Button href="/#get-resqo">Get Resqo</Button>
              <Button href="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
