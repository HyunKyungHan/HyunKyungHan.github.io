import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const geistSans = GeistSans; // bundled locally (no Google Fonts fetch at build time)

const geistMono = GeistMono;

export const metadata: Metadata = {
  title: "Hyunkyung Han",
  description: "Research in medical imaging and computer vision",
  icons: {
    icon: "/favicon.ico", // 또는 "/icon.png"
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
