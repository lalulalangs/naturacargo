import React from "react";
import { SplitCtaButton } from "./SplitCtaButton";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const HERO_WHATSAPP_URL = getWhatsAppUrl(
  "Hello NaturaCargo, I would like to request an export/import shipping quote from Lombok."
);

export function HeroSection() {
  return (
    <section id="home" className="pt-4">
      <div className="relative overflow-hidden rounded-[28px] min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] flex flex-col justify-end bg-[#061830] shadow-sm">
        {/* Background Image */}
        <img
          src="/images/hero-ship.jpg"
          alt="International container ship connected to NaturaCargo and PT. Mentari Freight Services"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* High-contrast scrim for WCAG AAA legibility across mobile and desktop */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#061830]/95 via-[#061830]/72 to-[#061830]/30 lg:bg-gradient-to-tr lg:from-[#061830]/95 lg:via-[#0251B0]/55 lg:to-transparent"
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="relative z-10 p-6 sm:p-10 lg:p-14">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold uppercase tracking-[-0.03em] leading-[1.1] text-white">
              GLOBAL EXPORT &amp; IMPORT FROM LOMBOK
            </h1>

            <p className="mt-4 text-base text-[#E2E8F0] max-w-[60ch] leading-relaxed">
              Authorized Lombok agent of PT. Mentari Freight Services. Weekly LCL consolidation, FCL ocean freight, air cargo, and customs brokerage worldwide.
            </p>

            <div className="mt-8">
              <SplitCtaButton
                label="Request a Quote"
                href={HERO_WHATSAPP_URL}
                variant="lime"
                external
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
