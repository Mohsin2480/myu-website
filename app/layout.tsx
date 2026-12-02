import type { Metadata, Viewport } from "next";
import { Overpass } from "next/font/google";
import { getSiteUrl, siteConfig } from "@/lib/siteConfig";
import "./globals.css";

/* Overpass descends from Highway Gothic, the road-signage face: the type of the Builder Line. */
const overpass = Overpass({
  variable: "--font-overpass",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: siteConfig.name,
    template: `%s – ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_GB",
    images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${overpass.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ground text-ink">{children}</body>
    </html>
  );
}
