import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import dynamic from "next/dynamic";

const PWAInstaller = dynamic(
  () => import("@/components/pwa/PWAInstaller").then((mod) => mod.PWAInstaller),
  { ssr: false }
);

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://baboyhub.ph";

export const viewport: Viewport = {
  themeColor: "#047857",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BaboyHub - Pig & Hog Marketplace Philippines | Buy & Sell Biik, Baboy",
    template: "%s | BaboyHub PH",
  },
  description:
    "Nangungunang online livestock marketplace sa Pilipinas para sa pagbili at pagbenta ng biik (piglets), fatteners, inahin, barako, at native baboy sa Batangas, Bulacan, Cebu, Davao, atbp.",
  keywords: [
    "buy pig philippines",
    "piglets for sale near me",
    "baboy for sale batangas",
    "biik for sale bulacan",
    "native baboy damo cebu",
    "landrace piglets price",
    "duroc boar philippines",
    "piggery business philippines",
    "hog livestock marketplace",
  ],
  authors: [{ name: "BaboyHub Philippines" }],
  creator: "BaboyHub PH",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-192x192.png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: siteUrl,
    siteName: "BaboyHub",
    title: "BaboyHub - Pig & Hog Marketplace Philippines",
    description:
      "Buy and sell piglets, fatteners, breeders, and native pigs directly from trusted Filipino backyard and commercial hog raisers.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "BaboyHub Pig Marketplace Philippines",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BaboyHub - Pig & Hog Marketplace Philippines",
    description:
      "Buy and sell piglets, fatteners, breeders, and native pigs directly from trusted Filipino hog raisers.",
    images: [
      "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BaboyHub Philippines",
    url: siteUrl,
    logo: `${siteUrl}/icons/icon-512x512.png`,
    description: "Online marketplace for livestock and hog trading in the Philippines.",
    areaServed: "Philippines",
    sameAs: [],
  };

  return (
    <html lang="tl-PH" className={`${inter.variable} ${plusJakarta.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-[#FAFAFA] text-slate-900 selection:bg-brand-100 selection:text-brand-900">
        <Navbar />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <Footer />
        <MobileBottomNav />
        <PWAInstaller />
      </body>
    </html>
  );
}
