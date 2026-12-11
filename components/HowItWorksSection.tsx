import React from "react";
import { ClipboardList, PackageCheck, Navigation } from "lucide-react";

const shippingSteps = [
  {
    step: "Step 1",
    icon: ClipboardList,
    title: "Cargo inquiry & rate confirmation",
    desc: "Share commodity details, weight or CBM volume, HS code if available, and destination port for an upfront freight quote.",
  },
  {
    step: "Step 2",
    icon: PackageCheck,
    title: "Lombok pickup, crating & documentation",
    desc: "Our Mataram team handles local pickup, export-grade wooden crating, Certificate of Origin coordination, and customs clearance.",
  },
  {
    step: "Step 3",
    icon: Navigation,
    title: "Weekly consolidation & global transit",
    desc: "Your cargo connects through PT. Mentari Freight Services' Surabaya or Jakarta hubs via Singapore to global ports with proactive updates.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="process" className="pb-14 lg:pb-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <h2 className="text-[clamp(1.75rem,2.8vw,2.25rem)] font-extrabold uppercase tracking-[-0.02em] text-[#0B1524]">
          HOW OUR EXPORT &amp; IMPORT PROCESS WORKS
        </h2>

        <p className="text-sm text-[#334155] max-w-sm leading-relaxed">
          Three clear steps connecting your Lombok cargo to Mentari Freight&apos;s international shipping network.
        </p>
      </div>

      <div className="rounded-[28px] bg-white border border-[#C7D1DD]/80 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#C7D1DD]/70">
        {shippingSteps.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.step} className="p-6 sm:p-8 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="h-11 w-11 shrink-0 rounded-2xl bg-[#0251B0]/10 text-[#0251B0] flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-bold tabular-nums text-[#0251B0]">
                  {item.step}
                </span>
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
    </section>
  );
}
