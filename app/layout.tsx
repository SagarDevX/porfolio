import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import ThemeProvider from "./components/ThemeProvider";
import BottomBlur from "./components/BottomBlur";
import ClickSound from "./components/ClickSound";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"]
});
const CormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const title = "Sagar Pundir | Design Engineer & Frontend Developer";
const description =
  "Portfolio of Sagar Pundir, a design engineer and frontend developer building with React, Next.js and Framer Motion. Explore ReScan, GitScope and CineZest.";
const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Sagar Pundir, Design Engineer and Frontend Developer",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sagar--portfolio.vercel.app"),
  title: { default: title, template: "%s | Sagar Pundir" },
  description,
  authors: [{ name: "Sagar Pundir" }],
  alternates: { canonical: "./" },
  openGraph: {
    title,
    description,
    url: "./",
    siteName: "Sagar Pundir",
    type: "website",
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en">
      <body className={`${inter.className} ${CormorantGaramond.variable} antialiased bg-neutral-100 dark:bg-[#100F0F]`}>
        <ThemeProvider>
          <Navbar />
          <ClickSound/>
          {children}
          <Analytics />
          <BottomBlur/>
        </ThemeProvider>
      </body>

    </html>
  );
}
