import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Noto_Sans_Ethiopic, Outfit } from "next/font/google";
import { CartProvider } from "@/context/cart-context";
import { LanguageProvider } from "@/context/language-context";
import { DocumentLang } from "@/components/document-lang";
import { SITE_NAME } from "@/lib/config";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  variable: "--font-amharic",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_NAME} · Flowers & event décor`,
  description:
    "Bespoke rose arrangements, delivery, and event florals from Velvet Bloom. Order online with concierge follow-up.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${cormorant.variable} ${notoEthiopic.variable} h-full scroll-smooth`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <CartProvider>
          <LanguageProvider>
            <DocumentLang />
            {children}
          </LanguageProvider>
        </CartProvider>
      </body>
    </html>
  );
}
