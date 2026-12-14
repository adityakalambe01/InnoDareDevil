import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Suspense } from "react";
import { DevilCursor } from "@/components/ui/devil-cursor";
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

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('idd_theme');
    var dark = stored ? stored === 'dark' : true;
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050205] text-zinc-100 transition-colors duration-200">
        <Script id="idd-theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <Suspense fallback={null}>
          <DevilCursor />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
