"use client";

import React, { useState } from "react";
import { SplitCtaButton } from "./SplitCtaButton";
import { getWhatsAppUrl } from "@/lib/whatsapp";

type ModeFilter = "all" | "sea-air" | "customs" | "warehousing";

const filterOptions: { id: ModeFilter; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "sea-air", label: "Sea & Air" },
  { id: "customs", label: "Customs & Docs" },
  { id: "warehousing", label: "Warehousing" },
];

const services = [
  {
    mode: "sea-air" as const,
    title: "Sea Air Service",
    desc: "International ocean (FCL and LCL) and air freight forwarding connecting Lombok to major global ports.",
    meta: "Ocean FCL/LCL · Air Freight",
    image: "/images/service-sea-freight.jpg",
    alt: "Container cargo ship docked under port gantry cranes in bright daylight",
  },
  {
    mode: "sea-air" as const,
    title: "Consolidation",
    desc: "Weekly LCL cargo consolidation ex Surabaya and Jakarta via Singapore for cost-efficient export shipments.",
    meta: "Weekly LCL · Ex Surabaya & Jakarta",
    image: "/images/service-air-freight.jpg",
    alt: "Commercial cargo aircraft loading aluminum air-freight containers on the apron",
  },
  {
    mode: "customs" as const,
    title: "Custom Brokerage & Document Handling",
    desc: "One-stop customs clearance backed by bonded warehouse support, plus Certificate of Origin (COO), Commercial Invoice, Packing List, and Bill of Lading.",
    meta: "Customs Clearance · COO & B/L",
    image: "/images/service-land-cargo.jpg",
    alt: "White box cargo truck at a clean logistics loading dock with wrapped pallets",
  },
  {
    mode: "warehousing" as const,
    title: "Warehousing & Distribution Services",
    desc: "Export-grade wooden crating, palletizing, and port warehouse storage before vessel loading.",
    meta: "Lombok Base · Packing & Storage",
    image: "/images/service-packing-warehouse.jpg",
    alt: "Organized export warehouse with wooden crates and wrapped freight pallets",
  },
];

const WHATSAPP_SCHEDULE_URL = getWhatsAppUrl(
  "Hello NaturaCargo, I would like to request the latest Sailing & Transshipment Schedule from Lombok."
);

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<ModeFilter>("all");

  const visibleServices =
    activeFilter === "all"
      ? services
      : services.filter((s) => s.mode === activeFilter);

  return (
    <section id="services" className="pb-14 lg:pb-20">
      {/* Header + Segmented Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="text-[clamp(1.75rem,2.8vw,2.25rem)] font-extrabold uppercase tracking-[-0.02em] text-[#0B1524]">
            EXPORT &amp; IMPORT SERVICES
          </h2>
          <p className="mt-2 text-base text-[#334155] max-w-[55ch]">
            Official export-import logistics services aligned with PT. Mentari Freight Services standards.
          </p>
        </div>

        {/* Connected Segmented Tab Control */}
        <div
          role="tablist"
          aria-label="Filter international shipping services"
          className="grid grid-cols-2 sm:inline-flex items-center w-full sm:w-auto self-start md:self-end bg-[#E8EDF4] border border-[#C7D1DD] rounded-2xl sm:rounded-full p-1 gap-1"
        >
          {filterOptions.map((option) => {
            const isSelected = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(option.id)}
                className={`px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-sm font-semibold text-center whitespace-nowrap active:scale-[0.98] transition-[background-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0251B0] ${
                  isSelected
                    ? "bg-[#0251B0] text-white shadow-xs"
                    : "text-[#334155] hover:text-[#0B1524]"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Clean Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {visibleServices.map((service) => (
          <article
            key={service.title}
            className="group rounded-[24px] bg-white border border-[#C7D1DD]/80 shadow-xs overflow-hidden flex flex-col"
          >
            <div className="overflow-hidden bg-[#E8EDF4] aspect-[16/9]">
              <img
                src={service.image}
                alt={service.alt}
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#0B1524]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                  {service.desc}
                </p>
              </div>
              <p className="text-sm font-semibold text-[#0251B0] pt-3 border-t border-[#C7D1DD]/60">
                {service.meta}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Sailing & Transshipment Schedule + Booking Bar */}
      <div className="mt-8 rounded-[24px] bg-white border border-[#C7D1DD]/80 shadow-xs p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h3 className="text-base font-bold text-[#0B1524]">
            Need the latest Sailing Schedule, Transshipment Schedule, or Booking?
          </h3>
          <p className="mt-1 text-sm text-[#334155] leading-relaxed">
            Request updated weekly vessel schedules, cut-off dates, and booking confirmation directly from our Mataram team.
          </p>
        </div>
        <div className="shrink-0">
          <SplitCtaButton
            label="Request Sailing Schedule"
            href={WHATSAPP_SCHEDULE_URL}
            variant="blue"
            external
          />
        </div>
      </div>
    </section>
  );
}
