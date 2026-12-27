import type { Metadata } from "next";
import "./orbit-fonts.css";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import TerminalCLI from "@/components/TerminalCLI";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
        url: "/projects/abhiral-orbit.jpg",
        width: 960,
        height: 1280,
        alt: "Abhiral Jain — AI/ML Engineer & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhiral Jain | AI/ML Engineer & Full-Stack Developer",
    description:
      "Production architectures featuring DPDP 2023 compliant microservices, sub-200ms ML inference, and interactive WebGL graphics.",
    images: ["/projects/abhiral-orbit.jpg"],
  },
  icons: {
    icon: "/logo-dark.png",
    apple: "/logo-dark.png",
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
        className="font-sans bg-[#fbfaf7] text-[#121212] antialiased selection:bg-[#141414] selection:text-[#fbfaf7] flex flex-col min-h-screen"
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
