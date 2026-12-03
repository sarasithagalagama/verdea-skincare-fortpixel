import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { ClientShell } from "@/components/layout/ClientShell";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://verdea.fortpixel.com"),
  title: {
    default: "VERDÉA — Skin & Nature | Botanical Skincare Concept",
    template: "%s | VERDÉA — Skin & Nature",
  },
  description:
    "Rooted in nature. Made for you. A contemporary botanical skincare e-commerce concept designed and developed by FortPixel.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "VERDÉA — Skin & Nature",
    description:
      "Thoughtfully imagined skincare, inspired by nature and the beauty of everyday rituals.",
    url: "https://verdea.fortpixel.com/",
    siteName: "VERDÉA — Skin & Nature",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${cormorant.variable}`}>
      <body className="bg-cream text-ink antialiased">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
