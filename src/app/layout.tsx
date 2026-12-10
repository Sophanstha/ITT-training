import type { Metadata } from "next";
import { Libre_Franklin, Newsreader, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/config/site";

// Free stand-ins for the reference site's Adobe fonts:
// Kepler Std Display -> Newsreader (display optical size, light + italic)
// Sofia Pro          -> Outfit (geometric UI labels and buttons)
// Benton Sans        -> Libre Franklin (body copy)
const display = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const ui = Outfit({
  variable: "--font-ui",
  subsets: ["latin"],
});

const body = Libre_Franklin({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} | Beauty Training in Gongabu, Kathmandu`,
  description: site.description,
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${ui.variable} ${body.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
