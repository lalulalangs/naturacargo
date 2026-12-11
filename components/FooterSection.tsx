"use client";

import React, { useState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const FOOTER_WHATSAPP_URL = getWhatsAppUrl(
  "Hello NaturaCargo, I would like to inquire about international export/import shipping from Lombok."
);

const MAPS_QUERY =
  "Jl.+RM+Panji+Anom+No.+5A,+Pagutan,+Mataram,+Nusa+Tenggara+Barat,+Indonesia";
const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${MAPS_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
const MAPS_DIRECT_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const digits = trimmed.replace(/[\s\-+()]/g, "");
  const isPhone = /^\d{8,15}$/.test(digits);
  return isEmail || isPhone;
}

export function FooterSection() {
  const [contactInput, setContactInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidContact(contactInput)) {
      setSubmitted(false);
      setError("Please enter a valid email address or WhatsApp number.");
      return;
    }
    const url = getWhatsAppUrl(
      `Hello NaturaCargo, I would like to plan an international shipment from Lombok. You can reach me at: ${contactInput.trim()}`
    );
    window.open(url, "_blank", "noopener,noreferrer");
    setError("");
    setSubmitted(true);
    setContactInput("");
  };

  const isEmpty = contactInput.trim().length === 0;

  return (
    <footer id="contact">
      <div className="w-full bg-[#0B1524] text-white px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="lg:col-span-5">
              <h2 className="text-[clamp(1.75rem,2.8vw,2.25rem)] font-extrabold uppercase tracking-[-0.02em] leading-[1.15] max-w-md">
                PLAN YOUR NEXT INTERNATIONAL SHIPMENT
              </h2>

              <form onSubmit={handleSubmit} className="mt-8 max-w-md" noValidate>
                <div
                  className={`flex items-center border-b transition-colors pb-3 ${
                    error
                      ? "border-red-400"
                      : "border-white/20 focus-within:border-[#D1FF42]"
                  }`}
                >
                  <input
                    type="text"
                    value={contactInput}
                    onChange={(e) => {
                      setContactInput(e.target.value);
                      if (error) setError("");
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Enter your email or WhatsApp number"
                    aria-label="Enter your email or WhatsApp number"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "contact-input-error" : undefined}
                    className="w-full bg-transparent text-sm text-white placeholder:text-[#9FB0C7] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isEmpty}
                    aria-label="Submit quote request"
                    className="ml-3 h-9 w-9 shrink-0 rounded-full bg-white/15 hover:bg-[#D1FF42] hover:text-[#061426] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white/15 disabled:hover:text-white disabled:active:scale-100 text-white flex items-center justify-center transition-[background-color,color,transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </button>
                </div>
                {error && (
                  <p
                    id="contact-input-error"
                    role="alert"
                    className="mt-3 inline-flex items-center gap-2 text-sm text-red-300"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    {error}
                  </p>
                )}
                {submitted && (
                  <p className="mt-3 inline-flex items-center gap-2 text-sm text-[#D1FF42]">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    Thank you! Our NaturaCargo export-import team will reach out shortly.
                  </p>
                )}
              </form>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 text-sm">
              <div>
                <p className="font-semibold text-[#9FB0C7]">
                  Location
                </p>
                <p className="mt-2 text-white leading-relaxed">
                  Jl. RM Panji Anom No. 5A, Pagutan,
                  <br />
                  Mataram, Nusa Tenggara Barat, Indonesia
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#9FB0C7]">
                  Phone &amp; WhatsApp
                </p>
                <div className="mt-2">
                  <a
                    href={FOOTER_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D1FF42] hover:bg-[#C2F527] active:scale-[0.98] text-[#061426] font-semibold text-sm px-4 py-2 tabular-nums transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" />
                    <span>+62 8123721237</span>
                    <ArrowUpRight className="h-5 w-5 shrink-0" />
                  </a>
                </div>
              </div>

              <div>
                <p className="font-semibold text-[#9FB0C7]">
                  Email
                </p>
                <p className="mt-2">
                  <a
                    href="mailto:naturalombok17@gmail.com"
                    className="text-white hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]"
                  >
                    naturalombok17@gmail.com
                  </a>
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#9FB0C7]">
                  Operating hours
                </p>
                <p className="mt-2 text-white tabular-nums">
                  Monday to Saturday, 08:30 to 17:00 WITA
                </p>
              </div>
            </div>
          </div>

          {/* Office Location Map */}
          <div className="py-8 border-b border-white/15">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <MapPin className="h-5 w-5 text-[#D1FF42] shrink-0" />
                <span>Office Location: Pagutan, Mataram, Lombok</span>
              </div>
              <a
                href={MAPS_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#D1FF42] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]"
              >
                Open in Google Maps
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>
            <div className="w-full h-[240px] sm:h-[280px] rounded-[20px] overflow-hidden border border-white/15 bg-[#132238]">
              <iframe
                title="NaturaCargo Lombok Office Location Map"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Middle Link Columns */}
          <div className="py-10 grid grid-cols-2 sm:grid-cols-4 gap-8 border-b border-white/15 text-sm">
            <div>
              <p className="font-semibold text-white mb-4">
                General
              </p>
              <ul className="space-y-3 text-[#CBD5E1]">
                <li>
                  <a href="#home" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Why Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-white mb-4">
                Services
              </p>
              <ul className="space-y-3 text-[#CBD5E1]">
                <li>
                  <a href="#services" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Sea Air Service
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Consolidation
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Custom Brokerage &amp; Document Handling
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Warehousing &amp; Distribution Services
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-white mb-4">
                Information
              </p>
              <ul className="space-y-3 text-[#CBD5E1]">
                <li>
                  <a
                    href="https://www.mentarifreight.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]"
                  >
                    Mentari Freight Services
                  </a>
                </li>
                <li>
                  <a href="#routes" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Global Trade Lanes
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Shipping Process
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Export-Import FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-white mb-4">
                Social
              </p>
              <ul className="space-y-3 text-[#CBD5E1]">
                <li>
                  <a href="#contact" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={FOOTER_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D1FF42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]"
                  >
                    WhatsApp Business
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <BrandLogo variant="dark" />
            <p className="text-sm text-[#9FB0C7]">
              © 2026 NaturaCargo Lombok. Authorized Agent of PT. Mentari Freight Services.
            </p>
            <div className="flex items-center gap-6 text-sm text-[#CBD5E1]">
              <a href="#contact" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                Terms &amp; Conditions
              </a>
              <a href="#contact" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1FF42]">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
