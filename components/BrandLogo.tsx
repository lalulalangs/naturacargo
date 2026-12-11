import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export function BrandLogo({ variant = "light" }: BrandLogoProps) {
  const isDark = variant === "dark";
  const ringStroke = isDark ? "#D1FF42" : "#0251B0";
  const textFill = isDark ? "#FFFFFF" : "#0B1524";
  const subTextFill = isDark ? "#C7D1DD" : "#526075";

  return (
    <a
      href="#home"
      className="inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0251B0] rounded-xl"
      aria-label="NaturaCargo Lombok"
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="29"
          stroke={ringStroke}
          strokeWidth="2"
          fill={isDark ? "#0F1D32" : "#FFFFFF"}
        />
        <circle
          cx="32"
          cy="32"
          r="19"
          stroke={ringStroke}
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <defs>
          <path id={`topArc-${variant}`} d="M 10,32 A 22,22 0 1,1 54,32" />
          <path id={`botArc-${variant}`} d="M 54,34 A 22,22 0 1,1 10,34" />
        </defs>
        <text
          fill={ringStroke}
          fontSize="6.4"
          fontWeight="700"
          letterSpacing="1.2"
        >
          <textPath
            href={`#topArc-${variant}`}
            startOffset="50%"
            textAnchor="middle"
          >
            NATURA CARGO
          </textPath>
        </text>
        <text
          fill={subTextFill}
          fontSize="6"
          fontWeight="700"
          letterSpacing="1"
        >
          <textPath
            href={`#botArc-${variant}`}
            startOffset="50%"
            textAnchor="middle"
          >
            LOMBOK, INDONESIA
          </textPath>
        </text>
        <text
          x="32"
          y="36.5"
          textAnchor="middle"
          fill={textFill}
          fontSize="14.5"
          fontWeight="800"
          letterSpacing="-0.5"
        >
          NC
        </text>
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`text-lg font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-[#0B1524]"
          }`}
        >
          NaturaCargo
        </span>
        <span
          className={`text-[13px] font-medium mt-1 ${
            isDark ? "text-[#C7D1DD]" : "text-[#526075]"
          }`}
        >
          Lombok, Indonesia
        </span>
      </div>
    </a>
  );
}
