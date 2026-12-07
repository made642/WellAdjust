import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WellAdjust | Natural Care, Balanced Living",
  description:
    "Thoughtful chiropractic and traditional bonesetting care for better movement, pain relief, and everyday wellbeing.",
  keywords: [
    "chiropractic care",
    "bone alignment",
    "ventosa therapy",
    "natural therapy",
    "wellness and rehabilitation"
  ],
  openGraph: {
    title: "WellAdjust | Natural Care, Balanced Living",
    description:
      "Restore balance, relieve pain, and move with confidence with personalized, natural care.",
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
