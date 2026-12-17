import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";

import "../globals.css";

export const metadata: Metadata = {
  title: "Ibn_Misbah | Portfolio",
  description: "Kawnullah Misbahudin's portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
