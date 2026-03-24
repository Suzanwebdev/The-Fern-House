import type { Metadata } from "next";
import { Footer } from "@/components/Footer/Footer";
import { Navbar } from "@/components/Navbar/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop/ScrollToTop";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { SupportModalProvider } from "@/contexts/SupportModalContext";
import layoutStyles from "./layout.module.css";
import "./globals.css";

const siteUrl = "https://thefernhouse.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Fern House",
    template: "%s | The Fern House",
  },
  description:
    "The Fern House is a nonprofit pregnancy resource center and children's home offering advocacy, practical support, and community-led care in Teshie, Accra-Ghana.",
  openGraph: {
    title: "The Fern House",
    description:
      "Advocacy-first pregnancy support and a nurturing home for children—built with steadiness, dignity, and community care.",
    url: siteUrl,
    siteName: "The Fern House",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={layoutStyles.body}>
        <SupportModalProvider>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Navbar />
          <main className={layoutStyles.main} id="main-content">
            {children}
          </main>
          <Footer />
          <ScrollToTop />
          <WhatsAppButton />
        </SupportModalProvider>
      </body>
    </html>
  );
}
