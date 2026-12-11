import React from "react";

const operationalFacts = [
  {
    title: "Mentari Freight Lombok Agent",
    desc: "Backed by PT. Mentari Freight Services, an Indonesian international freight forwarder and NVOCC established in 1997.",
  },
  {
    title: "Weekly LCL & FCL Ocean",
    desc: "Direct consolidation from Lombok through Surabaya and Jakarta hubs via Singapore to major global ports.",
  },
  {
    title: "Customs & Export Packing",
    desc: "One-stop customs brokerage, Certificate of Origin handling, and export-standard wooden crating in Mataram.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-14 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(1.75rem,2.8vw,2.25rem)] font-extrabold uppercase tracking-[-0.02em] text-[#0B1524]">
            About NaturaCargo
          </h2>
          <p className="mt-3 text-base text-[#334155] max-w-[46ch] leading-relaxed">
            Authorized Lombok representative of PT. Mentari Freight Services, dedicated exclusively to international export and import freight forwarding.
          </p>
        </div>

        {/* Right Editorial Statement & Concrete Facts */}
        <div className="lg:col-span-7">
          <p className="text-[clamp(1.75rem,2.8vw,2.25rem)] font-bold leading-[1.22] tracking-[-0.02em] text-[#0B1524]">
            Local cargo handling in Lombok connected directly to PT. Mentari Freight Services&apos; nationwide NVOCC network and global shipping routes.
          </p>

          <div className="mt-10 pt-8 border-t border-[#C7D1DD] grid grid-cols-1 sm:grid-cols-3 gap-6">
            {operationalFacts.map((fact) => (
              <div key={fact.title}>
                <h3 className="text-base font-bold text-[#0251B0]">
                  {fact.title}
                </h3>
                <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                  {fact.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
