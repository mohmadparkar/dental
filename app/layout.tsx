import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, Poppins } from "next/font/google";
import "./globals.css";
import { SITE } from "./site";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
// Poppins is the logo wordmark's face; used for the brand display type
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["500", "600", "700"] });
const serif = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: { default: `${SITE.name}: dentistry that feels like a day off`, template: `%s | ${SITE.name}` },
  description: `${SITE.name} opens in Sugar Land, serving the Houston area, in ${SITE.opening}. Dr. Jude Roy and Dr. Karmen Battikha, two general dentists who speak English, Spanish, Tamil and Arabic.`,
};

export const viewport: Viewport = { themeColor: "#0C3A1E" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${serif.variable} ${poppins.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
