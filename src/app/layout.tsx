import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Malayalam } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-malayalam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nearvo.in"),
  alternates: {
    canonical: "/",
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  robots: {
    index: true,
    follow: true,
  },
  title: {
    default: "Nearvo — Everything Nearby. All in One Place. | Kerala Classifieds & Services",
    template: "%s | Nearvo Kerala",
  },
  description:
    "Buy & sell used electronics, cars, bikes, furniture, plots, or find local services like tuition, plumbers, electricians, home nurses, cooks, and drivers across Kerala on nearvo.in.",
  keywords: [
    "Kerala classifieds",
    "nearvo.in",
    "used electronics Malappuram",
    "used phones Kochi",
    "Kozhikode local services",
    "home nurse Kerala",
    "plumber near me Kerala",
    "used cars Thrissur",
    "tuition Kerala",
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
    <html lang="en" className={`${plusJakartaSans.variable} ${notoMalayalam.variable}`}>
      <body className="font-sans min-h-screen flex flex-col bg-[#f8f9fc] text-navy">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
