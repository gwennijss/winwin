import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Measure } from "@/components/Measure";
import { SiteNav } from "@/components/SiteNav";
import { trabat } from "./fonts";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Win Win",
  description: "Win Win logo animation",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} ${trabat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <SiteNav />
        {children}
        <Measure />
      </body>
    </html>
  );
}
