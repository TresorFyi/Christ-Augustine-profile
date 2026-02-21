import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Chris Augustine — CEO Portfolio",
  description:
    "Retail growth strategist, founder, and operator. Building retail systems, scalable brands, and structured leadership.",
  openGraph: {
    title: "Chris Augustine",
    description: "Retail · Growth · Discipline · Ownership",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="antialiased">
        <Nav />
        {children}
      </body>
    </html>
  );
}
