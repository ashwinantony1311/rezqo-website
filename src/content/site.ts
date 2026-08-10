/**
 * Central site content — edit here to update copy, links, and store URLs.
 */

export const siteConfig = {
  name: "Resqo",
  tagline: "Always Ready to ResQ.",
  supportEmail: "resqo.support@gmail.com",
  launchMarket: "India",
  url: "https://resqo.in", // Replace with your production domain
  description:
    "Resqo is an ambulance booking and emergency assistance technology platform for India — live tracking, Meetpu SOS guidance, and secure payments.",
} as const;

/**
 * Replace these placeholders when App Store / Google Play listings go live.
 * Leave as "#" until then — the Get Resqo section will show a clear coming-soon state.
 */
export const storeLinks = {
  appStore: "#", // e.g. https://apps.apple.com/app/idXXXXXXXX
  googlePlay: "#", // e.g. https://play.google.com/store/apps/details?id=com.resqo.app
} as const;

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Features", href: "/#features" },
  { label: "Meetpu SOS", href: "/#meetpu-sos" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Trust", href: "/#trust" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cancellation & Refund Policy", href: "/cancellation-refund" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const features = [
  {
    title: "Ambulance Booking",
    description:
      "Request an ambulance through a simple, intuitive booking experience.",
  },
  {
    title: "Live Tracking",
    description: "Follow your ambulance in real time during your ride.",
  },
  {
    title: "Meetpu SOS",
    description:
      "Guided emergency assistance designed to help users respond more confidently during critical situations.",
  },
  {
    title: "Secure Payments",
    description: "Complete supported payments securely through Razorpay.",
  },
  {
    title: "Emergency Profile",
    description:
      "Keep important emergency information available for situations where it may matter.",
  },
  {
    title: "Verified Drivers",
    description:
      "Drivers undergo verification before receiving access to the driver application.",
  },
] as const;

export const howItWorks = [
  {
    step: "01",
    title: "Request",
    description:
      "Enter your pickup and destination details and request an ambulance.",
  },
  {
    step: "02",
    title: "Match",
    description: "A participating driver can accept the request.",
  },
  {
    step: "03",
    title: "Track",
    description: "Follow the ambulance as it makes its way to you.",
  },
  {
    step: "04",
    title: "Ride",
    description: "Stay informed through important ride updates.",
  },
  {
    step: "05",
    title: "Payment",
    description: "Complete the applicable payment securely.",
  },
] as const;

export const trustItems = [
  {
    title: "Driver verification",
    description:
      "Drivers complete a verification process before receiving access to the driver application.",
  },
  {
    title: "Emergency Profile",
    description:
      "Optionally store key emergency information so it can be available when it may matter.",
  },
  {
    title: "Secure authentication",
    description:
      "Account access is protected through secure authentication practices.",
  },
  {
    title: "Real-time ride updates",
    description:
      "Stay informed with important status updates throughout your booking and ride.",
  },
  {
    title: "Secure payment processing",
    description:
      "Supported payments are processed securely through Razorpay. Resqo does not store card numbers, CVV, UPI PINs, or bank credentials.",
  },
] as const;
