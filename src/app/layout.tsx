import { connection } from "next/server";
import { live } from "@/lib/services/config";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/config/site";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";

const title = site.name + " | " + site.title;
export const metadata: Metadata = {
  robots: live ? undefined : { index: false, follow: false },
  metadataBase: site.url ? new URL(site.url) : undefined,
  applicationName: site.name,
  title,
  description: site.description,
  icons: { icon: "/brand/mark.svg" },
  openGraph: {
    title,
    description: site.description,
    type: "website",
    siteName: site.name,
    url: site.url,
    images: site.url ? ["/images/engineering.webp"] : undefined,
  },
};
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  return (
    <html lang="en">
      <body>
        <a className="sr-only focus:not-sr-only" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
