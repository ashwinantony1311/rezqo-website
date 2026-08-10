import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost" | "onDark" | "onDarkOutline";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-teal text-white hover:bg-teal-deep focus-visible:outline-teal shadow-[0_10px_30px_-18px_rgba(15,110,110,0.9)]",
  secondary:
    "bg-white text-ink border border-line hover:border-teal/40 hover:text-teal-deep focus-visible:outline-teal",
  ghost:
    "bg-transparent text-ink hover:text-teal-deep focus-visible:outline-teal",
  onDark:
    "bg-white text-ink hover:bg-teal-soft focus-visible:outline-white",
  onDarkOutline:
    "bg-transparent text-white border border-white/35 hover:bg-white/10 focus-visible:outline-white",
};

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-lg px-5 py-3 text-[0.95rem] font-semibold tracking-[-0.01em] transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`;

  if (external) {
    const isMailto = href.startsWith("mailto:");
    return (
      <a
        href={href}
        className={classes}
        {...(isMailto
          ? {}
          : { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
