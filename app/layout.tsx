import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Aurelia Dental Studio — Modern dentistry, crafted around you",
  description:
    "Implants, clear aligners, veneers and preventive care in Austin, Texas. Specialist-led dentistry with 3D imaging, sedation options and transparent pricing.",
};

export const viewport: Viewport = { themeColor: "#041A17" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${serif.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
