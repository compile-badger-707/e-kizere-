import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./components/Language";
import SiteFooter from "./components/SiteFooter";
import SiteNavigation from "./components/SiteNavigation";

export const metadata: Metadata = {
  title: {
    default: "E-Kizere | Ubufasha n'Icyizere",
    template: "%s | E-Kizere"
  },
  description: "E-Kizere — urubuga rwo kubona amakuru, ibikoresho n'inzira z'ubufasha ku buzima bwo mu mutwe mu Rwanda.",
  applicationName: "E-Kizere",
  keywords: ["E-Kizere", "Rwanda", "mental health", "wellbeing", "support", "youth"],
  openGraph: {
    title: "E-Kizere | Ubufasha n'Icyizere",
    description: "Ahantu ho gushakira amakuru, kumvwa no kubona inzira z'ubufasha mu Rwanda.",
    siteName: "E-Kizere",
    locale: "rw_RW",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="rw">
      <body>
        <LanguageProvider>
          <SiteNavigation />
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
