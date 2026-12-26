import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import TerminalCLI from "@/components/TerminalCLI";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abhiral-jain.vercel.app"),
  title: {
    default: "Abhiral Jain | AI/ML Engineer & Full-Stack Developer",
    template: "%s | Abhiral Jain",
  },
  description:
    "Portfolio of Abhiral Jain: Lead Researcher & Development Lead at EvolVIT. Production architectures featuring DPDP 2023 compliant microservices, sub-200ms ML inference, and interactive WebGL graphics.",
  keywords: [
    "Abhiral Jain",
    "AI/ML Engineer",
    "Full Stack Developer",
    "Machine Learning Engineer",
    "Next.js",
    "Three.js",
    "EvolVIT",
    "Atithi VMS",
    "CrashRisk",
  ],
  authors: [{ name: "Abhiral Jain", url: "https://abhiral-jain.vercel.app" }],
  creator: "Abhiral Jain",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://abhiral-jain.vercel.app",
    title: "Abhiral Jain | AI/ML Engineer & Full-Stack Developer",
    description:
      "Production architectures featuring DPDP 2023 compliant microservices, sub-200ms ML inference, and interactive WebGL graphics.",
    siteName: "Abhiral Jain Portfolio",
    images: [
      {
        url: "/projects/abhiral1.jpeg",
        width: 1200,
        height: 630,
        alt: "Abhiral Jain — AI/ML Engineer & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhiral Jain | AI/ML Engineer & Full-Stack Developer",
    description:
      "Production architectures featuring DPDP 2023 compliant microservices, sub-200ms ML inference, and interactive WebGL graphics.",
    images: ["/projects/abhiral1.jpeg"],
  },
  icons: {
    icon: "/logo-white.png",
    apple: "/logo-white.png",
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
        className={`${inter.variable} ${syne.variable} font-sans bg-[#0b0b0c] text-[#f5f5f7] antialiased selection:bg-accent selection:text-black flex flex-col min-h-screen`}
      >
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
