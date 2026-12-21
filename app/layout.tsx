import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import AppProviders from "@/components/AppProviders";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

const siteUrl = "https://arafat-rahman-portfolio-omorfaruk22571-1586.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Md. Arafat Rahman | Industrial Automation & Embedded IoT Engineer",
    template: "%s | Md. Arafat Rahman",
  },
  description:
    "Explore the professional portfolio of Md. Arafat Rahman, a Diploma Engineer in Electronics Technology specializing in industrial automation, electrical systems, embedded technologies, and IoT projects.",
  keywords: [
    "Md. Arafat Rahman",
    "Industrial Automation",
    "Embedded Systems",
    "IoT Engineer",
    "VFD",
    "PLC",
    "Electronics Technology",
    "Diploma Engineer",
    "Bangladesh",
  ],
  authors: [{ name: "Md. Arafat Rahman" }],
  creator: "Md. Arafat Rahman",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Md. Arafat Rahman — Portfolio",
    title: "Md. Arafat Rahman | Industrial Automation & Embedded IoT Engineer",
    description:
      "Explore the professional portfolio of Md. Arafat Rahman, a Diploma Engineer in Electronics Technology specializing in industrial automation, electrical systems, embedded technologies, and IoT projects.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Arafat Rahman | Industrial Automation & Embedded IoT Engineer",
    description:
      "Explore the professional portfolio of Md. Arafat Rahman, a Diploma Engineer in Electronics Technology specializing in industrial automation, electrical systems, embedded technologies, and IoT projects.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#071224" },
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;d?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark");}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-electric-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <AppProviders>
          <ScrollProgress />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <BackToTop />
        </AppProviders>
      </body>
    </html>
  );
}
