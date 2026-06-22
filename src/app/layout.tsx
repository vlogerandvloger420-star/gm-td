import type { Metadata } from "next";
import { Space_Grotesk, Sora, Manrope, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Elevate Horizon | Premium Growth & AI-Powered Branding Agency",
  description: "Scale your brand beyond limits. Elevate Horizon is a next-generation marketing and design agency crafting high-performance AI-powered strategies, luxury brand identities, and premium web design.",
  keywords: ["marketing agency", "growth marketing", "AI marketing", "branding", "web design", "performance marketing", "Elevate Horizon"],
  authors: [{ name: "Elevate Horizon" }],
  metadataBase: new URL("https://elevatehorizon.com"),
  openGraph: {
    title: "Elevate Horizon | Premium Growth & AI-Powered Branding Agency",
    description: "Scale your brand beyond limits. Elevate Horizon is a next-generation marketing and design agency.",
    url: "https://elevatehorizon.com",
    siteName: "Elevate Horizon",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elevate Horizon | Premium Growth & AI-Powered Branding Agency",
    description: "Scale your brand beyond limits. Elevate Horizon is a next-generation marketing and design agency.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${sora.variable} ${manrope.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#050505] text-white flex flex-col font-sans overflow-x-hidden selection:bg-[#6D28FF] selection:text-white">
        {children}
      </body>
    </html>
  );
}
