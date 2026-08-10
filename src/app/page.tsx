import { About } from "@/components/home/About";
import { ContactTeaser } from "@/components/home/ContactTeaser";
import { Features } from "@/components/home/Features";
import { GetResqo } from "@/components/home/GetResqo";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { MeetpuSos } from "@/components/home/MeetpuSos";
import { Pricing } from "@/components/home/Pricing";
import { TrustSafety } from "@/components/home/TrustSafety";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <MeetpuSos />
      <HowItWorks />
      <TrustSafety />
      <Pricing />
      <GetResqo />
      <ContactTeaser />
    </>
  );
}
