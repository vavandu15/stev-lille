import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "STEV Lille — Espace RP",
  description: "Site fictif du Service Technique des Espaces Verts — Roleplay."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}