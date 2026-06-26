import {NextIntlClientProvider} from "next-intl";
import {getMessages} from "next-intl/server";
import type {Metadata} from "next";
import Script from "next/script";
import {SiteFooter} from "@/components/navigation/SiteFooter";
import {SiteHeader} from "@/components/navigation/SiteHeader";
import {JsonLd} from "@/components/seo/JsonLd";
import {organizationSchema, websiteSchema} from "@/lib/schema";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-8RDBV6VKSK";

export const metadata: Metadata = {
  metadataBase: new URL("https://mistfallhunterwiki.online"),
  icons: {
    icon: [
      {url: "/icon.svg", type: "image/svg+xml"},
      {url: "/favicon.ico", sizes: "any"}
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png"
  },
  verification: {
    google: "eTT2-Nj3esN8UZEHQuJSMv-dTmEJDR17s3tNd_9JCNU"
  }
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();

  return (
    <html lang="en">
      <body>
        <NextIntlClientProvider messages={messages}>
          <a href="#main" className="sr-only-focusable bg-volt-lime px-3 py-2 font-bold text-ink-black">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <JsonLd data={websiteSchema()} />
          <JsonLd data={organizationSchema()} />
        </NextIntlClientProvider>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
