import type { Metadata } from "next";
import "./globals.css";
import { Header } from "./components/Header";
import { RocketTop } from "./components/RocketTop";
import { RoboAssistant } from "./components/RoboAssistant";
import { PointerGlow } from "./components/PointerGlow";
import { ScrollRevealObserver } from "./components/ScrollRevealObserver";
import { SiteFooter } from "./components/SiteFooter";

export const metadata: Metadata = {
  title: "Yaa Creations | We Make IT Happen — Custom Software & AI",
  description:
    "We Make IT Happen. Founded in 2019, Yaa Creations builds AI-driven custom software, web & mobile applications, and enterprise platforms for healthcare, finance, retail, and beyond.",
  icons: {
    icon: "/yaa-logo.png",
  },
  keywords: [
    "Yaa Creations",
    "custom software development",
    "AI ML development",
    "healthcare software",
    "fintech software",
    "AI HRMS software",
    "mobile app development",
  ],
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@500;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@600;700;800&family=Noto+Sans+Tamil:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="top">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ScrollRevealObserver />
        <PointerGlow />
        <Header />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <RoboAssistant />
        <RocketTop />
      </body>
    </html>
  );
}
