import React from "react";
import { MapPin, Camera, FileCheck2, Radio } from "lucide-react";

const networkHighlights = [
  {
    region: "Indonesia Hub Offices",
    cities:
      "Jakarta (Head Office), Surabaya, Semarang, Bandung, Belawan (Medan), Denpasar (Bali), and Lombok.",
  },
  {
    region: "Weekly Consolidation Hubs",
    cities:
      "Regular weekly LCL export sailings ex Surabaya and Jakarta routed via Singapore to worldwide ports.",
  },
  {
    region: "Global Trade Lanes",
    cities:
      "Southeast and East Asia, Europe (Hamburg, Rotterdam, Antwerp), Middle East, Americas, and Australia.",
  },
];

const safetyStandards = [
  {
    icon: Camera,
    title: "Pre-Shipment Photo Records",
    desc: "Photos of your cargo at pickup and after export crating are shared directly before loading.",
  },
  {
    icon: FileCheck2,
    title: "Complete Export-Import Paperwork",
    desc: "Accurate Bill of Lading, Air Waybill, Certificate of Origin, and customs release documents.",
  },
  {
    icon: Radio,
    title: "Proactive Vessel Schedule Updates",
    desc: "Prompt status notifications and fastest routing options whenever vessel or weather schedules shift.",
  },
];

export function TrustStandardsSection() {
  return (
    <section id="routes" className="pb-14 lg:pb-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <h2 className="text-[clamp(1.75rem,2.8vw,2.25rem)] font-extrabold uppercase tracking-[-0.02em] text-[#0B1524]">
          MENTARI FREIGHT NETWORK &amp; HANDLING STANDARDS
        </h2>
        <p className="text-sm text-[#334155] max-w-sm leading-relaxed">
          Connected to PT. Mentari Freight Services&apos; Indonesian hub offices and weekly global trade lanes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left: PT. Mentari Freight Services Network */}
        <div className="lg:col-span-6 rounded-[24px] bg-white border border-[#C7D1DD]/80 shadow-xs overflow-hidden flex flex-col">
          <div className="px-6 py-5 border-b border-[#C7D1DD]/70 flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-[#0251B0]/10 text-[#0251B0] flex items-center justify-center shrink-0">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-[#0B1524]">
              PT. Mentari Freight Services Network
            </h3>
          </div>

          <div className="divide-y divide-[#C7D1DD]/70 flex-1">
            {networkHighlights.map((item) => (
              <div key={item.region} className="px-6 py-5">
                <p className="text-base font-bold text-[#0B1524]">
                  {item.region}
                </p>
                <p className="mt-1 text-sm text-[#334155] leading-relaxed">
                  {item.cities}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Security & Transparency Standards */}
        <div className="lg:col-span-6 rounded-[24px] bg-white border border-[#C7D1DD]/80 shadow-xs overflow-hidden flex flex-col">
          <div className="px-6 py-5 border-b border-[#C7D1DD]/70">
            <h3 className="text-base font-bold text-[#0B1524]">
              Security &amp; Transparency Standards
            </h3>
          </div>

          <div className="divide-y divide-[#C7D1DD]/70 flex-1">
            {safetyStandards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="px-6 py-5 flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-2xl bg-[#0251B0]/10 text-[#0251B0] flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#0B1524]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-[#334155] leading-relaxed">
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
