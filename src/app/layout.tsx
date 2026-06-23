import {NextIntlClientProvider} from "next-intl";
import {getMessages} from "next-intl/server";
import type {Metadata} from "next";
import {SiteFooter} from "@/components/navigation/SiteFooter";
import {SiteHeader} from "@/components/navigation/SiteHeader";
import {JsonLd} from "@/components/seo/JsonLd";
import {websiteSchema} from "@/lib/schema";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mistfallhunterwiki.online")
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
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
