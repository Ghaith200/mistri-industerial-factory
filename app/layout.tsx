import type { Metadata } from "next";
import { Barlow_Condensed, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { BRAND, SITE_URL } from "./lib/seo";
import { CartProvider } from "./components/CartContext";
import { ScrollProgress } from "./components/MotionPrimitives";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} — Industrial Engineering & Heavy Civil Construction`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Mistri delivers precision heavy civil infrastructure, highways, runways, deep excavation, and structural steel engineering since 1980.",
  applicationName: BRAND.fullName,
  keywords: [
    "Mistri",
    "industrial engineering",
    "civil construction",
    "infrastructure",
    "structural steel",
    "highways",
    "airports",
  ],
  icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
  openGraph: {
    type: "website",
    title: `${BRAND.name} — Industrial Engineering & Heavy Civil Construction`,
    description:
      "Precision heavy civil infrastructure, highways, runways, deep excavation, and structural steel engineering.",
    siteName: BRAND.fullName,
    locale: "en_US",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Industrial Engineering & Heavy Civil Construction`,
    description:
      "Precision heavy civil infrastructure, highways, runways, deep excavation, and structural steel engineering.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${barlowCondensed.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <CartProvider>
          <ScrollProgress />
          <a className="skip-link" href="#page-content">
            Skip to content
          </a>
          <SiteHeader />
          <main id="page-content">{children}</main>
          <SiteFooter />
        </CartProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
