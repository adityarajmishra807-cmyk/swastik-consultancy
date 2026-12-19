import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/analytics";
import { OrgJsonLd } from "@/components/org-jsonld";
import { MobileContactBar } from "@/components/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { services } from "@/content/services";
import { formatPhone, telHref } from "@/lib/contact-links";
import { isProductionUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const sourceSerif = localFont({
  src: "./fonts/source-serif-4-latin-wght-normal.woff2",
  variable: "--font-source-serif",
  weight: "200 900",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Swastik Consultancy | CBSE Affiliation & School Development Guidance",
    template: "%s | Swastik Consultancy",
  },
  description: site.shortDescription,
  applicationName: site.name,
  formatDetection: { telephone: false },
  robots: isProductionUrl ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
};

export const viewport: Viewport = {
  themeColor: "#183568",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const navServices = services.map(({ slug, shortTitle, cardSummary }) => ({ slug, shortTitle, cardSummary }));
  return (
    <html lang="en-IN" className={`${manrope.variable} ${sourceSerif.variable}`}>
      <body className="flex min-h-dvh flex-col pb-[4.75rem] sm:pb-0">
        <SiteHeader services={navServices} telHref={telHref()} phoneLabel={formatPhone()} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileContactBar />
        <Analytics />
        <OrgJsonLd />
      </body>
    </html>
  );
}
