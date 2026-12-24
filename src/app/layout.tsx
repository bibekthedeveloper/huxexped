import type { Metadata, Viewport } from "next";
import Navbar from "@/components/layout/Navbar";
import ContactProvider from "@/components/providers/ContactProvider";
import CurrencyProvider from "@/components/providers/CurrencyProvider";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { archivo, gotham, roba } from "@/lib/fonts";
import { site } from "@/lib/site";
import "./globals.css";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#0F1E2E",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name,
  url: site.url,
  description: site.description,
  areaServed: { "@type": "Country", name: "Nepal" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${gotham.variable} ${roba.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <CurrencyProvider>
          <SmoothScroll>
            <ContactProvider>
              <Navbar />
              {children}
              <Footer />
            </ContactProvider>
          </SmoothScroll>
        </CurrencyProvider>
      </body>
    </html>
  );
}