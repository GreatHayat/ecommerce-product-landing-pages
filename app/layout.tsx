import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title:
    "Smart Portable Blender | 4 Modes, BPA-Free | 149 SAR — Free KSA Delivery",
  description:
    "Shop the smart 4-mode portable blender in Saudi Arabia. 12-blade motor, 420ml insulated vessel, baby food mode & auto-clean. Cash on delivery. Ships to Riyadh, Jeddah & all KSA in 2–3 days.",
  // openGraph: {
  //   title:
  //     "Smart Portable Blender — 4 Modes, BPA-Free, 149 SAR | Free KSA Delivery",
  //   description:
  //     "Fresh smoothies, baby food, icy drinks & auto-clean — all in one portable blender. 12-blade motor, 5-hour cold retention. COD available. Deliver anywhere in Saudi Arabia.",
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
