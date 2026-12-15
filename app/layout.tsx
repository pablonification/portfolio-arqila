import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import DynamicGradient from "@/components/DynamicGradient";
import "./type.css";
import { BORING_BOOT_SCRIPT } from "@/lib/boring-mode";
import BoringFavicon from "@/components/BoringFavicon";

const geist = localFont({ src: "./fonts/geist.woff2", variable: "--font-geist", weight: "100 900", display: "swap", preload: false, fallback: ["Arial"] });
// Archivo, black weight only, with its width range: the big name and titles use the narrowest cut.
const archivo = localFont({ src: "./fonts/archivo.woff2", variable: "--font-archivo", weight: "900", display: "swap", fallback: ["Arial Narrow", "Arial"], declarations: [{ prop: "font-stretch", value: "62% 125%" }] });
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
  metadataBase: new URL("https://arqilasp.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Arqila Surya Putra Portfolio",
    title: "Arqila Surya Putra | Portfolio",
    description:
      "Portfolio of Arqila Surya Putra - Software Developer showcasing projects, works, and skills.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arqila Surya Putra | Portfolio",
    description:
      "Portfolio of Arqila Surya Putra - Software Developer showcasing projects, works, and skills.",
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
    <html lang="en" suppressHydrationWarning className={[geist, archivo, instrument, caveat].map((font) => font.variable).join(" ")}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: BORING_BOOT_SCRIPT }} />
        <BoringFavicon />
        <DynamicGradient />
        <div className="site-content relative z-0 min-h-[100dvh] overflow-x-clip">
          <NavBar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
