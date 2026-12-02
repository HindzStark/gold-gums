import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import LocationsProvider from "@/components/layout/LocationsProvider";
import Preloader from "@/components/motion/Preloader";
import { ScrollProgress } from "@/components/motion/effects";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Re-render pages hourly so the factory switch in lib/locations.ts reaches the HTML without a redeploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Gold Gums - Premium Industrial Adhesives",
  description:
    "Gold Gums is a trusted name in industrial adhesives and food products, delivering quality from Sagar to the world.",
  keywords:
    "gold gums, Gold Gums, gold gums Sagar, industrial adhesives, premium adhesives, adhesives manufacturer",
  openGraph: {
    title: "Gold Gums - Premium Industrial Adhesives",
    description:
      "Discover Gold Gums for trusted industrial adhesives and food products. Serving quality from Sagar to the world.",
    url: "https://goldgums.in",
    type: "website",
    images: [
      {
        url: "https://www.goldgums.in/_next/static/media/Logo.25d57eb6.svg",
        width: 1200,
        height: 630,
        alt: "Gold Gums - Premium Products",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://goldgums.in" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Gold Gums",
              url: "https://goldgums.in",
              logo: "https://www.goldgums.in/_next/static/media/Logo.25d57eb6.svg",
              description:
                "Gold Gums is a leading manufacturer of industrial adhesives and food products.",
            }),
          }}
        />
      </head>
      <body
        className={`${display.variable} ${geistSans.variable} ${geistMono.variable} bg-cream-100 font-sans text-bark-900 antialiased`}
      >
        <LocationsProvider renderedAt={Date.now()}>
        <SmoothScroll>
          <Preloader />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <div className="grain" aria-hidden />
        </SmoothScroll>
        </LocationsProvider>
      </body>
    </html>
  );
}
