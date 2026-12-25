import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./components/Language";
import SiteFooter from "./components/SiteFooter";
import SiteNavigation from "./components/SiteNavigation";

export const metadata: Metadata = {
  title: "E-Kizere | Icyizere gitangirira hano",
  description: "E-Kizere — ahantu hatekanye ho kubona amakuru, ubufasha n'icyizere."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="rw">
      <body><LanguageProvider><SiteNavigation />{children}<SiteFooter /></LanguageProvider></body>
    </html>
  );
}
