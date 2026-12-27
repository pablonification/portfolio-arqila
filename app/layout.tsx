import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./type.css";
import { BORING_BOOT_SCRIPT } from "@/lib/boring-mode";
import BoringFavicon from "@/components/BoringFavicon";

const geist = localFont({ src: "./fonts/geist.woff2", variable: "--font-geist", weight: "100 900", display: "swap", preload: false, fallback: ["Arial"] });
// Archivo, black weight only, with its width range: the big name and titles use the narrowest cut.
const archivo = localFont({ src: "./fonts/archivo.woff2", variable: "--font-archivo", weight: "900", display: "swap", fallback: ["Arial Narrow", "Arial"], declarations: [{ prop: "font-stretch", value: "62% 125%" }] });
// Hanken Grotesk, black weight only: the big poster type on /v/4 and its case studies.
const hanken = localFont({ src: "./fonts/hanken-grotesk-black.woff2", variable: "--font-hanken", weight: "900", display: "swap", preload: false, fallback: ["Helvetica Neue", "Arial"], adjustFontFallback: false });
// Instrument Serif italic, for the small serif accents.
const instrument = localFont({ src: "./fonts/instrument-italic.woff2", variable: "--font-instrument", weight: "400", style: "italic", display: "swap", preload: false, fallback: ["Georgia"] });
// Caveat is trimmed to regular weight and basic English characters.
const caveat = localFont({ src: "./fonts/caveat.woff2", variable: "--font-caveat", weight: "400", display: "swap", preload: false, fallback: ["cursive"], adjustFontFallback: false });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "Arqila Surya Putra | Portfolio",
    template: "%s | Arqila Surya Putra",
  },
  description:
    "Portfolio of Arqila Surya Putra - Software Developer showcasing projects, works, and skills in web development.",
  keywords: [
    "Arqila Surya Putra",
    "portfolio",
    "software developer",
    "web developer",
    "frontend developer",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Arqila Surya Putra" }],
  creator: "Arqila Surya Putra",
  // The address the site answers at. Without the www it redirects, and some apps will not follow that for a preview picture.
  metadataBase: new URL("https://www.arqilasp.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Arqila Surya Putra",
    url: "/",
    title: "Arqila Surya Putra",
    description: "AI and software engineer. I build things people actually use.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arqila Surya Putra",
    description: "AI and software engineer. I build things people actually use.",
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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={[geist, archivo, hanken, instrument, caveat].map((font) => font.variable).join(" ")}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: BORING_BOOT_SCRIPT }} />
        <BoringFavicon />
        {children}
      </body>
    </html>
  );
}
