import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-gtr",
  display: "swap",
  weight: ["400", "500", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nissan Skyline GT-R R34 | Godfather of Performance",
  description:
    "An Apple-level scrollytelling luxury showcase of the legendary Nissan Skyline GT-R R34 V-Spec II Nür, RB26DETT twin-turbo engine, and ATTESA E-TS Pro all-wheel drive.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${inter.variable} dark`}>
      <body className="bg-[#050505] text-white selection:bg-[#D40000] selection:text-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
