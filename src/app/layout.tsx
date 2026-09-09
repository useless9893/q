import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { SITE_CONFIG } from "@/lib/constants";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "QuestionBodh — Your Question Paper Hub",
    template: "%s | QuestionBodh",
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: SITE_CONFIG.author.name, url: SITE_CONFIG.author.url }],
  creator: SITE_CONFIG.author.name,
  publisher: SITE_CONFIG.name,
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "QuestionBodh — Your Question Paper Hub",
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/sociobodh-logo.webp",
        width: 1200,
        height: 630,
        alt: "QuestionBodh — Your Question Paper Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QuestionBodh — Your Question Paper Hub",
    description: SITE_CONFIG.description,
    images: ["/sociobodh-logo.webp"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} scroll-smooth`}>
      <head>
        {/* <!-- ADSENSE: Auto-ads script will go here --> */}
      </head>
      <body className="min-h-screen flex flex-col bg-bg-body text-text-primary font-inter antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        {/* <!-- ADSENSE: Footer ad placeholder --> */}
        <Footer />
      </body>
    </html>
  );
}
