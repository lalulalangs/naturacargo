"use client";

import React, { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Routes", href: "#routes" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [activeHref, setActiveHref] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const isClickScrollingRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    isClickScrollingRef.current = true;
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      isClickScrollingRef.current = false;
      scrollTimerRef.current = null;
    }, 800);
  };

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrollingRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F4F6F9]/92 backdrop-blur-md border-b border-[#C7D1DD]/50">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        <BrandLogo variant="light" />

        {/* Desktop floating pill nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 bg-[#E8EDF4] border border-[#C7D1DD]/80 rounded-full p-1"
        >
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`px-4 py-2 rounded-full text-sm font-semibold active:scale-[0.98] transition-[color,background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0251B0] ${
                  isActive
                    ? "bg-[#0251B0] text-white shadow-xs"
                    : "text-[#334155] hover:text-[#0B1524]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop right CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#0251B0] hover:bg-[#013B82] active:scale-[0.98] text-white text-sm font-semibold px-6 py-3 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0251B0]"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full bg-[#E8EDF4] border border-[#C7D1DD] text-[#0B1524] active:scale-[0.96] transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0251B0]"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#C7D1DD]/60 bg-[#F4F6F9] px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => {
                handleNavClick(item.href);
                setMobileOpen(false);
              }}
              className={`block px-4 py-3 rounded-2xl text-sm font-semibold active:scale-[0.99] transition-[color,background-color,transform] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0251B0] ${
                activeHref === item.href
                  ? "bg-[#0251B0] text-white"
                  : "text-[#334155] hover:bg-white/70 hover:text-[#0B1524]"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block text-center rounded-full bg-[#0251B0] hover:bg-[#013B82] active:scale-[0.98] text-white text-sm font-semibold px-6 py-3 mt-2 transition-[background-color,transform] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0251B0]"
          >
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}
