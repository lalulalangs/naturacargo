import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { TrustStandardsSection } from "@/components/TrustStandardsSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";
import { FooterSection } from "@/components/FooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F4F6F9] text-[#0B1524]">
      <Navbar />
      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <HowItWorksSection />
        <WhyChooseUsSection />
        <TrustStandardsSection />
        <FaqSection />
        <CtaBannerSection />
      </main>
      <FooterSection />
    </div>
  );
}
