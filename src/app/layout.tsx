import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GR Infracon | Premium Engineering & Infrastructure Construction",
  description: "GR Infracon Pvt. Ltd. is a premium construction and engineering partner. Specializing in high-rise residential towers, commercial offices, villas, and large-scale infrastructure projects in Telangana and Andhra Pradesh.",
  keywords: [
    "GR Infracon",
    "Construction Company Hyderabad",
    "High-rise Residential Developers",
    "Commercial Civil Contractors",
    "Infrastructure Projects Telangana",
    "Premium Building Contractors",
    "Turnkey General Contract",
    "Shell and Core Works"
  ],
  openGraph: {
    title: "GR Infracon | Premium Engineering & Infrastructure Construction",
    description: "Multi-crore turnkey and infrastructure construction company with over 10 Million Sq. Ft. executed.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-matte-black text-white selection:bg-gold-500 selection:text-matte-black">
        {children}
      </body>
    </html>
  );
}
