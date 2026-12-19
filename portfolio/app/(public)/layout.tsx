import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Pixelify_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { HyperCardCursorBg } from "@/components/HyperCardCursorBg";

import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "Kawnullah Misbahudin | Backend-Focused Software Engineer",
    template: "%s | Kawnullah Misbahudin",
  },
  description:
    "Portfolio of Kawnullah Misbahudin, a backend-focused software engineer building APIs, database-driven applications, and practical software solutions.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Kawnullah Misbahudin",
    title: "Kawnullah Misbahudin | Backend-Focused Software Engineer",
    description:
      "Backend-focused software engineer building REST APIs, database-driven applications, and practical software systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kawnullah Misbahudin | Backend-Focused Software Engineer",
    description:
      "Backend-focused software engineer building REST APIs, database-driven applications, and practical software systems.",
  },
  robots: {
    index: true,
    follow: true,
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
      data-scroll-behavior="smooth"
      className={`hypercard-theme ${inter.variable} ${pixelifySans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="hypercard-dither text-black font-sans antialiased selection:bg-black selection:text-white">
        <HyperCardCursorBg />
        <div className="relative z-10">{children}</div>
        <Toaster />
      </body>
    </html>
  );
}
