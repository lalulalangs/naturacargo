import React from "react";
import { ArrowUpRight } from "lucide-react";

interface SplitCtaButtonProps {
  label: string;
  href?: string;
  variant?: "lime" | "blue" | "white";
  external?: boolean;
  className?: string;
}

const variantClasses: Record<NonNullable<SplitCtaButtonProps["variant"]>, string> = {
  lime: "bg-[#D1FF42] text-[#061426] group-hover:bg-[#C2F527] group-active:bg-[#B2E81A]",
  blue: "bg-[#0251B0] text-white group-hover:bg-[#013B82] group-active:bg-[#012E68]",
  white:
    "bg-white text-[#0B1524] group-hover:bg-[#D1FF42] group-hover:text-[#061426] group-active:bg-[#D1FF42] group-active:text-[#061426]",
};

export function SplitCtaButton({
  label,
  href = "#contact",
  variant = "lime",
  external = false,
  className = "",
}: SplitCtaButtonProps) {
  const colorStyle = variantClasses[variant];

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center gap-2 group active:scale-[0.98] [-webkit-tap-highlight-color:transparent] transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0251B0] rounded-full ${className}`}
    >
      <span
        className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-[background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${colorStyle}`}
      >
        {label}
      </span>
      <span
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5 ${colorStyle}`}
        aria-hidden="true"
      >
        <ArrowUpRight className="h-5 w-5 stroke-[2.25]" />
      </span>
    </a>
  );
}
