import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import ThemeProvider from "./components/ThemeProvider";
import BottomBlur from "./components/BottomBlur";
import ClickSound from "./components/ClickSound";

const inter = Inter({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"]
});
const CormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Sagar Pundir",
  description: "Personal Portfolio ",
  openGraph: {
    images: ["/favicon.io"],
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
          <BottomBlur/>
        </ThemeProvider>
      </body>

    </html>
  );
}
