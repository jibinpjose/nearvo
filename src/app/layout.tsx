import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nearvo — Everything Nearby. All in One Place. | Kerala Classifieds & Services",
    template: "%s | Nearvo Kerala",
  },
  description:
    "Buy & sell used electronics, cars, bikes, plots, or hire verified local services like home nurses, cooks, drivers, plumbers, and tuition teachers across Kerala on nearvo.in.",
  keywords: [
    "Kerala classifieds",
    "nearvo.in",
    "used phones Kochi",
    "Kozhikode local services",
    "home nurse Kerala",
    "plumber near me Kerala",
    "used cars Thrissur",
  ],
  openGraph: {
    title: "Nearvo — Everything Nearby. All in One Place.",
    description: "Kerala's hyperlocal classifieds & local services marketplace.",
    url: "https://nearvo.in",
    siteName: "Nearvo",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="font-sans min-h-screen flex flex-col bg-[#f8f9fc] text-navy">
        {children}
      </body>
    </html>
  );
}
