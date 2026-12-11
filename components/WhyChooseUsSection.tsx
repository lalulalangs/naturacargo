import React from "react";
import { Globe2, FileCheck2, ReceiptText } from "lucide-react";
import { SplitCtaButton } from "./SplitCtaButton";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const TEAM_WHATSAPP_URL = getWhatsAppUrl(
  "Hello NaturaCargo, I would like to consult with your Mataram team regarding international shipping and customs clearance."
);

const commitments = [
  {
    icon: Globe2,
    title: "Established NVOCC Network Since 1997",
    desc: "Direct access to PT. Mentari Freight Services' weekly global LCL consolidations and contracted ocean and air carriers.",
  },
  {
    icon: FileCheck2,
    title: "One-Stop Customs & Document Handling",
    desc: "Complete assistance with customs clearance, Certificate of Origin (COO), and export-import compliance.",
  },
  {
    icon: ReceiptText,
    title: "Upfront Pricing & Local Lombok Support",
    desc: "Transparent cost breakdowns before dispatch with a dedicated Mataram coordinator from pickup to arrival.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="pb-14 lg:pb-20">
      <div className="relative overflow-hidden rounded-[28px] bg-[#061830] p-6 sm:p-10 lg:p-12">
        {/* Background Image */}
        <img
          src="/images/why-ocean-ship.jpg"
          alt="International container ship sailing across open ocean"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#061830]/92 via-[#061830]/80 to-[#061830]/60 lg:bg-gradient-to-r lg:from-[#061830]/95 lg:via-[#0251B0]/80 lg:to-[#061830]/75"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <h2 className="text-[clamp(1.75rem,2.8vw,2.25rem)] font-extrabold uppercase tracking-[-0.02em] leading-[1.15] text-white">
                WHY EXPORTERS &amp; IMPORTERS WORK WITH NATURACARGO
              </h2>
              <p className="mt-4 text-base text-[#E2E8F0] leading-relaxed max-w-[60ch]">
                As the authorized Lombok agent of PT. Mentari Freight Services, we combine hands-on local service in Mataram with an established NVOCC network.
              </p>
            </div>

            <div>
              <SplitCtaButton
                label="Talk to Our Team"
                href={TEAM_WHATSAPP_URL}
                variant="white"
                external
              />
            </div>
          </div>

          {/* Right Column: Single White Surface Panel with 1px Dividers */}
          <div className="lg:col-span-7 bg-white rounded-[20px] divide-y divide-[#C7D1DD]/70 shadow-md">
            {commitments.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 sm:p-6 flex items-start gap-4"
                >
                  <div className="h-11 w-11 shrink-0 rounded-2xl bg-[#0251B0]/10 text-[#0251B0] flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B1524]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
