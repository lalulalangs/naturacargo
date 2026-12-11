import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title:
    "NaturaCargo | Authorized Lombok Agent of PT. Mentari Freight Services",
  description:
    "International export and import freight forwarding from Lombok, Indonesia. Authorized agent of PT. Mentari Freight Services for ocean LCL/FCL, weekly consolidation, air freight, and customs brokerage.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F6F9] text-[#0B1524] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
