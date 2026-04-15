import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PageTransition } from "@/components/PageTransition";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://babelash.studio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Babelash Architecture Studio — Where Vision Meets Structure", template: "%s · Babelash Studio" },
  description: "An architecture and design studio crafting quiet, enduring spaces where vision meets structure.",
  openGraph: {
    title: "Babelash Architecture Studio",
    description: "Where Vision Meets Structure",
    url: siteUrl,
    siteName: "Babelash Studio",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Babelash Architecture Studio", description: "Where Vision Meets Structure" },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <ThemeProvider>
          <CustomCursor />
          <ScrollProgress />
          <SiteHeader />
          <PageTransition>
            <main className="min-h-screen">{children}</main>
          </PageTransition>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
