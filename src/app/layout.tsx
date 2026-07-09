import type { Metadata, Viewport } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/animation/MotionProvider";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://gulmi-coffee.vercel.app"),
  title: {
    default: "Gulmi Coffee | Specialty Coffee From Nepal's Hills",
    template: "%s | Gulmi Coffee",
  },
  description:
    "Gulmi Coffee sources, roasts, and supplies specialty Arabica coffee grown in the hills of Gulmi, Nepal.",
  openGraph: {
    title: "Gulmi Coffee",
    description: "Wholesale specialty coffee from the hills of Gulmi, Nepal.",
    url: "/",
    siteName: "Gulmi Coffee",
    images: [
      {
        url: "/images/hero-coffee-hands.jpg",
        width: 1600,
        height: 1000,
        alt: "Hands holding Gulmi Coffee beans",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8c6239",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <MotionProvider />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
