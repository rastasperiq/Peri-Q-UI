import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { EnvironmentBanner } from "@/components/environment-banner";
import { MobileCartBar } from "@/components/mobile-cart-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { currentEnvironment } from "@/lib/environment";
import { siteConfig } from "@/lib/site";
import { CartProvider } from "@/lib/cart";
import { CustomerAuthProvider } from "@/lib/customer-auth";
import "./globals.css";

// Big Shoulders Display (SIL Open Font License, see app/fonts/OFL.txt),
// self-hosted and subset to Latin so no font is fetched from a third party.
const bigShoulders = localFont({
  src: "./fonts/BigShouldersDisplay-var.woff",
  variable: "--font-big-shoulders",
  weight: "100 900",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "RastasperiQ: flame-grilled chesanyama in Bloemfontein",
    template: "%s | RastasperiQ",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // The TEST site must never appear in search results.
  ...(currentEnvironment() === "test" ? { robots: { index: false, follow: false } } : {}),
  alternates: { canonical: "/" },
  manifest: "/site.webmanifest",
  icons: {
    icon: "/white-app-icon.png",
    apple: "/white-app-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "RastasperiQ",
    description: siteConfig.description,
    images: [
      {
        url: "/Logo.png",
        width: 1536,
        height: 1024,
        alt: "RastasperiQ logo",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#141110",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA" className={bigShoulders.variable}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <EnvironmentBanner />
        <CustomerAuthProvider><CartProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <MobileCartBar />
        </CartProvider></CustomerAuthProvider>
      </body>
    </html>
  );
}
