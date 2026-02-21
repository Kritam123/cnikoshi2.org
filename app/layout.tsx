import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CNI Koshi Province - Confederation of Nepalese Industries",
  description:
    "Promoting industrial growth and fostering collaboration for a prosperous Koshi Province.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-white">
        <Navbar />
        {children}
        <Footer />
        {/*  */}
        <script src="https://code.iconify.design/3/3.1.0/iconify.min.js"></script>
      </body>
    </html>
  );
}
