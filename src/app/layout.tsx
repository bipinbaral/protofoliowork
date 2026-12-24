import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import { brandSchema, jsonLd, personSchema, websiteSchema } from "@/lib/schema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const HOME_TITLE = "Bipin Baral (Bipin Creates) — Graphic Designer & Web Developer in Nepal";
const HOME_DESCRIPTION =
  "Bipin Baral is a graphic designer, UI/UX designer and web developer in Kathmandu, Nepal. Bipin Creates is his design and web development brand.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  icons: {
    icon: [
      { url: "/images/logo-bipin-creates.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/images/logo-bipin-creates.png",
    apple: "/images/logo-bipin-creates.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "profile",
    firstName: "Bipin",
    lastName: "Baral",
    images: [
      {
        url: "/images/work-with-bipin.png",
        width: 1200,
        height: 630,
        alt: "Bipin Baral, founder of Bipin Creates: graphic designer and web developer in Nepal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/images/work-with-bipin.png"],
  },
  // Set GOOGLE_SITE_VERIFICATION in Vercel only if you verify Search Console
  // with the HTML-tag method. The DNS method needs nothing here.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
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

import CustomCursor from "@/components/CustomCursor";
import BackToTop from "@/components/BackToTop";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import MotionProvider from "@/components/MotionProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://framerusercontent.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://framerusercontent.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd([websiteSchema(), personSchema(), brandSchema()]) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground scroll-smooth">
        <MotionProvider>
          <CustomCursor />
          {children}
          <BackToTop className="xl:hidden" />
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
