// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Car Rental in Tuceca | Simple and Reliable",
  description:
    "Clear prices, English-speaking support. Car hire in Tuceca, Málaga.",
  alternates: { canonical: "https://your-domain.com" }, // ← uuenda
  openGraph: {
    title: "Car Rental in Tuceca",
    description:
      "Book your car in minutes. Clear prices. English support.",
    url: "https://your-domain.com", // ← uuenda
    siteName: "Tuceca Car Rental",
    locale: "en_GB",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
