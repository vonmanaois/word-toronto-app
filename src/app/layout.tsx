import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import TopNav from "@/components/layout/TopNav";
import BottomNav from "@/components/layout/BottomNav";
import SiteFooter from "@/components/layout/SiteFooter";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Word Toronto",
  description:
    "Devotional plans, church events, and resources for the Word Toronto community.",
  applicationName: "Word Toronto",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${fraunces.variable} antialiased`}>
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#f7e7d2,transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#dbe9e0,transparent_45%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#f9f5ef,transparent_35%,#f4ede4)]" />
        </div>
        <TopNav />
        <main className="mx-auto flex min-h-[calc(100dvh-220px)] w-full max-w-6xl flex-col gap-16 px-5 pb-24 pt-6 sm:px-8 lg:px-12">
          {children}
        </main>
        <SiteFooter />
        <BottomNav />
      </body>
    </html>
  );
}
