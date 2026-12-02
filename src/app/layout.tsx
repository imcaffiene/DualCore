import type { Metadata, Viewport } from "next";
import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { CookieBanner } from "@/components/CookieBanner";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/seo";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#faf9f6",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "2xStudio — AI Agents & Full-Stack Engineering Studio",
    template: "%s | 2xStudio",
  },
  description: "A two-person software studio in India building web products, mobile apps, AI agents, and workflow automation.",
  authors: [
    { name: "Sumit Kumar", url: `${SITE_URL}/about` },
    { name: "Shubham Singh", url: `${SITE_URL}/about` },
  ],
  creator: "2xStudio",
  publisher: "2xStudio",
  openGraph: {
    title: "2xStudio — AI Agents & Full-Stack Engineering Studio",
    description:
      "Two senior engineers building production AI agents, automation systems, and complex full-stack applications. Available for new projects.",
    url: "https://www.2xstudio.in/",
    siteName: "2xStudio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.2xstudio.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "2xStudio — AI Agents & Full-Stack Engineering Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "2xStudio — AI Agents & Full-Stack Engineering Studio",
    description:
      "Two senior engineers building production AI agents, automation systems, and complex full-stack applications.",
    creator: "@i_m_caffeine",
    site: "@i_m_caffeine",
    images: ["https://www.2xstudio.in/og-image.png"],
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
  // Replace with your actual Google Search Console verification code
  // verification: { google: "YOUR_ACTUAL_CODE_HERE" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#faf9f6" />
        <meta name="geo.region" content="IN" />
        <meta name="geo.placename" content="India" />
        <link rel="sitemap" type="application/xml" href={`${SITE_URL}/sitemap.xml`} />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* RSS Autodiscovery — tells feed readers and Google about your RSS feed */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="2xStudio Engineering Blog"
          href={`${SITE_URL}/feed.xml`}
        />
        {/* LLM/AI Crawler Discovery — llms.txt standard */}
        <link rel="llms" type="text/plain" href={`${SITE_URL}/llms.txt`} title="LLM-readable site index" />
        <link rel="llms-full" type="text/plain" href={`${SITE_URL}/llms-full.txt`} title="Full content for AI indexing" />
        {process.env.NEXT_PUBLIC_GA_ID && process.env.NODE_ENV !== "development" && (
          <Script id="ga-consent-default" strategy="beforeInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}

              // Default everything to denied until user accepts
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                wait_for_update: 500,
              });
            `}
          </Script>
        )}
        <JsonLd data={organizationJsonLd} />
      </head>
      <body suppressHydrationWarning>
        <main>{children}</main>
        <Suspense fallback={null}>
          <Analytics />
          <GoogleAnalytics />
          {process.env.NEXT_PUBLIC_GA_ID && process.env.NODE_ENV !== "development" && <CookieBanner />}
          <SpeedInsights />
        </Suspense>
      </body>
    </html>
  );
}