import type { Metadata } from "next";
import "./orbit-fonts.css";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import TerminalCLI from "@/components/TerminalCLI";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.metaDescription,
  keywords: [...SITE_CONFIG.keywords],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
    description:
      "Full-stack web applications, n8n API automation pipelines, and applied machine learning projects by Abhiral Jain.",
    siteName: `${SITE_CONFIG.name} Portfolio`,
    images: [
      {
        url: SITE_CONFIG.portrait.full,
        width: 960,
        height: 1280,
        alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
    description:
      "Full-stack web applications, n8n API automation pipelines, and applied machine learning projects by Abhiral Jain.",
    images: [SITE_CONFIG.portrait.full],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="font-sans bg-[#fbfaf7] text-[#121212] antialiased selection:bg-[#141414] selection:text-[#fbfaf7] flex flex-col min-h-screen relative"
      >
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
        >
          <FlickeringGrid
            className="size-full"
            squareSize={4}
            gridGap={6}
            color="#787773"
            maxOpacity={0.16}
            flickerChance={0.1}
          />
        </div>
        <SmoothScroll>
          <CustomCursor />
          <TerminalCLI />
          <Navbar />
          <div className="flex-grow">{children}</div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
