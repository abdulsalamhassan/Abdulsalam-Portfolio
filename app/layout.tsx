import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { SITE_CONFIG } from "@/lib/data";

const heading = localFont({
  src: "./fonts/space-grotesk.woff2",
  weight: "500 700",
  variable: "--font-heading",
  display: "swap",
});

const body = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  weight: "400 800",
  variable: "--font-jakarta",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "400 600",
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = SITE_CONFIG.siteUrl;
const PAGE_TITLE = `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: SITE_CONFIG.description,
  metadataBase: new URL(siteUrl),
  keywords: [
    "Abdulsalam H. Shiikhow",
    "Abdulsalam Hassan Shiikhow",
    "CTO",
    "Techpoint Solutions",
    "AI Product Engineer",
    "LLM Engineer",
    "RAG Systems",
    "Backend Engineer",
    "NestJS",
    "FastAPI",
    "PostgreSQL",
    "SIMAD AI Institute",
    "Mogadishu",
    "Somalia",
  ],
  authors: [{ name: SITE_CONFIG.name, url: siteUrl }],
  creator: SITE_CONFIG.name,
  openGraph: {
    title: PAGE_TITLE,
    description: SITE_CONFIG.description,
    url: siteUrl,
    siteName: `${SITE_CONFIG.name} Portfolio`,
    locale: "en_US",
    type: "website",
    images: [{ url: SITE_CONFIG.shareImage, width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.shareImage],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable} ${mono.variable}`}>
        {children}
        <JsonLd />
      </body>
    </html>
  );
}
