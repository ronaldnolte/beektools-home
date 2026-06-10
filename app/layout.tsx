import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "BeekTools",
  description:
    "Manage your apiaries with native support for both Top Bar and Langstroth Hives, track inspections, and schedule perfect inspections using weather forecasting.",
  openGraph: {
    title: "BeekTools - Smarter Beekeeping",
    description:
      "Manage your apiaries with native support for both Top Bar and Langstroth Hives, track inspections, and schedule perfect inspections using weather forecasting.",
    url: "https://beektools.com",
    siteName: "BeekTools",
    images: [
      {
        url: "https://beektools.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "BeekTools - Smarter Beekeeping Portal",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BeekTools - Smarter Beekeeping",
    description:
      "Manage your apiaries with native support for both Top Bar and Langstroth Hives, track inspections, and schedule perfect inspections using weather forecasting.",
    images: ["https://beektools.com/og-image.png"],
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icon-192.png?v=2",
    apple: "/apple-icon.png?v=2",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#F5A623",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <GoogleAnalytics
          gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID || "G-9JW6ZWQSE3"}
        />
      </body>
    </html>
  );
}
