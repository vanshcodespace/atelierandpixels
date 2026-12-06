import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5EFE8",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Atelier & Pixels — Creative Web Design Studio",
    template: "%s | Atelier & Pixels",
  },
  description:
    "Every idea deserves its own website. Atelier & Pixels is a boutique creative web design studio crafting bespoke business websites, personal portfolios, event hubs, wedding suites, birthday keepsakes, and custom digital experiences.",
  keywords: [
    "creative web design agency",
    "custom website studio",
    "boutique web design",
    "business websites",
    "personal portfolio websites",
    "event websites",
    "digital wedding invitations",
    "birthday websites",
    "Atelier and Pixels",
  ],
  authors: [{ name: "Atelier & Pixels" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Atelier & Pixels",
    title: "Atelier & Pixels — Every Idea Deserves Its Own Website",
    description:
      "We create beautiful, interactive and thoughtfully crafted websites that turn your ideas into unforgettable digital experiences.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atelier & Pixels — Creative Web Design Studio",
    description:
      "Your ideas deserve more than just a website. Custom business, portfolio, event, celebration, and tailor-made digital experiences.",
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
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="bg-ivory text-charcoal font-sans antialiased selection:bg-burgundy selection:text-ivory">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-burgundy focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ivory focus:shadow-lg"
        >
          Skip to content
        </a>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
