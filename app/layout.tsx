import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import RevealObserver from "@/components/reveal-observer";
import { profile } from "@/lib/portfolio";
import { siteUrl } from "@/lib/site";

const homeTitle = `${profile.name} | Student Developer in Doha, Qatar`;
const homeDescription =
  "Abdullah Ahmer is a Doha College student in Qatar exploring computer science, mathematics, and electronics through software, programming, and hardware projects.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s | ${profile.name}`,
  },
  description: homeDescription,
  applicationName: "Abdullah Ahmer Portfolio",
  authors: [{ name: profile.name, url: "/" }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
    siteName: profile.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: homeTitle,
    description: homeDescription,
  },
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
