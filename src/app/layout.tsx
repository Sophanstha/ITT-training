import type { Metadata } from "next";
import { DM_Sans, STIX_Two_Text } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/config/site";

// Fonts from the New ITC preview: STIX Two Text for display, DM Sans for everything else.
const display = STIX_Two_Text({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const sans = DM_Sans({
  variable: "--font-sans-dm",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} | Beauty Training in Gongabu, Kathmandu`,
  description: site.description,
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
