"use client";

import React, { useState } from "react";

const faqs = [
  {
    q: "What is NaturaCargo's relationship with PT. Mentari Freight Services?",
    a: "NaturaCargo serves as the authorized Lombok representative and agent for PT. Mentari Freight Services, an established Indonesian international freight forwarder and NVOCC operating since 1997.",
  },
  {
    q: "How does Weekly LCL Consolidation work from Lombok?",
    a: "We handle pickup and export packing in Lombok, then connect your cargo to Mentari Freight's weekly LCL consolidation hubs in Surabaya or Jakarta via Singapore to major global ports.",
  },
  {
    q: "Which export and import documents do you help prepare?",
    a: "Our customs brokerage team assists with Customs Clearance, Certificate of Origin (COO), Commercial Invoices, Packing Lists, and Bill of Lading or Air Waybill documentation.",
  },
  {
    q: "Does NaturaCargo handle domestic inter-island shipping?",
    a: "No. Our Lombok office focuses exclusively on international export and import freight forwarding via ocean and air.",
  },
];

export function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="faq" className="pb-14 lg:pb-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <h2 className="text-[clamp(1.75rem,2.8vw,2.25rem)] font-extrabold uppercase tracking-[-0.02em] text-[#0B1524]">
          FREQUENTLY ASKED QUESTIONS
        </h2>

        <p className="text-sm text-[#334155] max-w-sm leading-relaxed">
          Practical answers about Mentari Freight&apos;s weekly consolidation, export documentation, and customs brokerage from Lombok.
        </p>
      </div>

      <div className="divide-y divide-[#C7D1DD] border-y border-[#C7D1DD]">
        {faqs.map((item, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={item.q}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="w-full text-left py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start active:scale-[0.995] transition-[background-color,transform] hover:bg-white/70 px-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0251B0]"
            >
              <div className="lg:col-span-6 flex items-start gap-4">
                <span
                  className={`h-8 w-8 shrink-0 rounded-full text-sm font-bold tabular-nums flex items-center justify-center transition-colors ${
                    isActive
                      ? "bg-[#0251B0] text-white"
                      : "bg-[#E2E8F0] text-[#334155]"
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="text-base font-bold text-[#0B1524] leading-snug">
                  {item.q}
                </span>
              </div>

              <div className="lg:col-span-6 pl-12 lg:pl-0">
                <p
                  className={`text-sm leading-relaxed transition-colors ${
                    isActive ? "text-[#0B1524]" : "text-[#334155]"
                  }`}
                >
                  {item.a}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
