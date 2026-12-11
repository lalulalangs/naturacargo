import React from "react";
import { SplitCtaButton } from "./SplitCtaButton";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const CTA_WHATSAPP_URL = getWhatsAppUrl(
  "Hello NaturaCargo, I am ready to ship internationally from Lombok and would like to discuss my cargo volume, commodity, and rates."
);

export function CtaBannerSection() {
  return (
    <section className="pb-14 lg:pb-20">
      <div className="relative overflow-hidden rounded-[28px] bg-[#061830] min-h-[300px] sm:min-h-[340px] flex items-center">
        <img
          src="/images/cta-port-truck.jpg"
          alt="Port gantry crane, cargo vessel, and container truck operated by NaturaCargo"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        {/* High-contrast scrim for WCAG AAA legibility on both mobile and desktop */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#061830]/95 via-[#061830]/82 to-[#061830]/45 md:bg-gradient-to-r md:from-[#061830]/96 md:via-[#061830]/82 md:to-[#061830]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-2xl">
          <h2 className="text-[clamp(1.75rem,2.8vw,2.25rem)] font-extrabold uppercase tracking-[-0.02em] leading-[1.12] text-white">
            READY TO SHIP INTERNATIONALLY FROM LOMBOK?
          </h2>
          <p className="mt-4 text-base text-[#E2E8F0] max-w-[60ch] leading-relaxed">
            Tell us your cargo volume, commodity, and destination country. Our team will prepare a clear export or import shipping plan.
          </p>
          <div className="mt-8">
            <SplitCtaButton
              label="Get a Shipping Quote"
              href={CTA_WHATSAPP_URL}
              variant="lime"
              external
            />
          </div>
        </div>
      </div>
    </section>
  );
}
