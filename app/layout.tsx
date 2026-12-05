import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import RevealObserver from "@/components/reveal-observer";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  metadataBase: new URL("https://abdullahahmer.vercel.app"),
  title: {
    default: "Abdullah Ahmer — Computer Science, Mathematics & Engineering",
    template: "%s — Abdullah Ahmer",
  },
  description: profile.summary,
  applicationName: "Abdullah Ahmer Portfolio",
  verification: {
    google: "MHOdblMj117OKqpAlg-2T5ajI1csrV4JcOZOsz8dwfM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <RevealObserver />
        <main>{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
