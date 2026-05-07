import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Cabinet d'Avocats Associés | Prestige & Expertise",
  description: "Défense de vos intérêts et conseil juridique de haut niveau à Tunis.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="antialiased overflow-x-hidden w-full bg-white text-[#0F172A]">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}