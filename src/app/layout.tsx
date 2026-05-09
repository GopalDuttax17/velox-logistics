import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Velox Logistics | Global Freight & Shipping Solutions",
  description: "Premium logistics and freight forwarding services. Air, sea, and road shipping worldwide. Reliable, fast, and secure delivery solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} min-h-screen flex flex-col font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}