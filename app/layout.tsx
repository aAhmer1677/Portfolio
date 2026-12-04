import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import RevealObserver from "@/components/reveal-observer";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: {
    default: "Abdullah Ahmer — Computer Science, Mathematics & Engineering",
    template: "%s — Abdullah Ahmer",
  },
  description: profile.summary,
  applicationName: "Abdullah Ahmer Portfolio",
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
      </body>
    </html>
  );
}
