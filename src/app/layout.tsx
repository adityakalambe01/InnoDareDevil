import type { Metadata } from "next";
import localFont from "next/font/local";
import { getServerEnvironment } from "@/lib/env";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  display: "swap",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: getServerEnvironment().appUrl,
  title: {
    default: "InnoDareDevil | Dare to Innovate. Build Beyond.",
    template: "%s | InnoDareDevil",
  },
  description:
    "We transform ambitious ideas into powerful digital experiences through software engineering, artificial intelligence, and emerging technologies.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
