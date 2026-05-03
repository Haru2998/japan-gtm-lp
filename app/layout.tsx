import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { meta } from "@/constants/lpContent";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  metadataBase: new URL(meta.siteUrl),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    url: meta.siteUrl,
    title: meta.ogTitle,
    description: meta.ogDescription,
    images: [
      {
        url: meta.ogImage,
        width: 1200,
        height: 630,
        alt: meta.ogTitle,
      },
    ],
    siteName: "Japan Go-To-Market Strategy",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: meta.ogTitle,
    description: meta.ogDescription,
    images: [meta.ogImage],
    creator: meta.twitterHandle,
  },
  keywords: [
    "Japan market entry",
    "Japan go-to-market strategy",
    "entering the Japanese market",
    "Japan market research",
    "sell in Japan",
    "Japan distributor strategy",
    "Japan exhibition support",
    "日本市場進出",
    "日本市場参入",
    "販路開拓",
    "展示会支援",
    "海外企業 日本進出",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
