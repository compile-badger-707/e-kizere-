import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Kizere | Icyizere gitangirira hano",
  description: "E-Kizere — ahantu hatekanye ho kubona amakuru, ubufasha n'icyizere."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="rw">
      <body>{children}</body>
    </html>
  );
}
