import type { Metadata } from "next";
import { Dosis, Inter_Tight, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SiteProvider } from "@/components/SiteProvider";

const iranYekanX = localFont({
  src: "../fonts/IRANYekanXVF.woff2",
  weight: "100 900",
  variable: "--font-iranyekanx",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

const dosis = Dosis({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dosis",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "علی جابز | Ali Jobs — Design System Engineer",
  description:
    "وب‌سایت شخصی علی جابز — مهندس دیزاین سیستم؛ میز طراحی تعاملی، کیس‌استادی‌ها، رزومه و یادداشت‌های فنی.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body
        className={`${iranYekanX.variable} ${interTight.variable} ${dosis.variable} ${jetbrainsMono.variable} font-sans selection:bg-[#1F3DFF]/20 selection:text-[#1F3DFF]`}
      >
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
