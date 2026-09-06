import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Backend Engineer`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Backend-leaning developer building distributed systems with Spring Boot, Kafka, and Redis. B.Tech IT student at VIT Vellore.",
  keywords: [
    "Rewansh Choudhary",
    "Backend Developer",
    "Spring Boot",
    "Apache Kafka",
    "Redis",
    "Distributed Systems",
    "Java",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Backend Engineer`,
    description:
      "Backend-leaning developer building distributed systems with Spring Boot, Kafka, and Redis.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Backend Engineer`,
    description:
      "Backend-leaning developer building distributed systems with Spring Boot, Kafka, and Redis.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
