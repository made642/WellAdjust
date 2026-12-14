import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WellAdjust | Natural Care, Balanced Living",
  description:
    "Natural medicine and recovery care for athletes and the public, specializing in bonesetting, acupuncture, TMJ disorder relief, and sciatica care.",
  keywords: [
    "natural medicine",
    "athletic recovery",
    "bonesetting",
    "acupuncture",
    "TMJ disorder relief",
    "sciatica care"
  ],
  openGraph: {
    title: "WellAdjust | Natural Care, Balanced Living",
    description:
      "Natural medicine and recovery care for athletes and the public, with bonesetting, acupuncture, TMJ disorder relief, and sciatica care.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
