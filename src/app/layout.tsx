import "./globals.css";
import type { Metadata } from "next";
import { Poppins, Noto_Sans } from "next/font/google";
import localFont from "next/font/local";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

/* ✅ Google Fonts */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const noto = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-noto",
  display: "swap",
});

/* ✅ Local Logo Font (OTF / TTF both work) */


export const metadata: Metadata = {
  title: "Chaufy",
  description: "Every experience starts with a click.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${noto.variable} `}
    >
      <body className="font-sans bg-brand-gray text-brand-black antialiased">

        {/* ✅ Navbar */}
        <Navbar />

        {/* ✅ Page Content */}
        <main>{children}</main>

        <Footer/>

      </body>
    </html>
  );
}